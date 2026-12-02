
import { motion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  Rocket,
  Lightbulb
} from "lucide-react";
<h1 className="text-6xl font-bold text-purple-500">
  TAILWIND IS WORKING!
</h1>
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
    <section className="min-h-screen bg-slate-950 text-white px-6 py-16 md:px-20">

      <div className="max-w-6xl mx-auto">

        {/* Introduction */}
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight">


          sirr voh anime bakchodi me bahut time gaya . but usse bhi important cheez mere papa ab mujhe sone ko bol rahe hai . 

          Papa ka dar . baki ka jjk kal dekhenge .

          honestly bahut creative idea tha . but implementation me g faat gai
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            The Industry Mentorship Program
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Why should you
            <span className="text-purple-400">
              {" "}select me?
            </span>
          </h1>

          <p className="text-slate-400 mt-6 max-w-2xl text-lg leading-relaxed">
            I don't claim to know everything.
            But I bring curiosity, a willingness to
            learn, and the determination to turn
            ideas into meaningful outcomes.
          </p>
        </motion.div>

        {/* Reasons */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6
                }}
                whileHover={{ y: -6 }}
                className="p-8 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-purple-500 transition-colors"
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

        {/* Ryan Gosling intermission */}

        <div className="mt-16 space-y-5">

          <div className="w-full h-64 md:h-96 overflow-hidden rounded-2xl">
            <img
              src="/gifs/ryan-gosling-funny.gif"
              alt="Ryan Gosling"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-slate-400 leading-relaxed">
            I mean seriously. AI ne bahut lamba feka hai.
            Itna toh maine bhi nahi socha tha.
            Baki website toh fun fun me banayi hai.
          </p>

        </div>

        {/* Main message */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 border-t border-slate-800 pt-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold">
            Give me the opportunity.
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl leading-relaxed">
            I want to learn from industry professionals,
            understand real-world challenges, collaborate
            with others and contribute wherever my skills
            can make a difference.
          </p>

          <p className="text-purple-400 mt-8 font-medium">
            Ready to learn. Ready to build. Ready to contribute.
          </p>
        </motion.div>

        {/* The questionable decisions section */}

        <div className="mt-16 space-y-6">

          <div className="w-full h-64 overflow-hidden rounded-2xl">
            <img
              src="/gifs/doraemon-tongue-out.gif"
              alt="Doraemon"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-slate-400 leading-relaxed">
            Pata nahi sir, mai konse nashe me ye sab add kar raha hu.
          </p>

          <img
            src="/gifs/cat-yes-sir.gif"
            alt="Cat saying yes sir"
            className="w-full max-w-md h-64 object-cover rounded-2xl"
          />

          <p className="text-slate-400 leading-relaxed">
            Ummmm... Maki Zenin kitni cute hai.
          </p>

          <img
            src="/gifs/maki.gif"
            alt="Maki Zenin"
            className="w-full max-w-xl h-72 object-cover rounded-2xl"
          />

        </div>

        {/* Ending */}

        <div className="mt-20 border-t border-slate-800 pt-10 pb-16">

          <h2 className="text-3xl font-bold">
            That's all, folks.
          </h2>

          <p className="text-purple-400 mt-4 font-medium">
            Thank you for your time. :)
          </p>

        </div>

      </div>
    </section>
  );
}

export default WhyMe;

