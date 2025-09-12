'use client'

import { useState, useEffect } from 'react'

export default function HelloWorld() {
  const [message, setMessage] = useState('Hello, World!')
  const [counter, setCounter] = useState(0)

  // Intentional console error - accessing undefined property
  useEffect(() => {
    console.log('HelloWorld component mounted')
    
    // This will cause a reference error
    try {
      console.log((window as any).undefinedVariable.someProperty)
    } catch (error) {
      console.error('Intentional Error 1:', (error as Error).message)
    }
    
    // This will cause a type error
    try {
      const nullValue: any = null
      nullValue.toString()
    } catch (error) {
      console.error('Intentional Error 2:', (error as Error).message)
    }
  }, [])

  const handleClick = () => {
    setCounter(prev => prev + 1)
    setMessage(`Hello, World! (clicked ${counter + 1} times)`)
    
    // Intentional console warning
    console.warn(`Button clicked ${counter + 1} times - this is a warning!`)
    
    // Another intentional error
    try {
      const fakeObject: any = undefined
      fakeObject.nonExistentMethod()
    } catch (error) {
      console.error('Click Error:', error)
    }
  }

  const triggerNetworkError = async () => {
    try {
      // This will fail and create a network error
      await fetch('https://invalid-url-that-will-fail.com/api/data')
    } catch (error) {
      console.error('Network Error (Intentional):', error)
    }
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Hello World Component
      </h2>
      
      <div className="space-y-4">
        <p className="text-lg text-gray-700 font-medium">
          {message}
        </p>
        
        <div className="flex flex-col space-y-3">
          <button
            onClick={handleClick}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Click Me! ({counter})
          </button>
          
          <button
            onClick={triggerNetworkError}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Trigger Network Error
          </button>
        </div>
        
        <p className="text-xs text-gray-500 mt-4">
          Each click generates console warnings and errors!
        </p>
      </div>
    </div>
  )
}