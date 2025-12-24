import React from 'react'

const ChatMessage = ({name, message}) => {
  return (
    <div className="flex items-center shadow-sm p-1">
        <img
          className="h-8 rounded-full cursor-pointer"
          alt="user-icon"
          src="https://w7.pngwing.com/pngs/178/595/png-transparent-user-profile-computer-icons-login-user-avatars-thumbnail.png"
        />
      <span className='px-3 font-bold'>{name}</span>
      <span>{message}</span>
    </div>
  )
}

export default ChatMessage
