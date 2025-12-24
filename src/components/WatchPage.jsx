import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { closeMenu } from '../utils/appSlice';
import { useSearchParams } from 'react-router-dom';
import CommentsContainer from './CommentsContainer';
import { GET_VIDEO_BY_ID } from '../utils/constant';
import LiveChat from './LiveChat';

const WatchPage = () => {

  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  const [videoData, setVideoData] = useState(null);

  const dispatch = useDispatch();
  useEffect(() => {
     dispatch(closeMenu());
     if (videoId) {
    fetchVideoDetails();
  }
  }, [videoId]);

  const fetchVideoDetails = async () => {
    const res = await fetch(GET_VIDEO_BY_ID(videoId));
    const json = await res.json();
    setVideoData(json.items[0]);
  };
  if (!videoData) return <div className="p-4">Loading...</div>;
  const { title, description, channelTitle } = videoData.snippet;
  const views = videoData.statistics.viewCount;


  return (
    <div className='flex flex-col p-4 w-full'>
    <div className='flex flex-col lg:flex-row p-5 gap-4'>
      <div className='lg:w-[70%] w-full'>
      <iframe
      width="1000" height="500" 
      src={"https://www.youtube.com/embed/" + searchParams.get("v")}
      className="rounded-lg"
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      ></iframe>
      </div>
      <div className='lg:w-[30%] w-full h-[500px]'><LiveChat /></div>
    </div>
    <div className="max-w-5xl mx-auto mt-4">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="text-gray-600 text-sm">Channel: {channelTitle}</p>
        <p className="text-gray-500 text-sm">{views} views</p>
      </div>
      <div className="max-w-5xl mx-auto mt-6">
    <CommentsContainer />
    </div>
    </div>
  )
};

export default WatchPage
