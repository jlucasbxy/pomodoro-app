import { PomodoroTypes } from "./pomodoro-types"

export interface PomodoroState{
    minutes:number,
    paused:boolean,
    seconds:number,
    type:PomodoroTypes
}