import React, { useState, useRef } from 'react';

/* ----------------- Global Styles for Fonts ----------------- */
const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .font-heading {
        font-family: 'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600;
      }

      .font-body {
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600;
      }
    `,
    }}
  />
);

/* ----------------- SVG Icon Components ----------------- */
const ThumbsUpIcon = () => (
  <svg
    className="w-5 h-5"
    fill="#d0cdcd"
    stroke="#d0cdcd"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="16" width="5" height="14"></rect>
    <path d="M23,30H9V15.1973l3.0422-4.5635.8453-5.9165A2.0094,2.0094,0,0,1,14.8672,3H15a3.0033,3.0033,0,0,1,3,3v6h8a4.0045,4.0045,0,0,1,4,4v7A7.0078,7.0078,0,0,1,23,30Z"></path>
  </svg>
);

const ThumbsDownIcon = () => (
  <svg
    className="w-5 h-5"
    fill="#d0cdcd"
    stroke="#d0cdcd"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    transform="rotate(180)"
  >
    <rect x="2" y="16" width="5" height="14"></rect>
    <path d="M23,30H9V15.1973l3.0422-4.5635.8453-5.9165A2.0094,2.0094,0,0,1,14.8672,3H15a3.0033,3.0033,0,0,1,3,3v6h8a4.0045,4.0045,0,0,1,4,4v7A7.0078,7.0078,0,0,1,23,30Z"></path>
  </svg>
);

/* ----------------- Individual Comment Component ----------------- */
const Comment = ({ avatarUrl, author, timestamp, text, likes, dislikes }) => {
  return (
    <div className="flex items-start space-x-4 py-8">
      <img
        src={avatarUrl}
        alt={`${author}'s avatar`}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0"
      />
      <div className="flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <p className="uppercase tracking-wide text-sm sm:text-base text-gray-800 font-heading">
            {author}
          </p>
          <p className="text-xs text-gray-500 font-body">({timestamp})</p>
        </div>
        <p className="mt-2 text-gray-700 leading-relaxed font-body">{text}</p>
        <div className="mt-4 flex items-center space-x-5 text-gray-500">
          <button className="flex items-center space-x-1.5 group transition-colors duration-200 cursor-pointer">
            <ThumbsUpIcon />
            <span className="text-sm font-highlight">({likes})</span>
          </button>
          <button className="flex items-center space-x-1.5 group transition-colors duration-200 cursor-pointer">
            <ThumbsDownIcon />
            <span className="text-sm font-highlight">({dislikes})</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ----------------- Review Modal Component ----------------- */
const ReviewModal = ({ isOpen, onClose, onSubmit }) => {
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) {
      alert('Please fill out your name and review text.');
      return;
    }
    onSubmit({ author, text, imageFile });
    setAuthor('');
    setText('');
    setImageFile(null);
    setImagePreview('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/10 bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h3 className="text-xl mb-6 text-gray-800 font-heading">Write a Review</h3>
            <div className="space-y-5 font-body">
              <input
                type="text"
                placeholder="Your Name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FE9D42]"
              />
              <textarea
                placeholder="Your Review..."
                rows="5"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FE9D42]"
              ></textarea>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="px-4 py-2 text-sm font-body font-medium bg-gray-100 cursor-pointer border border-gray-300 rounded-md hover:bg-gray-200"
                >
                  Upload Image
                </button>
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Avatar preview"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                  accept="image/*"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end items-center gap-4 p-4 bg-gray-50 border-t rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm cursor-pointer font-body font-bold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-2.5 text-sm cursor-pointer text-white rounded-md bg-[#FE9D42] hover:bg-[#E88B36] font-highlight"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ----------------- Main Comment List Component ----------------- */
const CommentList = () => {
  const commentsData = [
    {
      id: 1,
      author: 'Mark Jecno',
      timestamp: '12 January 2018 At 1:30AM',
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      text: 'Donec rhoncus massa quis nibh imperdiet dictum. Vestibulum id est sit amet felis fringilla bibendum at at leo. Proin molestie ac nisi eu laoreet. Integer faucibus enim nec ullamcorper tempor. Aenean nec felis dui. Integer tristique odio mi, in volutpat metus posuere eu. Aenean suscipit ipsum nunc, id volutpat lorem hendrerit ac. Sed id elit quam. In ac mauris arcu. Praesent eget lectus sit amet diam vestibulum varius. Suspendisse dignissim mattis leo, nec facilisis erat tempor quis. Vestibulum eu vestibulum ex.',
      likes: 14,
      dislikes: 2,
    },
    {
      id: 2,
      author: 'Mark Jecno',
      timestamp: '12 January 2018 At 1:30AM',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      text: 'Donec rhoncus massa quis nibh imperdiet dictum. Vestibulum id est sit amet felis fringilla bibendum at at leo. Proin molestie ac nisi eu laoreet. Integer faucibus enim nec ullamcorper tempor. Aenean nec felis dui. Integer tristique odio mi, in volutpat metus posuere eu. Aenean suscipit ipsum nunc, id volutpat lorem hendrerit ac. Sed id elit quam. In ac mauris arcu. Praesent eget lectus sit amet diam vestibulum varius. Suspendisse dignissim mattis leo, nec facilisis erat tempor quis. Vestibulum eu vestibulum ex.',
      likes: 14,
      dislikes: 2,
    },
    {
      id: 3,
      author: 'Mark Jecno',
      timestamp: '12 January 2018 At 1:30AM',
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      text: 'Donec rhoncus massa quis nibh imperdiet dictum. Vestibulum id est sit amet felis fringilla bibendum at at leo. Proin molestie ac nisi eu laoreet. Integer faucibus enim nec ullamcorper tempor. Aenean nec felis dui. Integer tristique odio mi, in volutpat metus posuere eu. Aenean suscipit ipsum nunc, id volutpat lorem hendrerit ac. Sed id elit quam. In ac mauris arcu. Praesent eget lectus sit amet diam vestibulum varius. Suspendisse dignissim mattis leo, nec facilisis erat tempor quis. Vestibulum eu vestibulum ex.',
      likes: 14,
      dislikes: 2,
    },
    {
      id: 4,
      author: 'Mark Jecno',
      timestamp: '12 January 2018 At 1:30AM',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      text: 'Donec rhoncus massa quis nibh imperdiet dictum. Vestibulum id est sit amet felis fringilla bibendum at at leo. Proin molestie ac nisi eu laoreet. Integer faucibus enim nec ullamcorper tempor. Aenean nec felis dui. Integer tristique odio mi, in volutpat metus posuere eu. Aenean suscipit ipsum nunc, id volutpat lorem hendrerit ac. Sed id elit quam. In ac mauris arcu. Praesent eget lectus sit amet diam vestibulum varius. Suspendisse dignissim mattis leo, nec facilisis erat tempor quis. Vestibulum eu vestibulum ex.',
      likes: 14,
      dislikes: 2,
    },
    {
      id: 5,
      author: 'Mark Jecno',
      timestamp: '12 January 2018 At 1:30AM',
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      text: 'Donec rhoncus massa quis nibh imperdiet dictum. Vestibulum id est sit amet felis fringilla bibendum at at leo. Proin molestie ac nisi eu laoreet. Integer faucibus enim nec ullamcorper tempor. Aenean nec felis dui. Integer tristique odio mi, in volutpat metus posuere eu. Aenean suscipit ipsum nunc, id volutpat lorem hendrerit ac. Sed id elit quam. In ac mauris arcu. Praesent eget lectus sit amet diam vestibulum varius. Suspendisse dignissim mattis leo, nec facilisis erat tempor quis. Vestibulum eu vestibulum ex.',
      likes: 14,
      dislikes: 2,
    },
    {
      id: 6,
      author: 'Mark Jecno',
      timestamp: '12 January 2018 At 1:30AM',
      avatarUrl: 'https://i.pravatar.cc/150?img=32',
      text: 'Donec rhoncus massa quis nibh imperdiet dictum. Vestibulum id est sit amet felis fringilla bibendum at at leo. Proin molestie ac nisi eu laoreet. Integer faucibus enim nec ullamcorper tempor. Aenean nec felis dui. Integer tristique odio mi, in volutpat metus posuere eu. Aenean suscipit ipsum nunc, id volutpat lorem hendrerit ac. Sed id elit quam. In ac mauris arcu. Praesent eget lectus sit amet diam vestibulum varius. Suspendisse dignissim mattis leo, nec facilisis erat tempor quis. Vestibulum eu vestibulum ex.',
      likes: 14,
      dislikes: 2,
    },
  ];

  const [comments, setComments] = useState(commentsData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddComment = ({ author, text, imageFile }) => {
    const newComment = {
      id: Date.now(),
      author,
      text,
      avatarUrl: imageFile ? URL.createObjectURL(imageFile) : 'https://i.pravatar.cc/150',
      timestamp: new Date().toLocaleString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      }),
      likes: 0,
      dislikes: 0,
    };
    setComments([newComment, ...comments]);
  };

  return (
    <div className="bg-white font-body w-full">
      <GlobalStyles />

      {/* 🔶 Added mobile-only big top padding here */}
      <div className="container mx-auto max-w-7xl px-4 pt-20 pb-12 md:pt-12 sm:px-6 lg:px-8">
        {/* Heading + Button */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-3xl text-gray-900 tracking-tight sm:text-4xl font-heading">
              What people are saying
            </h2>
            <p className="mt-2 text-lg text-gray-600 font-body">
              A collection of {comments.length} comments.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#FE9D42] text-white cursor-pointer py-3 px-6 rounded-md hover:bg-[#E88B36] transition-colors duration-300 flex-shrink-0 font-highlight text-sm sm:text-base"
          >
            Write a Review
          </button>
        </div>

        {comments.map((comment, index) => (
          <React.Fragment key={comment.id}>
            <Comment {...comment} />
            {index < comments.length - 1 && (
              <hr className="border-t border-gray-200" />
            )}
          </React.Fragment>
        ))}
      </div>

      <ReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddComment}
      />
    </div>
  );
};

export default CommentList;
