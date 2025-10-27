"use dom"
import ActivityPopup from "@/components/activity-popup";
import AddActivity from "@/components/add-activity";
import CalendarView from "@/components/calendar-view";
import addActivityService from "@/stores/add-activity.service";
import { observer } from "mobx-react-lite";

const Index = observer(function Index() {
  return (
    <div className="flex flex-col relative min-h-screen w-full items-center bg-gradient-to-b from-gray-50 to-white pb-24">
      {addActivityService.isOpen && (
        <ActivityPopup addActivityService={addActivityService} />
      )}
      <h1 className="text-3xl font-bold mt-16 mb-2 text-center text-gray-800">
        Cooking Sessions<br/> This Week
      </h1>
      <div className="mt-4 w-full flex justify-center">
        <CalendarView />
      </div>
      <div className="fixed bottom-5 right-5">
        <AddActivity addActivityService={addActivityService} />
      </div>
    </div>
  );
});

export default Index;
