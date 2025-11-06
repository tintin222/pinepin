import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Order } from '../types';
import apiService from '../services/api';

const Payment = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      try {
        const result = await apiService.getOrder(orderId);
        setOrder(result);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Poll for payment verification
  useEffect(() => {
    if (!orderId || !order || order.status === 'completed') return;

    const pollInterval = setInterval(async () => {
      try {
        const verified = await apiService.verifyPayment(orderId);
        if (verified) {
          const updatedOrder = await apiService.getOrder(orderId);
          setOrder(updatedOrder);
          if (updatedOrder?.status === 'completed') {
            navigate(`/order/${orderId}`);
          }
        }
      } catch (error) {
        console.error('Error verifying payment:', error);
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(pollInterval);
  }, [orderId, order, navigate]);

  const handleVerifyPayment = async () => {
    if (!orderId) return;
    setVerifying(true);
    try {
      const verified = await apiService.verifyPayment(orderId);
      if (verified) {
        const updatedOrder = await apiService.getOrder(orderId);
        setOrder(updatedOrder);
        if (updatedOrder?.status === 'completed') {
          navigate(`/order/${orderId}`);
        }
      } else {
        alert('Payment not yet confirmed. Please wait a moment and try again.');
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      alert('Failed to verify payment. Please try again.');
    } finally {
      setVerifying(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h2>
          <button
            onClick={() => navigate('/products')}
            className="text-blue-600 hover:text-blue-700"
          >
            Back to products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Complete Your Payment
            </h1>
            <p className="text-gray-600">
              Send the exact amount of {order.paymentMethod} to the address below
            </p>
          </div>

          {/* Timer */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 text-yellow-600 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium text-yellow-800">
                  Time remaining to complete payment
                </span>
              </div>
              <span className="text-lg font-bold text-yellow-900">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          {/* Payment Details */}
          <div className="space-y-6 mb-8">
            {/* Payment Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Payment Address
              </label>
              <div className="flex items-center space-x-2">
                <div className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm break-all">
                  {order.paymentAddress}
                </div>
                <button
                  onClick={() => copyToClipboard(order.paymentAddress)}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  title="Copy address"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Payment Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount to Send
              </label>
              <div className="flex items-center space-x-2">
                <div className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg">
                  <span className="text-2xl font-bold text-gray-900">
                    {order.paymentAmount} {order.paymentMethod}
                  </span>
                </div>
                <button
                  onClick={() => copyToClipboard(order.paymentAmount.toString())}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  title="Copy amount"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* QR Code (placeholder) */}
            <div className="flex justify-center">
              <div className="bg-gray-100 p-8 rounded-lg">
                <div className="w-64 h-64 bg-white flex items-center justify-center rounded">
                  <div className="text-center text-gray-400">
                    <svg
                      className="w-48 h-48 mx-auto mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                      />
                    </svg>
                    <p className="text-sm">QR Code</p>
                  </div>
                </div>
                <p className="text-center text-sm text-gray-600 mt-4">
                  Scan with your crypto wallet
                </p>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <svg
                className="w-5 h-5 text-red-600 mt-0.5 mr-2 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="text-sm text-red-900">
                <p className="font-semibold mb-1">Important:</p>
                <ul className="list-disc ml-5 space-y-1">
                  <li>Send the EXACT amount shown above</li>
                  <li>Use the {order.paymentMethod} network only</li>
                  <li>Do not send from an exchange (use your personal wallet)</li>
                  <li>Payment expires in {formatTime(timeLeft)}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Verify Button */}
          <div className="flex flex-col space-y-3">
            <button
              onClick={handleVerifyPayment}
              disabled={verifying}
              className="w-full py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {verifying ? 'Verifying...' : 'I Have Sent the Payment'}
            </button>

            <p className="text-center text-sm text-gray-600">
              Payment will be automatically detected. This usually takes 1-5 minutes.
            </p>
          </div>

          {/* Order Info */}
          <div className="mt-8 pt-8 border-t">
            <div className="text-sm text-gray-600">
              <p>
                <strong>Order ID:</strong> {order.id}
              </p>
              <p>
                <strong>Email:</strong> {order.email}
              </p>
              <p className="mt-4">
                Need help? Contact our support team with your order ID.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
