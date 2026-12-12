#!/usr/bin/env bun
import { createCliRenderer, InputRenderableEvents, KeyEvent, TextAttributes } from "@opentui/core";
import { createRoot, useKeyboard, useRenderer } from "@opentui/react";
import { useEffect, useState } from "react";
import { randomScrambleForEvent } from "cubing/scramble";
import { setSearchDebug } from "cubing/search";

let scramble = ""
let isTiming = false
let time_string = "0.00"
let timer_time = 0
let time_start = 0
let selected_cube: string = "333"

const events: Array<string> = ["333", "222", "444", "555", "666", "777", "clock", "minx", "pyram", "skewb", "sq1"];

setSearchDebug({logPerf: false})

function App() {
  const [scrambleState, setScramble] = useState(scramble)
  const [timeString, setTimeString] = useState(time_string)
  const [debugText, setDebugText] = useState("")

  function generateNewScramble(event: string){
    randomScrambleForEvent(event).then((result) => {
      scramble = result.toString()
      setScramble(scramble)
    })
  }

  function getTimeString(time_ms: number){
    const ms = Math.floor((time_ms%1000)/10)
    const seconds = Math.floor((time_ms/1000)%60)
    const minutes = Math.floor((time_ms/(1000*60)))

    return (minutes > 0? (minutes + ":"):"") + seconds + "." + (ms < 10? "0" + ms : ms)
  }

  function handleDown(event: KeyEvent){
    if (!isTiming){
      isTiming = true
      time_start = Date.now()
      return
    }
    isTiming = false
    generateNewScramble(selected_cube)
  }

  useKeyboard((key) => {
    if (key.name === "space") handleDown(key)
  })
  useEffect(() => {
    const timerInterval = setInterval(() => {
      if (isTiming){
        timer_time = Date.now()-time_start
        time_string = getTimeString(timer_time)
        setTimeString(time_string)
      }
    }, 10)

    generateNewScramble("333")
  }, [])

  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box position="absolute" top={0} alignItems="center" justifyContent="center" paddingTop={3} paddingRight={15} paddingLeft={15}>
        <text textAlign="center">{scrambleState}</text>
        <text marginTop={1}>Press space to start</text>
        <text marginTop={1}>{debugText}</text>
      </box>
      <box justifyContent="center" alignItems="flex-end" position="absolute">
        <ascii-font font="block" text={time_string}/>
      </box>
      <box left={0} top={0} position="absolute">
        <select options={[
          { name: "3x3x3", description: "2x2x2" },
          { name: "2x2x2", description: "3x3x3" },
          { name: "4x4x4", description: "4x4x4" },
          { name: "5x5x5", description: "5x5x5" },
          { name: "6x6x6", description: "6x6x6" },
          { name: "7x7x7", description: "7x7x7" },
          { name: "Clock", description: "Clock" },
          { name: "Megaminx", description: "Megaminx" },
          { name: "Pyraminx", description: "Pyraminx" },
          { name: "Skewb", description: "Skewb" },
          { name: "Square-1", description: "Square-1" },
        ]} onChange={(new_event) => {
          selected_cube = events[new_event]?? "333"
          generateNewScramble(selected_cube)
        }} width={13} height={100} focused></select>
      </box>
    </box>
  );
}

const renderer = await createCliRenderer({exitOnCtrlC:true});
createRoot(renderer).render(<App />);
