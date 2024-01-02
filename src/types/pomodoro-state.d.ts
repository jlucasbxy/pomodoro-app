import { PomodoroTypes } from "./pomodoro-types"

export interface PomodoroState{
    minutes:number,
    seconds:number,
    type:PomodoroTypes
}