export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
      <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
        Welcome to Zweet
      </h1>

      <a
        href="/login"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg mb-3 hover:bg-blue-500 transition"
      >
        Login
      </a>

      <a
        href="/register"
        className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
      >
        Register
      </a>
    </div>
  );
}