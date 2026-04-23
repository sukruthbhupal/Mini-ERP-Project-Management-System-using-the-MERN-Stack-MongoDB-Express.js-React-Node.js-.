const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-96px)] flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center p-10 bg-white rounded-3xl shadow-sm">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-gray-600 mb-6">Page not found.</p>
        <a href="/dashboard" className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Return to dashboard
        </a>
      </div>
    </div>
  );
};

export default NotFound;
