// frontend/src/pages/AdminDashboardPage.js
import React, { useState, useEffect } from 'react';
import { fetchJobs, createJob, deleteJob } from '../api';
import toast, { Toaster } from 'react-hot-toast';

const AdminDashboardPage = () => {
    const [jobs, setJobs] = useState([]);
    const [formData, setFormData] = useState({ title: '', company: '', description: '', location: '', salaryMin: '', salaryMax: '', jobType: 'Full-time' });

    const loadJobs = async () => {
        const { data } = await fetchJobs();
        setJobs(data);
    };

    useEffect(() => {
        loadJobs();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createJob(formData);
            toast.success('Job created successfully!');
            setFormData({ title: '', company: '', description: '', location: '', salaryMin: '', salaryMax: '', jobType: 'Full-time' });
            loadJobs();
        } catch (error) {
            toast.error('Failed to create job.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                await deleteJob(id);
                toast.success('Job deleted successfully!');
                loadJobs();
            } catch (error) {
                toast.error('Failed to delete job.');
            }
        }
    };

    // This is a basic implementation. A modal form for editing would be a good enhancement.
    // ... UI for form and job table ...
    return (
    <div className="container mx-auto p-4">
        <Toaster />
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        {/* Create Job Form */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">Create New Job</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="title" value={formData.title} onChange={handleChange} placeholder="Job Title" required className="p-2 border rounded"/>
                <input name="company" value={formData.company} onChange={handleChange} placeholder="Company" required className="p-2 border rounded"/>
                <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" required className="p-2 border rounded"/>
                <input type="number" name="salaryMin" value={formData.salaryMin} onChange={handleChange} placeholder="Min Salary" required className="p-2 border rounded"/>
                <input type="number" name="salaryMax" value={formData.salaryMax} onChange={handleChange} placeholder="Max Salary" required className="p-2 border rounded"/>
                <select name="jobType" value={formData.jobType} onChange={handleChange} className="p-2 border rounded">
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                </select>
                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Job Description" required className="p-2 border rounded md:col-span-2 h-24"/>
                <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 md:col-span-2">Create Job</button>
            </form>
        </div>

        {/* Jobs List */}
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Manage Jobs</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-3 text-left">Title</th>
                            <th className="p-3 text-left">Company</th>
                            <th className="p-3 text-left">Applicants</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobs.map(job => (
                            <tr key={job._id} className="border-b">
                                <td className="p-3">{job.title}</td>
                                <td className="p-3">{job.company}</td>
                                <td className="p-3">{job.applicants.length}</td>
                                <td className="p-3">
                                    <button onClick={() => handleDelete(job._id)} className="text-red-500 hover:text-red-700">Delete</button>
                                    {/* Edit button would navigate to an edit page or open a modal */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    );
};

export default AdminDashboardPage;