function HomePage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Welcome to ZouviroWiki
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Explore, install, and manage your favorite game wikis.
        </p>
      </div>

      <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center dark:border-gray-700 dark:bg-gray-900">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Your wiki workspace
        </h2>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Discover available wikis and build your personal library.
        </p>
      </div>
    </div>
  );
}

export default HomePage;
