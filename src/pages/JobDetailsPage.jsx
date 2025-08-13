// frontend/src/pages/JobDetailsPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchJobById, applyForJob, createPaymentOrder, verifyPayment } from '../api';
import toast, { Toaster } from 'react-hot-toast';

const JobDetailsPage = () => {
  const [job, setJob] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const getJob = async () => {
      try {
        const { data } = await fetchJobById(id);
        setJob(data);
      } catch (error) {
        console.error("Failed to fetch job details:", error);
        toast.error('Could not load job details.');
      }
    };
    getJob();
  }, [id]);
  
  const handlePayment = async () => {
    try {
        const { data: order } = await createPaymentOrder();

        const options = {
            key: 'YOUR_RAZORPAY_KEY_ID', // Get this from backend or env
            amount: order.amount,
            currency: order.currency,
            name: "JobBoard One-Time Fee",
            description: "Fee for applying to jobs",
            order_id: order.id,
            handler: async function (response) {
                try {
                    await verifyPayment({
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                    });
                    
                    // Update local storage to reflect payment status
                    const updatedUserInfo = { ...userInfo, hasPaid: true };
                    localStorage.setItem('userInfo', JSON.stringify(updatedUserInfo));

                    toast.success('Payment successful! You can now apply.');
                    // Automatically trigger apply after successful payment
                    handleApply();

                } catch (error) {
                    toast.error('Payment verification failed.');
                }
            },
            prefill: {
                name: userInfo.name,
                email: userInfo.email,
            },
            theme: {
                color: "#3399cc"
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    } catch (error) {
        toast.error("Could not initiate payment.");
    }
  };


  const handleApply = async () => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    
    try {
      await applyForJob(id);
      toast.success('Successfully applied for the job!');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to apply.';
      if (error.response?.status === 402) { // Payment Required
        toast.error('A one-time payment is required to apply.');
        handlePayment();
      } else {
        toast.error(errorMessage);
      }
    }
  };

  if (!job) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-6">
      <Toaster />
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
        <h2 className="text-xl text-gray-700 mb-4">{job.company} - {job.location}</h2>
        <div className="mb-6">
          <p className="text-gray-600 whitespace-pre-wrap">{job.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-800">
            <p><strong>Salary:</strong> ₹{job.salaryMin} - ₹{job.salaryMax} per annum</p>
            <p><strong>Job Type:</strong> {job.jobType}</p>
            <p><strong>Experience:</strong> {job.experience}</p>
            <p><strong>Degree Required:</strong> {job.degreeRequired}</p>
        </div>
        <div className="mt-8">
          <button 
            onClick={handleApply}
            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;