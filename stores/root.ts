import type { Calendar } from "@/types";
import { makeAutoObservable } from "mobx";

class RootStore {
  dummyCalendar: Calendar = {
    "2025-10-27": {
      "10:00": {
        activity: "Breakfast",
        endTime: "10:30",
      },
      "12:30": {
        activity: "Lunch", 
        endTime: "13:15",
      },
      "18:00": {
        activity: "Dinner",
        endTime: "19:00",
      },
      "15:30": {
        activity: "Snack",
        endTime: "15:45",
      }
    },
  };
  constructor() {
    makeAutoObservable(this);
  }
}

export const rootStore = new RootStore();