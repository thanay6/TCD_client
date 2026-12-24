import { Toaster } from 'react-hot-toast';

const ToastProvider = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 3000,

        style: {
          background: '#ffffff',
          color: '#1e293b',
          borderRadius: '10px',
          fontSize: '14px',
        },

        success: {
          iconTheme: {
            primary: '#16a34a',
            secondary: '#ffffff',
          },
        },

        error: {
          iconTheme: {
            primary: '#dc2626',
            secondary: '#ffffff',
          },
        },
      }}
    />
  );
};

export default ToastProvider;