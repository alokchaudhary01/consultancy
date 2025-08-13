// frontend/src/pages/CandidateProfilePage.js
import React, { useState } from 'react';
import { uploadResume } from '../api';
import toast, { Toaster } from 'react-hot-toast';

const CandidateProfilePage = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            toast.error("Please select a file to upload.");
            return;
        }
        
        const formData = new FormData();
        formData.append('resume', file);
        
        setUploading(true);
        try {
            const { data } = await uploadResume(formData);
            toast.success(data.message);
            // Optionally update user info in local storage if resumeUrl is returned and needed elsewhere
        } catch (error) {
            toast.error(error.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <Toaster />
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
                <div className="mb-6">
                    <h2 className="text-xl">Payment Status</h2>
                    <p className={userInfo.hasPaid ? 'text-green-600' : 'text-red-600'}>
                        {userInfo.hasPaid ? 'Paid - You can apply for jobs.' : 'Not Paid - A one-time fee is required to apply.'}
                    </p>
                </div>
                <div>
                    <h2 className="text-xl mb-4">Upload Resume</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="file" onChange={handleFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        <button type="submit" disabled={uploading} className="mt-4 w-full py-2 px-4 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 disabled:bg-gray-400">
                            {uploading ? 'Uploading...' : 'Upload'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CandidateProfilePage;