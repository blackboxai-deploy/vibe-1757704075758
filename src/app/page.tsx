import HelloWorld from '@/components/HelloWorld'
import ErrorDemo from '@/components/ErrorDemo'

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Welcome to Our App!
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          This is a simple Hello World application with intentional console errors for demonstration purposes.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <HelloWorld />
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <ErrorDemo />
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500">
          Open your browser's Developer Tools (F12) to see the console errors in action!
        </p>
      </div>
    </main>
  )
}