"use dom"
import breakfastImage from "@/assets/images/breakfast.png";
import dinnerImage from "@/assets/images/dinner.png";
import lunchImage from "@/assets/images/lunch.png";
import snackImage from "@/assets/images/snack.png";
import { rootStore } from "@/stores/root";
import { Image } from "expo-image";
import { observer } from "mobx-react-lite";

const CalendarView = observer(function CalendarView() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-2xl px-4">
      {Object.entries(rootStore.dummyCalendar).map(([date, activities]) => (
        <div
          key={date}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">
              {new Date(date).toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </h2>
          </div>
          <div className="p-4 space-y-3">
            {Object.entries(activities).map(([time, activity]) => (
              <div
                key={time}
                className="flex items-start gap-2 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1 flex-col gap-1">
                  <div className="font-medium text-gray-800">
                    {activity.activity}
                  </div>
                  <div className="text-xs text-gray-500">
                    {time} - {activity.endTime}
                  </div>
                </div>
                <div id="activity-icon" className="flex items-center justify-center">
                  <Image
                    style={{ width: 40, height: 40 }}
                    source={
                      activity.activity === "Breakfast" ? breakfastImage :
                      activity.activity === "Lunch" ? lunchImage :
                      activity.activity === "Dinner" ? dinnerImage :
                      snackImage
                    }
                    alt={activity.activity}
                    contentFit="contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
});

export default CalendarView;

