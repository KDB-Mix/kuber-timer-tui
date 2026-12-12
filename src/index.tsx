import { createCliRenderer, KeyEvent, TextAttributes } from "@opentui/core";
import { createRoot, useKeyboard } from "@opentui/react";
import { useEffect, useState } from "react";
import { randomScrambleForEvent } from "cubing/scramble";
import { setSearchDebug } from "cubing/search";

let scramble = ""

setSearchDebug({logPerf: false})

randomScrambleForEvent("333").then((result) => {
  scramble = result.toString()
})

function App() {
  const [scrambleState, setScramble] = useState(scramble)

  function handleDown(event: KeyEvent){

  }

  useKeyboard((key) => {
    if (key.name == "space"){
      handleDown(key)
    }
  })
  useEffect(() => {
    randomScrambleForEvent("333").then((result) => {
      scramble = result.toString()
      setScramble(scramble)
    })
  }, [])

  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box position="absolute" top={0} alignItems="center" justifyContent="center" paddingTop={3}>
        <text>{scrambleState}</text>
        <text marginTop={1}>Hold space to start</text>
      </box>
      <box justifyContent="center" alignItems="flex-end" position="absolute">
        <ascii-font font="block" text="00:00.00" color={time_color}/>
      </box>
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
