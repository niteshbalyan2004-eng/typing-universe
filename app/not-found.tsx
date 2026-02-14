export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-100 p-4">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="text-gray-700 mb-4">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <a
        href="/"
        className="text-blue-600 underline hover:text-blue-800"
      >
        Go back to Home
      </a>
    </div>
  );
}
