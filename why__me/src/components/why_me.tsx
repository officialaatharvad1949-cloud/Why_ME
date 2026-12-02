
import { motion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  Rocket,
  Lightbulb
} from "lucide-react";

const reasons = [
  {
    icon: Code2,
    title: "Technical Foundation",
    description:
      "I have hands-on experience with programming, web development and building functional projects. I enjoy turning ideas into working solutions."
  },
  {
    icon: BrainCircuit,
    title: "Continuous Learning",
    description:
      "I am actively exploring AI, machine learning and modern technologies. I believe in learning by experimenting and building."
  },
  {
    icon: Rocket,
    title: "Execution Matters",
    description:
      "I have worked on real projects involving frontend development, backend integration and data management. I want to take ideas beyond theory."
  },
  {
    icon: Lightbulb,
    title: "Curiosity and Initiative",
    description:
      "I am willing to ask questions, take responsibility, collaborate and learn from people with industry experience."
  }
];

function WhyMe() {
  return (
    <section className="min-h-screen bg-slate-950 text-white
      px-6 py-24 md:px-20">

      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-purple-400 uppercase
            tracking-[0.3em] text-sm mb-4">
            The Industry Mentorship Program
          </p>

          <h1 className="text-4xl md:text-6xl
            font-bold leading-tight">
            Why should you
            <span className="text-purple-400">
              {" "}select me?
            </span>
          </h1>

          <p className="text-slate-400 mt-6
            max-w-2xl text-lg leading-relaxed">
            I don't claim to know everything.
            But I bring curiosity, a willingness to
            learn, and the determination to turn
            ideas into meaningful outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6
                }}
                whileHover={{ y: -6 }}
                className="p-8 rounded-2xl
                  border border-slate-800
                  bg-slate-900/70
                  hover:border-purple-500
                  transition-colors"
              >
                <Icon
                  size={32}
                  className="text-purple-400 mb-6"
                />

                <h2 className="text-xl font-semibold mb-3">
                  {reason.title}
                </h2>

                <p className="text-slate-400 leading-relaxed">
                  {reason.description}
                </p>

              </motion.div>
            );
          })}

        </div>
        <div className="w-full h-64 overflow-hidden rounded-2xl">

           <img
           src="/gifs/ryan-gosling-funny.gif"
           alt="Anime animation"
           className="w-full h-full object-cover"
            />

        </div>
        <div>
            <p className="text-slate-400 mt-4 max-w-2xl
            leading-relaxed">
            I mean seriously . Ai ne bahut lamba feka hai . 
            itna toh maine bhi nahi socha that . baki website toh fun fun me banyi hai.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 border-t border-slate-800 pt-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold">
            Give me the opportunity.
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl
            leading-relaxed">
            I want to learn from industry professionals,
            understand real-world challenges, collaborate
            with others and contribute wherever my skills
            can make a difference.
          </p>
          

          <p className="text-purple-400 mt-8 font-medium">
            Ready to learn. Ready to build. Ready to contribute.
          </p>
        </motion.div>

        <div className="w-full h-64 overflow-hidden rounded-2xl">

           <img
           src="/gifs/doraemon-tongue-out.gif"
           alt="Anime animation"
          className="w-full h-full object-cover"
            />

        </div>
        <div>
            <p className="text-slate-400 mt-4 max-w-2xl
            leading-relaxed">
            pta nahi sir mai konse nashe me ye sab add kr raha hu
          </p>
          <img
            src="/gifs/cat-yes-sir.gif"
            alt= "Anime animation"
            className="w-full h-full object-cover"
            />
            <p className="text-slate-400 mt-4 max-w-2xl leading-relaxed">


                ummmm Maki Zenin kitni cute hai 
            </p>
            <img
            src="/gifs/maki.gif"
            alt= "Anime animation"
            className="w-full h-full object-cover"
            />
        </div>

      </div>
    </section>
  );
}

export default WhyMe;
