import React from "react";
import { FaRegEye, FaStar, FaShareAlt, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router";
const NewsCard = ({ news }) => {
  const {id, title, author, rating, total_view, thumbnail_url, details, tags } =
    news;
  const formattedDate = new Date(
    news.author.published_date
  ).toLocaleDateString();
  return (
    <div className="card w-full bg-base-100 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Author Info */}
      <div className="flex items-center justify-between px-4 py-2 pt-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{author?.name}</h3>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <FaRegBookmark />
          <FaShareAlt className="text-gray-500 cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Thumbnail */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-56 object-cover"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <h2 className="card-title text-lg font-bold">{title}</h2>
        <p className="text-gray-600 text-sm">
          {details.length > 150 ? details.slice(0, 150) + "..." : details}
        </p>
        <Link to={`/news-details/${id}`} className="text-primary font-semibold mt-2 hover:underline">
          Read More
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="badge badge-outline badge-sm capitalize"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t mt-4">
          <div className="flex items-center gap-1 text-warning">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={`${
                  i < Math.round(rating.number)
                    ? "text-yellow-500"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="ml-1 text-sm font-semibold text-gray-600">
              {rating.number}
            </span>
          </div>

          <div className="flex items-center gap-1 text-gray-500">
            <FaRegEye />
            <span className="text-sm">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
