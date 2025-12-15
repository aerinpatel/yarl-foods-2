import React, { useState, useEffect } from 'react';
import LoginModal from './LoginModal';
import { useNavigate } from 'react-router-dom';

/* ----------------- Global Styles for Fonts ----------------- */
const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .font-heading {
        font-family: 'Poppins', system-ui, sans-serif;
        font-weight: 600;
      }

      .font-body {
        font-family: 'Inter', system-ui, sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, sans-serif;
        font-weight: 600;
      }
    `,
    }}
  />
);

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user data from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('userId');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      console.log("👤 Found logged-in user in localStorage:", parsedUser);
      setUser(parsedUser);

      setTimeout(() => {
        console.log("➡️ Already logged in, redirecting to account...");
        navigate('/account');
      }, 1500);
    }
  }, [navigate]);

  // Successful login callback
  const handleLoginSuccess = (userData) => {
    console.log("✅ Login success callback triggered!", userData);

    localStorage.setItem('userId', JSON.stringify(userData));
    setUser(userData);

    console.log("⏳ Redirecting to account in 1.5s...");
    setTimeout(() => {
      console.log("➡️ Redirecting to account now...");
      navigate('/account');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 font-body">
      <GlobalStyles />

      {user ? (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-heading text-gray-800">
            👋 Welcome,&nbsp;
            <span className="font-highlight text-[#FE9D42]">
              {user.firstName || user.phone || "User"}
            </span>
            !
          </h2>
          <p className="text-gray-500 mt-2 font-body">
            Redirecting to your account...
          </p>
        </div>
      ) : (
        <LoginModal
          isOpen={true}
          renderInline={true}
          onLoginSuccess={handleLoginSuccess}
          onClose={() => {
            console.log("❌ LoginModal closed by user");
            navigate('/');
          }}
        />
      )}
    </div>
  );
};

export default Login;
