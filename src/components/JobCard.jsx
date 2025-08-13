// frontend/src/components/JobCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
      <p className="text-md text-gray-600">{job.company}</p>
      <p className="text-sm text-gray-500 mt-2">{job.location} • {job.jobType}</p>
      <div className="mt-4">
        <Link 
          to={`/job/${job._id}`} 
          className="text-blue-500 hover:text-blue-700 font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;