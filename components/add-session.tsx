"use dom"

import { PlusIcon } from "lucide-react";

export default function AddSession() {
  return (
    <button
      className="
        flex items-center justify-center
        w-14 h-14
        rounded-full
        bg-gradient-to-br from-emerald-400 to-teal-500
        text-white
        shadow-lg
        hover:shadow-xl hover:scale-110
        active:scale-95
        transition-all duration-200
        cursor-pointer
      "
    >
      <PlusIcon className="w-6 h-6" />
    </button>
  );
}