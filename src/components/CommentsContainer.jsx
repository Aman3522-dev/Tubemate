import React from 'react';

const commentsData = [
  {
    name: "Aman Pal",
    text: "Lorem ipsum dolor sit amet, this is a top-level comment.",
    replies: [],
  },
  {
    name: "Vishal Mishra",
    text: "This is a comment with replies.",
    replies: [
      {
        name: "Aman Pal",
        text: "Reply 1 to Vishal.",
        replies: [],
      },
      {
        name: "Aman Pal",
        text: "Reply 2 to Vishal.",
        replies: [],
      },
    ],
  },
  {
    name: "Aman Pal",
    text: "Another main comment with reply.",
    replies: [
      {
        name: "Aman Pal",
        text: "Nested reply example.",
        replies: [],
      },
    ],
  },
];


const Comment = ({ data }) => {
  const { name, text } = data;

  return (
    <div className="flex items-start gap-3 py-3">
      <img
        className="w-10 h-10 rounded-full mt-1"
        alt="user"
        src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
      />
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-gray-700">{text}</p>
      </div>
    </div>
  );
};

const CommentsList = ({ comments }) => {
  return comments.map((comment, index) => (
    <div key={index}>
      <Comment data={comment} />
      {comment.replies?.length > 0 && (
        <div className="pl-6 border-l border-gray-300 ml-6">
          <CommentsList comments={comment.replies} />
        </div>
      )}
    </div>
  ));
};

const CommentsContainer = () => {
  return (
    <div className="p-4 w-full lg:w-[1000px]">
      <h1 className="text-lg font-bold mb-2">Comments</h1>
      <CommentsList comments={commentsData} />
    </div>
  );
};

export default CommentsContainer;
