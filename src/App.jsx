import React from 'react'
import Card from './components/Card'


const App = () => {
  return (
    <div className='bg-cyan-50 w-full h-screen flex justify-center'>
    <div className='w-200 h-180 flex flex-wrap items-center justify-center'>
      <Card user="Senior UI Developer" price={120} color='bg-blue-100' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg"/>
      <Card user='Senior Backend Engineer' price={150} color='bg-yellow-100' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"/>
      <Card user='Azure Data Engineer' price={'125-145'} color='bg-red-100'src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg"/>
      <Card user='Azure Data Engineer'price={'125-135'} color='bg-purple-100' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg"/>
      <Card user='Senior Backend Engineer' price={150} color='bg-gray-100' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg"/>
      <Card user='Senior UI Developer' price={170} color='bg-orange-100'src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"/>
    </div>
    </div>
  )
}

export default App
