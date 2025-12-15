import React, { useState, useCallback, useRef, useMemo } from 'react';

// --- Configuration: Define Job Data and Field Structures ---

// Define standard field structures for reference
const defaultFormFields = [
    { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'John Doe' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
    { name: 'resume', label: 'Upload Resume (PDF/DOCX)', type: 'file', required: true, accept: '.pdf,.doc,.docx' },
    { name: 'message', label: 'Cover Letter / Message (Optional)', type: 'textarea', required: false, placeholder: 'Tell us why you\'re a great fit for Yral Foods.' },
];

const jobOpenings = [
    {
        id: 'ui_ux',
        title: "UI/UX Designer",
        description: "Create intuitive and visually appealing user experiences.",
        formFields: [
            { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Jane Doe' },
            { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'jane.doe@design.com' },
            { name: 'portfolio', label: 'Portfolio Link (Required)', type: 'url', required: true, placeholder: 'https://behance.net/myportfolio' },
            ...defaultFormFields.filter(f => f.name === 'resume'), // Use standard resume field
            { name: 'design_philosophy', label: 'Briefly describe your design philosophy (200 words max)', type: 'textarea', required: false, placeholder: 'My philosophy is user-centric...' },
        ]
    },
    {
        id: 'frontend_dev',
        title: "Frontend Developer",
        description: "Implement dynamic user interfaces with modern frameworks."
    },
    {
        id: 'fullstack_dev',
        title: "Full Stack Developer (MERN)",
        description: "Develop and maintain scalable applications for both frontend and backend of our platform."
    },
    {
        id: 'food_scientist',
        title: "Indian Cuisine Food Scientist",
        description: "Innovate and ensure quality control for our 'Ready-To-Cook' and 'Spices & Masala Blends' lines.",
        formFields: [
            { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Rohan Sharma' },
            { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'rohan.s@foodsci.com' },
            { name: 'certifications', label: 'Relevant Food Science Certifications (e.g., HACCP)', type: 'text', required: false, placeholder: 'HACCP, ISO 22000' },
            ...defaultFormFields.filter(f => f.name === 'resume'),
            { name: 'food_experience', label: 'Describe your experience with Indian spices and cuisine.', type: 'textarea', required: true, placeholder: 'I have 5 years experience formulating spice blends for retail...' },
        ]
    },
    {
        id: 'marketing_spec',
        title: "Digital Marketing Specialist",
        description: "Execute SEO, SEM, and social media campaigns to drive traffic and increase brand awareness."
    },
    {
        id: 'logistics_analyst',
        title: "Logistics and Supply Chain Analyst",
        description: "Optimize the efficiency and cost-effectiveness of our food product supply chain."
    }
];

// Process job data to ensure all entries have formFields defined
const ALL_JOB_DATA = jobOpenings.map(job => ({
    ...job,
    formFields: job.formFields || defaultFormFields
}));

// --- Sub-Component for Rendering Dynamic Form Fields ---
const DynamicField = ({ field, formData, handleChange, fileInputRef, isSubmitting, handleFileClick }) => {
    const commonProps = {
        name: field.name,
        id: field.name,
        required: field.required,
        disabled: isSubmitting,
        className: 'mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 border p-3',
        placeholder: field.placeholder || `Enter your ${field.label.toLowerCase()}`,
    };

    switch (field.type) {
        case 'text':
        case 'email':
        case 'url':
            return (
                <input
                    type={field.type}
                    value={formData[field.name] || ''}
                    onChange={handleChange}
                    {...commonProps}
                />
            );
        case 'textarea':
            return (
                <textarea
                    rows="4"
                    value={formData[field.name] || ''}
                    onChange={handleChange}
                    {...commonProps}
                ></textarea>
            );
        case 'file':
            return (
                <>
                    <input
                        type="file"
                        ref={fileInputRef}
                        accept={field.accept}
                        required={field.required}
                        className="hidden"
                        disabled={isSubmitting}
                    />
                    <button
                        type="button"
                        onClick={handleFileClick}
                        className={`
                            w-full text-sm font-medium py-2.5 px-4 rounded-lg border-2 border-dashed
                            ${fileInputRef.current?.files.length > 0 ? 'bg-green-50 border-green-400 text-green-700' : 'bg-gray-50 border-gray-300 text-gray-500 hover:bg-gray-100'}
                            transition duration-150
                        `}
                        disabled={isSubmitting}
                    >
                        {fileInputRef.current?.files.length > 0
                            ? `File Selected: ${fileInputRef.current.files[0].name}`
                            : field.required ? 'Click to Upload Resume (Required)' : 'Click to Upload File'
                        }
                    </button>
                </>
            );
        default:
            return null;
    }
};

// --- JobApplicationPage Component (Full Screen) ---
const JobApplicationPage = ({ jobData, allJobData, setCurrentView, handleBackToJobListings }) => {
    const [formData, setFormData] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionStatus, setSubmissionStatus] = useState(null); // 'success' or 'error'
    const fileInputRef = useRef(null);
    
    // Effect to clear form and status when jobData (position) changes
    React.useEffect(() => {
        setFormData({});
        setSubmissionStatus(null);
        // Clear file input ref to ensure proper validation/display update
        if (fileInputRef.current) {
            fileInputRef.current.value = null; 
        }
    }, [jobData.id]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileClick = () => {
        fileInputRef.current.click();
    };

    const handlePositionChange = (e) => {
        // Change the parent component's state to load the new job's form
        const newJobId = e.target.value;
        setCurrentView(newJobId);
    };

    // Custom validation for dynamic fields
    const validateForm = () => {
        const requiredFields = jobData.formFields.filter(f => f.required);
        let isValid = true;

        for (const field of requiredFields) {
            if (field.type === 'file') {
                if (!fileInputRef.current?.files[0]) {
                    isValid = false;
                    break;
                }
            } else if (!formData[field.name]) {
                isValid = false;
                break;
            }
        }
        return isValid;
    };

    // Mock submission function
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionStatus(null);

        if (!validateForm()) {
            setIsSubmitting(false);
            setSubmissionStatus('error');
            return;
        }

        // Simulate API call delay
        setTimeout(() => {
            setIsSubmitting(false);

            console.log(`Submitting application for ${jobData.title}:`, formData);
            setSubmissionStatus('success');
            // In a real application, you might redirect or clear the form here.

        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-8">

            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-10 my-8">

                {/* Header and Back Button */}
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                    <button
                        onClick={handleBackToJobListings}
                        className="text-gray-500 hover:text-orange-600 transition duration-150 flex items-center text-sm font-medium"
                        disabled={isSubmitting}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Listings
                    </button>
                    <h1 className="text-3xl sm:text-4xl font-[poppins] font-semibold text-gray-800 text-center flex-grow">
                        Apply Now
                    </h1>
                    <div className="w-1/4 hidden sm:block"></div> {/* Spacer to balance the back button, hidden on smallest screens */}
                </div>

                {/* Application Form */}
                <form onSubmit={handleSubmit} className="space-y-6 font-[inter]">

                    {/* Section Title */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">Application Details</h3>
                    
                    {/* New Position Dropdown Menu - Placed as the first field */}
                    <div className='mb-6'>
                        <label htmlFor="jobPosition" className="block text-lg font-bold text-gray-700">
                            Selected Position: <span className="text-[#fe9d42]">{jobData.title}</span>
                        </label>
                        <select
                            id="jobPosition"
                            name="jobPosition"
                            value={jobData.id}
                            onChange={handlePositionChange}
                            required
                            disabled={isSubmitting}
                            className="mt-2 block w-full md:w-1/2 rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 border p-3 bg-white appearance-none text-base"
                        >
                            {allJobData.map((job) => (
                                <option key={job.id} value={job.id}>
                                    {job.title}
                                </option>
                            ))}
                        </select>
                        <p className="text-sm text-gray-500 mt-1">Change the selection above to update the required form fields dynamically.</p>
                    </div>
                    
                    <div className="border-t pt-6">
                         <h3 className="text-xl font-semibold text-gray-800 mb-4">Required Information</h3>
                    </div>


                    {/* Dynamic Fields Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {jobData.formFields.map((field) => (
                            <div key={field.name} className={field.type === 'textarea' || field.type === 'file' ? 'md:col-span-2' : ''}>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
                                    {field.label} {field.required ? <span className="text-[#fe9d42]">*</span> : ''}
                                </label>
                                <DynamicField
                                    field={field}
                                    formData={formData}
                                    handleChange={handleChange}
                                    fileInputRef={fileInputRef}
                                    isSubmitting={isSubmitting}
                                    handleFileClick={handleFileClick}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Submission Status Message */}
                    {submissionStatus === 'success' && (
                        <div className="p-4 bg-green-100 text-green-700 rounded-lg text-base font-medium text-center">
                            🎉 Application submitted successfully! Thank you for your interest in the {jobData.title} role.
                        </div>
                    )}
                    {submissionStatus === 'error' && (
                        <div className="p-4 bg-red-100 text-red-700 rounded-lg text-base font-medium text-center">
                            Error: Please ensure all required fields are filled out and a resume is uploaded.
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className={`
                                w-full py-3 px-4 rounded-lg text-xl font-bold transition duration-200 shadow-xl
                                ${isSubmitting
                                    ? 'bg-[#fe9d42] text-gray-100 cursor-wait'
                                    : 'bg-[#fe9d42] hover:bg-[#fda960] text-white focus:outline-none focus:ring-4 focus:ring-[#fda960] focus:ring-opacity-50'
                                }
                            `}
                            disabled={isSubmitting || submissionStatus === 'success'}
                        >
                            {isSubmitting ? 'Processing Application...' : `Submit Application for ${jobData.title}`}
                        </button>
                    </div>

                    <p className="text-center text-xs text-gray-500 mt-4">
                        Note: This is a secure, mock submission. No data is saved externally.
                    </p>

                </form>
            </div>
        </div>
    );
};


// --- JobCard Sub-Component Logic ---
const JobCard = ({ title, description, onApplyClick }) => {
    return (
        <div className="bg-white p-6 border border-gray-200 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col">
            <h3 className="text-xl font-semibold font-[poppins] text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-600 mb-4 font-[inter] text-sm min-h-12 flex-grow">{description}</p>

            <div className="mt-auto pt-4">
                <button
                    onClick={onApplyClick} // This now triggers the page switch
                    className="
                    font-[inter]
                        w-full
                        bg-[#fe9d42]
                        hover:bg-[#fda960]
                        text-white
                        font-medium
                        py-2.5 px-4
                        rounded-lg
                        text-base
                        transition duration-150
                        focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50
                    "
                >
                    View & Apply
                </button>
            </div>
        </div>
    );
};

// --- Main CareersPage Component (Handles View Switching) ---
const CareersPage = () => {
    // Use state to track the current view.
    // 'listings' is the default view. Otherwise, it holds the job ID string.
    const [currentView, setCurrentView] = useState('listings');

    // Find the job data object for the currently selected job ID
    const selectedJobData = useMemo(() => {
        // Default to the first job if somehow we have a view but no matching job (shouldn't happen)
        return ALL_JOB_DATA.find(job => job.id === currentView) || ALL_JOB_DATA[0];
    }, [currentView]);

    const handleApplyClick = useCallback((jobId) => {
        setCurrentView(jobId);
    }, []);

    const handleBackToJobListings = useCallback(() => {
        setCurrentView('listings');
    }, []);

    // --- Conditional Rendering Logic ---
    if (currentView !== 'listings') {
        // Show the full-page application form
        return (
            <JobApplicationPage
                jobData={selectedJobData}
                allJobData={ALL_JOB_DATA} // Pass all job data for the dropdown
                setCurrentView={setCurrentView} // Pass the setter to change the view/job
                handleBackToJobListings={handleBackToJobListings}
            />
        );
    }

    // Default View: Show Job Listings
    return (
        <div className="min-h-screen bg-gray-50 font-sans">

            {/* Header/Banner Section */}
            <div className="bg-gray-800 text-white pt-24 pb-16 shadow-lg">
                <div className="relative h-48 sm:h-64 flex items-center justify-center overflow-hidden">
                    
                    <div className="relative z-10 text-center p-4">
                        <h1 className="text-4xl font-[poppins] sm:text-6xl font-extrabold tracking-tight">
                            Careers at Yral Foods
                        </h1>
                        <p className="text-lg mt-2 font-[inter] font-light">Bring your passion for food and tech to our growing team.</p>
                    </div>
                </div>
            </div>

            {/* Main Content Section - Job Listings */}
            <div className="container mx-auto px-4 py-12 sm:py-20">

                {/* "Join Our Team" Title */}
                <h2 className="text-4xl font-semibold font-[poppins] text-center text-gray-800 mb-12">
                    Join Our <span className="text-[#fe9d42]">Team</span>
                </h2>

                {/* Job Listings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {ALL_JOB_DATA.map((job) => (
                        <JobCard
                            key={job.id}
                            title={job.title}
                            description={job.description}
                            onApplyClick={() => handleApplyClick(job.id)} // Pass job ID to handler
                        />
                    ))}
                </div>

                {/* Contact/Call-to-Action */}
                <div className="mt-16 text-center text-gray-600 p-6 rounded-xl bg-white shadow-inner">
                    <h3 className="text-2xl font-semibold font-[poppins] mb-3 text-gray-700">Don't See Your Fit?</h3>
                    <p className="text-lg font-[inter]">
                        We're always looking for talented individuals! Send your resume and a brief cover letter to our HR department: <a href="mailto:careers@yralfoods.com" className="text-orange-600 hover:text-orange-700 font-bold transition duration-150">careers@yralfoods.com</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CareersPage;