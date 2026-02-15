import './App.css'
import Weather from './Weather'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-gray-900">Weather Dashboard</h1>
          <p className="text-gray-600 mt-2">Real-time weather forecast from our API</p>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <Weather />
      </main>

      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-300">
          <p>Weather data powered by React Codex Demo API</p>
        </div>
      </footer>
    </div>
  )
}

export default App
