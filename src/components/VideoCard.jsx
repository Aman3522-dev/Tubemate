import React from 'react'
import moment from 'moment';
import VideoActions from './VideoActions';

const VideoCard = ({info}) => {
    // console.log(info);
    const { snippet, statistics } = info;
    const {channelTitle, title ,thumbnails, publishedAt } = snippet;

    const timeAgo = publishedAt ? moment(publishedAt).fromNow() : '';

     const formatViewCount = (count) => {
        if (count === undefined || count === null) return 'N/A';
        const num = parseInt(count, 10);
        if (isNaN(num)) return 'N/A';

        if (num >= 1000000000) {
            return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
        }
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
        }
        return num.toString();
    };

  return (
    <div className='p-2 m-2 w-72 shadow-lg'>
    <img className='rounded-lg' alt="thumbnails" src={thumbnails.medium.url} />
    <div className="mt-2">
        <p className="font-semibold text-sm line-clamp-2">{title}</p>
        <p className="text-gray-600 text-sm">{channelTitle} ✅</p>
        <p className="text-gray-500 text-xs">
          {formatViewCount(statistics?.viewCount)} views • {timeAgo}
        </p>
      </div>
    </div>
  )
}

export default VideoCard;
