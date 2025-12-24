import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

  if(!isMenuOpen) return null;
  
  return (
    <div className='p-5 shadow-lg w-48'>
      <ul className="space-y-4">
        <li className="flex items-center space-x-4 hover:bg-gray-100 rounded-lg p-2 cursor-pointer">
          <img
            className="h-6 w-6"
            alt="Home-icon"
            src="https://cdn-icons-png.flaticon.com/512/1946/1946436.png"
          />
          <span>
            <Link to="/">Home</Link>
          </span>
        </li>
        <li className="flex items-center space-x-4 hover:bg-gray-100 rounded-lg p-2 cursor-pointer">
          <img
            className="h-6 w-6"
            alt="Shorts-icon"
            src="data:image/png;base64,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"
          />
          <span>Shorts</span>
        </li>
        <li className="flex items-center space-x-4 hover:bg-gray-100 rounded-lg p-2 cursor-pointer">
          <img
            className="h-6 w-6"
            alt="Subscription-icon"
            src="https://cdn-icons-png.flaticon.com/512/2989/2989840.png"
          />
          <span>Subscriptions</span>
        </li>
        <li className="flex items-center space-x-4 hover:bg-gray-100 rounded-lg p-2 cursor-pointer">
          <img
            className="h-6 w-6"
            alt="Music-icon"
            src="https://cdn-icons-png.flaticon.com/512/727/727269.png"
          />
          <span>Tubemate Music</span>
        </li>
      </ul>
      <h1 className="font-bold text-xl">Susbscription</h1>
      <ul>
        <li>Games</li>
        <li>Music</li>
        <li>Movies</li>
        <li>News</li>
      </ul>
    </div>
  )
}

export default Sidebar
