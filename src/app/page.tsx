import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-2xl mx-auto text-center p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          MOBA Macro Simulator
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A turn-based, browser-based simulation of macro-level MOBA strategy
        </p>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Project Status
          </h2>
          <p className="text-gray-600">
            Project initialized with Next.js, TypeScript, Tailwind CSS, and Redux Toolkit.
            Ready for development!
          </p>
        </div>
      </div>
    </div>
  );
}
