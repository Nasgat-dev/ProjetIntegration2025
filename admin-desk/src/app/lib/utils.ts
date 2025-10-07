import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {Notify} from "notiflix"


// Utility function to merge class names conditionally
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}



// Notification message functions
export const notifySuccess = (message: string)=>{
    Notify.success(message);
};

export const notifyFailure = (message: string)=>{
    Notify.failure(message);
};