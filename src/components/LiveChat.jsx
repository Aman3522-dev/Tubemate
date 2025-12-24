import React, { useState } from 'react'
import { useEffect } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage } from '../utils/chatSlice' 
import { generate, randomMessage } from '../utils/helper'

const LiveChat = () => {
  const dispatch = useDispatch();
  const [liveMessage, setLiveMessage] = useState("");

  const chatMessages = useSelector((store) => store.chat.messages);
  useEffect(() => {
    const i = setInterval(() => {
      // API polling
      console.log("Api Polling");
      dispatch(addMessage({
        name: generate(),
        message: randomMessage(15)+ "🚀",
      }));
    }, 2000);

    return () => clearInterval(i);
  
  }, [])
  return (
    <>
     <div className="w-full h-[500px] ml-2 p-2 border-4 border-grey-100 bg-white rounded-lg overflow-y-scroll flex flex-col-reverse">
       <div>
         {
            chatMessages.map((c,i) => (
            <ChatMessage key= {i} name={c.name} message={c.message} />  
          ))
          }
        </div>
     </div>
     <form
  className="w-full p-2 ml-2 border border-black flex"
  onSubmit={(e) => {
    e.preventDefault();
    if (liveMessage.trim() === "") return;

    dispatch(
      addMessage({
        name: "You",
        message: liveMessage,
      })
    );
    setLiveMessage("");
  }}
>
  <input
    className="flex-grow p-2 border border-gray-300 rounded-md"
    type="text"
    value={liveMessage}
    onChange={(e) => setLiveMessage(e.target.value)}
    placeholder="Type your message..."
  />
  <button
    type="submit"
    className="ml-2 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
  >
    Send
  </button>
</form>

    </>
  )
}

export default LiveChat


{/* <form className='w-full p-2 ml-2 border border-black' onSubmit={(e) => {
      e.preventDefault();
      console.log("on form submit" + liveMessage)
     }}>
      <input className='w-90' type='text' value={liveMessage} onChange={(e)=>{
        setLiveMessage(e.target.value);
      }}/>
      <button className="px-2 mx-2 bg-green-100">Send</button> 
     </form> */}