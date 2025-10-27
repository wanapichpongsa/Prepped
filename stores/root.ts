import type { Calendar } from "@/types";
import { makeAutoObservable } from "mobx";

class RootStore {
  dummyCalendar: Calendar = {
    "2025-10-27": {
      "10:00": {
        activity: "Breakfast",
        endTime: "10:30",
      },
    },
  };
  constructor() {
    makeAutoObservable(this);
  }
}

export const rootStore = new RootStore();