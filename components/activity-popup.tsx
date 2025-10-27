"use dom"
import type { AddActivityService } from "@/stores/add-activity.service";
import { X } from "lucide-react";
import { observer } from "mobx-react-lite";

export default observer(function ActivityPopup({ addActivityService }: { addActivityService: AddActivityService }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addActivityService.addActivity();
  };

  if (!addActivityService.isOpen) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Add Activity</h2>
          <button
            onClick={addActivityService.togglePopup}
            className="
              text-gray-500 hover:text-gray-700
              transition-colors
            "
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              value={addActivityService.localDate}
              onChange={(e) => addActivityService.setLocalDate(e.target.value)}
              required
              className="
                w-full px-3 py-2
                border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                outline-none transition-all
              "
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Time
            </label>
            <input
              type="time"
              value={addActivityService.localTime}
              onChange={(e) => addActivityService.setLocalTime(e.target.value)}
              required
              className="
                w-full px-3 py-2
                border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                outline-none transition-all
              "
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Activity
            </label>
            <select
              value={addActivityService.activity}
              onChange={(e) => addActivityService.setActivity(e.target.value as "Breakfast" | "Lunch" | "Dinner" | "Snack")}
              className="
                w-full px-3 py-2
                border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                outline-none transition-all
              "
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Snack">Snack</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Time
            </label>
            <input
              type="time"
              value={addActivityService.endTime}
              onChange={(e) => addActivityService.setEndTime(e.target.value)}
              required
              className="
                w-full px-3 py-2
                border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent
                outline-none transition-all
              "
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={addActivityService.togglePopup}
              className="
                flex-1 px-4 py-2
                border border-gray-300 rounded-lg
                text-gray-700 font-medium
                hover:bg-gray-50
                transition-colors
              "
            >
              Cancel
            </button>
            <button
              type="submit"
              className="
                flex-1 px-4 py-2
                bg-gradient-to-br from-emerald-400 to-teal-500
                text-white font-medium rounded-lg
                hover:shadow-lg
                transition-all
              "
            >
              Add Activity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});