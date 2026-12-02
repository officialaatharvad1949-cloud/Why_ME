

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import WhyMe from "./components/why_me";
import "./App.css";

const dialogues = [
  {
    speaker: "Aoi Todo",
    text: "What kind of woman is your type?",
  },
  {
    speaker: "Aoi Todo",
    text: "A person's taste reveals a lot about their character!",
  },
  {
    speaker: "Aoi Todo",
    text: "Now then, tell me something about yourself!",
  },
];

function App() {
  const [currentDialogue, setCurrentDialogue] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [showWhyMe, setShowWhyMe] = useState(false);

  const handleNext = () => {
    if (currentDialogue < dialogues.length - 1) {
      setCurrentDialogue((prev) => prev + 1);
    } else {
      setShowVideo(true);
    }
  };

  const handleNextScene = () => {
    setShowVideo(false);
    setShowWhyMe(true);
  };

  if (showWhyMe) {
    return <WhyMe />;
  }

  return (
    <main className="game-screen">

      {/* Background */}
      <img
        src="/backgrounds/jjk_entrance.jpeg"
        alt="Tokyo background"
        className="game-background"
      />

      {/* Dark overlay */}
      <div className="game-overlay" />

      {/* Character */}
      {!showVideo && (
        <motion.img
          src="/characters/Todo/TodoWbg.png"
          alt="Aoi Todo"
          className="todo-character"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        />
      )}

      {/* Heading */}
      {!showVideo && (
        <h1 className="game-heading">
          THE ADVENTURE BEGINS
        </h1>
      )}

      {/* Dialogue box */}
      {!showVideo && (
        <motion.div
          className="dialogue-box"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDialogue}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="dialogue-speaker">
                {dialogues[currentDialogue].speaker}
              </h2>

              <p className="dialogue-text">
                {dialogues[currentDialogue].text}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            className="next-button"
            onClick={handleNext}
          >
            {currentDialogue === dialogues.length - 1
              ? "Play Cutscene →"
              : "Next →"}
          </button>
        </motion.div>
      )}

      {/* Video overlay */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            className="video-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.video
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              autoPlay
              controls
              playsInline
              className="cutscene-video"
            >
              <source
                src="/characters/Todo/What_type_of_Woman.mp4"
                type="video/mp4"
              />
              Your browser does not support video playback.
            </motion.video>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleNextScene}
              className="skip-button"
            >
              Skip to Next Scene →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default App;
