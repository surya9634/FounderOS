"use client";

import * as React from "react";
import { Paperclip, Sparkles, Hexagon } from "lucide-react";

const Hero1 = () => {
  return (
    <div className="min-h-screen bg-[#0c0414] text-white flex flex-col relative overflow-x-hidden">
      {/* Gradient */}
      <div className="flex gap-[10rem] rotate-[-20deg] absolute top-[-40rem] right-[-30rem] z-[0] blur-[4rem] skew-[-40deg]  opacity-50">
        <div className="w-[10rem] h-[20rem]  bg-gradient-to-r from-white to-blue-300"></div>
        <div className="w-[10rem] h-[20rem]  bg-gradient-to-r from-white to-blue-300"></div>
        <div className="w-[10rem] h-[20rem]  bg-gradient-to-r from-white to-blue-300"></div>
      </div>
      <div className="flex gap-[10rem] rotate-[-20deg] absolute top-[-50rem] right-[-50rem] z-[0] blur-[4rem] skew-[-40deg]  opacity-50">
        <div className="w-[10rem] h-[20rem]  bg-gradient-to-r from-white to-blue-300"></div>
        <div className="w-[10rem] h-[20rem]  bg-gradient-to-r from-white to-blue-300"></div>
        <div className="w-[10rem] h-[20rem]  bg-gradient-to-r from-white to-blue-300"></div>
      </div>
      <div className="flex gap-[10rem] rotate-[-20deg] absolute top-[-60rem] right-[-60rem] z-[0] blur-[4rem] skew-[-40deg]  opacity-50">
        <div className="w-[10rem] h-[30rem]  bg-gradient-to-r from-white to-blue-300"></div>
        <div className="w-[10rem] h-[30rem]  bg-gradient-to-r from-white to-blue-300"></div>
        <div className="w-[10rem] h-[30rem]  bg-gradient-to-r from-white to-blue-300"></div>
      </div>
      {/* Header */}
      <header className="flex justify-between items-center p-6 relative z-10">
        <div className="flex items-center gap-2">
          <Hexagon width={30} height={30} className="text-white" />
          <div className="font-bold text-md cursor-pointer">FounderOS / HextaAI</div>
        </div>
        <button className="bg-white text-black hover:bg-gray-200 rounded-full px-4 py-2 text-sm cursor-pointer font-semibold transition-colors">
          Initialize Engine
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex-1 flex justify-center">
            <div className="bg-[#1c1528] rounded-full px-4 py-2 flex items-center gap-2  w-fit mx-4 shadow-lg shadow-purple-900/20">
              <span className="text-xs flex items-center gap-2 text-gray-300">
                <span className="bg-black p-1 rounded-full border border-purple-500/30">⚡</span>
                FounderOS is active and listening
              </span>
            </div>
          </div>
          {/* Headline */}
          <h1 className="text-6xl font-bold leading-tight tracking-tight">
            Build Stunning startups <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">effortlessly</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            FounderOS can analyze, critique, and blueprint massive businesses from a single intelligent prompt. Enter your thesis below.
          </p>

          {/* Search bar */}
          <div className="relative max-w-2xl mx-auto w-full mt-8">
            <div className="bg-[#1c1528] rounded-full p-3 flex items-center shadow-xl shadow-black/50 border border-purple-900/30">
              <button className="p-2 rounded-full hover:bg-[#2a1f3d] transition-all cursor-pointer">
                <Paperclip className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 rounded-full hover:bg-[#2a1f3d] transition-all cursor-pointer">
                <Sparkles className="w-5 h-5 text-purple-400" />
              </button>
              <input
                type="text"
                placeholder="How can FounderOS destroy your idea today?"
                className="bg-transparent flex-1 outline-none text-gray-300 pl-4 text-lg"
              />
            </div>
          </div>

          {/* Suggestion pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-12 max-w-2xl mx-auto">
            <button className="bg-[#1c1528] hover:bg-[#2a1f3d] border border-transparent hover:border-purple-500/30 rounded-full px-4 py-2 text-sm text-gray-300 transition-all cursor-pointer">
              Launch a B2B SaaS for Plumbers
            </button>
            <button className="bg-[#1c1528] hover:bg-[#2a1f3d] border border-transparent hover:border-purple-500/30 rounded-full px-4 py-2 text-sm text-gray-300 transition-all cursor-pointer">
              Develop a Marketplace for AI Agents
            </button>
            <button className="bg-[#1c1528] hover:bg-[#2a1f3d] border border-transparent hover:border-purple-500/30 rounded-full px-4 py-2 text-sm text-gray-300 transition-all cursor-pointer">
              Build documentation engine
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export { Hero1 };
