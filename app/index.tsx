"use dom"
import AddSession from "@/components/add-session";
import CalendarView from "@/components/calendar-view";

function Index() {
  return (
    <div className="flex flex-col relative min-h-screen w-full items-center bg-gradient-to-b from-gray-50 to-white pb-24">
      <h1 className="text-3xl font-bold mt-16 mb-2 text-center text-gray-800">
        Cooking Sessions<br/> This Week
      </h1>
      <div className="mt-4 w-full flex justify-center">
        <CalendarView />
      </div>
      <div className="fixed bottom-8 right-8">
        <AddSession />
      </div>
    </div>
  );
}

export default Index;
