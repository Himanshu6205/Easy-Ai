import React from "react";
import { useState } from "react";
import Markdown from "react-markdown";

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="w-full max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer p-4"
    >
      <div className="flex justify-between items-center gap-4">
        <div>
          <h2 className="font-semibold text-gray-600">{item.prompt}</h2>
          <p className="text-gray-400">
            {item.type} — {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>
        <button className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-4 py-1 rounded-full">
          {item.type}
        </button>
      </div>

      {expanded && (
        <div>
          {item.type === "image" ? (
            <img
              src={item.content}
              alt="image"
              className="mt-3 w-full max-w-md"
            />
          ) : (
            <div className="mt-3 h-full overflow-y-scroll text-sm text-slant-700">
              <div className="reset-tw">
                <Markdown>{item.content}</Markdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;
