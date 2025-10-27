import { makeAutoObservable } from "mobx";
import { rootStore } from "./root";

class AddActivityService {
  isOpen = false;
  localDate = "";
  localTime = "";
  activity: "Breakfast" | "Lunch" | "Dinner" | "Snack" = "Breakfast";
  endTime = "";

  constructor() {
    makeAutoObservable(this);
  }

  togglePopup = () => {
    this.isOpen = !this.isOpen;
  }

  setLocalDate = (date: string) => {
    this.localDate = date;
  }

  setLocalTime = (time: string) => {
    this.localTime = time;
  }

  setActivity = (activity: "Breakfast" | "Lunch" | "Dinner" | "Snack") => {
    this.activity = activity;
  }

  setEndTime = (time: string) => {
    this.endTime = time;
  }

  addActivity = () => {
    if (!rootStore.dummyCalendar[this.localDate]) {
      rootStore.dummyCalendar[this.localDate] = {};
    }
    rootStore.dummyCalendar[this.localDate][this.localTime] = {
      activity: this.activity,
      endTime: this.endTime,
    };
    this.resetForm();
    this.togglePopup();
  }

  resetForm = () => {
    this.localDate = "";
    this.localTime = "";
    this.activity = "Breakfast";
    this.endTime = "";
  }
}

const addActivityService = new AddActivityService();
export type { AddActivityService };
export default addActivityService;