import React from "react";
import { ThumbsUp, ThumbsDown, Share2, Download } from "lucide-react";

const VideoActions = ({ likes = "3.4K", channelName, subscribers = "19.7M" }) => {
  return (
    <div className="flex justify-between items-center py-3 border-b border-gray-200">
      {/* Channel info & subscribe */}
      <div className="flex items-center space-x-3">
        <img
          src="https://yt3.ggpht.com/ytc/AOPolaR7bN5e89eRfa7Y4U8_1pJc=w88-c-k-c0x00ffffff-no-rj"
          alt="channel-logo"
          className="h-10 w-10 rounded-full"
        />
        <div>
          <h3 className="font-semibold text-sm">{channelName}</h3>
          <p className="text-xs text-gray-500">{subscribers} subscribers</p>
        </div>
        <button className="bg-black text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-gray-800">
          Subscribe
        </button>
      </div>

      {/* Actions: like, dislike, share, download */}
      <div className="flex space-x-2 items-center">
        <button className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm hover:bg-gray-200">
          <ThumbsUp className="h-4 w-4 mr-1" /> {likes}
        </button>
        <button className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm hover:bg-gray-200">
          <ThumbsDown className="h-4 w-4" />
        </button>
        <button className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm hover:bg-gray-200">
          <Share2 className="h-4 w-4 mr-1" /> Share
        </button>
        <button className="flex items-center bg-gray-100 px-3 py-1 rounded-full text-sm hover:bg-gray-200">
          <Download className="h-4 w-4 mr-1" /> Download
        </button>
      </div>
    </div>
  );
};

export default VideoActions;
