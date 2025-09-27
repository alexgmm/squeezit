import Header from "./components/layout/Header";
import ShortenerForm from "./components/layout/ShortenerForm";
import taglines from "@/taglines.json"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col bg-[var-(--white-seasalt)]">
 
      <Header />

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-2xl p-8 rounded-xl">
          <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-6">
            {taglines.taglines[Math.floor(Math.random() * taglines.taglines.length)]}
          </h1>
          <p className="text-center text-lg text-gray-600 mb-8">
            The simplest way to create and share custom, memorable links.
          </p>
          
          <ShortenerForm />
          
          <div className="mt-8 text-center text-sm text-gray-400">
            * Links expire after 30 days of inactivity.
          </div>
        </div>
      </main>
      
    </div>
  );
}
