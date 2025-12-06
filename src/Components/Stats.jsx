import React from "react";

const Stats = () => {
  return (
    <div class="bg-white/10 py-12 rounded-xl">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <dl class="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
          <div class="mx-auto flex max-w-xs flex-col gap-y-4">
            <dt class="text-base/7 text-white">Online monthly</dt>
            <dd class="order-first text-3xl font-semibold tracking-tight text-gray-400 sm:text-5xl">
              1.2M+ Gamers
            </dd>
          </div>
          <div class="mx-auto flex max-w-xs flex-col gap-y-4">
            <dt class="text-base/7 text-white">Ready to play</dt>
            <dd class="order-first text-3xl font-semibold tracking-tight text-gray-400 sm:text-5xl">
              8,500+ Games
            </dd>
          </div>
          <div class="mx-auto flex max-w-xs flex-col gap-y-4">
            <dt class="text-base/7 text-white">High user satisfaction</dt>
            <dd class="order-first text-3xl font-semibold tracking-tight text-gray-400 sm:text-5xl">
              96% 5-Star
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default Stats;
