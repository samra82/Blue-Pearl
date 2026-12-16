"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function About() {
  const teamMembers = [
    {
      name: "Samra",
      role: "Frontend Developer",
      description:
        "Brings our visuals and animations to life, creating an interactive, playful experience.",
    },
    {
      name: "Habiba",
      role: "Backend Developer",
      description:
        "Ensures that all data flows seamlessly and the website runs smoothly.",
    },
    {
      name: "Rubina",
      role: "Data Researcher",
      description:
        "Turns raw NASA data into fascinating narratives that anyone can explore and understand.",
    },
  ];

  const sectionVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardHover = {
    hover: { scale: 1.05 },
  };

  // Gradient heading class
  const gradientHeading =
    "text-4xl font-bold bg-gradient-to-r from-[#00AEEF] to-[#00FFFF] bg-clip-text text-transparent";

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-16 space-y-20">
      {/* About Us Section */}
      <motion.section
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        <h2 className={gradientHeading}>About Us</h2>
        <p className="text-gray-200 text-lg max-w-3xl mx-auto">
          Blue Pearl is an interactive, gamified platform where exploring Earth and space becomes
          an adventure. We take real NASA data and transform it into fun, easy-to-understand
          experiences for everyone—whether you&apos;re a student, a curious learner, or just someone
          fascinated by our planet and beyond.
        </p>
        <div className="border-t border-gray-600 mt-8"></div>
      </motion.section>

      {/* Our Journey Section */}
      <motion.section
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        <h2 className={gradientHeading}>Our Journey</h2>
        <p className="text-gray-200 text-lg max-w-3xl mx-auto">
          Our journey started with the hackathon theme: “Deep Dive: Immersive Data Stories from
          Ocean to Sky.” We wanted to create a website that makes complex scientific data engaging
          and accessible. From oceans to the atmosphere and the stars above, we turned numbers and
          charts into stories you can explore and interact with.
        </p>
        <div className="border-t border-gray-600 mt-8"></div>
      </motion.section>

      {/* Our Mission Section */}
      <motion.section
        className="text-center space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        <h2 className={gradientHeading}>Our Mission</h2>
        <p className="text-gray-200 text-lg max-w-3xl mx-auto">
          Our mission is to ignite curiosity and inspire exploration. By making Earth and space
          data interactive and visually engaging, we aim to make learning about our planet fun,
          immersive, and meaningful—even if you don’t have a scientific background.
        </p>
        <div className="border-t border-gray-600 mt-8"></div>
      </motion.section>

      {/* Meet the Team Section */}
      <motion.section
        className="space-y-8 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        <h2 className={gradientHeading}>Meet the Team</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          {teamMembers.map((member) => (
            <motion.div
              key={member.name}
              whileHover="hover"
              variants={cardHover}
              className="flex-1 max-w-xs mx-auto"
            >
              <Card className="bg-[#F5F5F5] shadow-lg hover:shadow-xl h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="text-gray-900">
                    {member.role} – {member.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="text-gray-800">
                    {member.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
