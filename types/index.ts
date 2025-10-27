type DayActivities = { 
  [localTime: string]: {
    activity: "Breakfast" | "Lunch" | "Dinner" | "Snack";
    endTime: string;
  }
}

type Calendar = {
  [localDate: string]: DayActivities;
}

export type { Calendar, DayActivities };
