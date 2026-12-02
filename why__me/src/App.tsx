
import { useState } from "react";
import { AnimatePresence } from "motion/react";

import Intro from "./components/intro";
import NameInput from "./components/NameInput";
import why_me from "./components/why_me";


function Simple_app(){
  return why_me();
}
function App() {

  const [scene, setScene] = useState("intro");
  const [userName, setUserName] = useState("");

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/aoi_todo1.jpeg')"
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Story Scenes */}
      <div className="relative z-10">

        <AnimatePresence mode="wait">

          {scene === "intro" && (
            <Intro
              key="intro"
              onStart={() => setScene("name")}
            />
          )}

          {scene === "name" && (
            <NameInput
              key="name"
              onSubmit={(name) => {
                setUserName(name);
                setScene("story");
              }}
            />
          )}

          {scene === "story" && (
            <div key="story" className="min-h-screen flex items-center justify-center text-white">
              <h1 className="text-5xl font-bold">
                Welcome, {userName}!
              </h1>
            </div>
          )}

        </AnimatePresence>

      </div>

    </main>
  );
}

export default Simple_app;

