import React from "react";

const NewsLetter = () => {
  return (
    <div className="flex justify-between items-center px-5 min-h-50 gap-4 bg-[url('/assets/newsletter_bg.png')] bg-cover bg-center bg-no-repeat rounded-xl text-center">
      <h1 className="text-5xl text-left">
        Get gaming news
        <br />
        straight to your inbox
      </h1>
      <div class="text-gray-300 max-w-4xl px-1 py-1 flex justify-center items-center bg-white/10 rounded-full border-2 border-white/20 w-1/2 backdrop-blur-xs">
        <input
          type="email"
          placeholder="my@email.com"
          class="flex-1 px-4 pt-2 pb-2.5 outline-none outfit"
        />
        <button class="px-6 py-2 font-semibold text-black rounded-full bg-white/80 bytesized-regular cursor-pointer">
          JOIN
        </button>
      </div>
    </div>
  );
};

export default NewsLetter;
