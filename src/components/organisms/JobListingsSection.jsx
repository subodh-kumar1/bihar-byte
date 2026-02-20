import React from 'react';
import { motion } from 'framer-motion';
import JobCard from '@/components/molecules/JobCard.jsx';
import { JOB_LISTINGS } from '@/utils/constants';

const JobListingsSection = () => {
  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {JOB_LISTINGS.map((job, index) => (
        <motion.div
          key={job.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05, duration: 0.4 }}
        >
          <JobCard job={job} />
        </motion.div>
      ))}
    </div>
  );
};

export default JobListingsSection;