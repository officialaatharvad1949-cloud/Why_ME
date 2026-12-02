
import { useState } from "react";
import { motion } from "motion/react";

interface NameInputProps {
  onSubmit: (name: string) => void;
}

function NameInput({ onSubmit }: NameInputProps) {

  const [name, setName] = useState("");

  function handleSubmit() {
    if (name.trim() === "") return;

    onSubmit(name.trim());
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen flex flex-col items-center justify-center text-white px-6"
    >

      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Before we begin...
      </h1>

      <p className="text-purple-300 mb-8">
        What should I call you?
      </p>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSubmit();
        }}
        placeholder="Enter your name..."
        className="w-full max-w-sm p-4 rounded-xl
        bg-white/10 border border-purple-400
        outline-none text-white"
      />

      <button
        onClick={handleSubmit}
        className="mt-6 px-10 py-3 bg-purple-600
        rounded-full hover:bg-purple-500 transition"
      >
        Continue →
      </button>

    </motion.div>
  );
}

export default NameInput;
