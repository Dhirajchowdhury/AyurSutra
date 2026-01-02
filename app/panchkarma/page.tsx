"use client"

import FloatingNavbar from "@/components/floating-navbar"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { GradientText } from "@/components/gradient-text"
import { SpiritualCard } from "@/components/spiritual-card"
import { Button } from "@/components/ui/button"
import { Leaf, Wind, Flame, Mountain } from "lucide-react"
import { AuroraBackground } from "@/components/aurora-background"
import CustomCursor from "@/components/CustomCursor"
import { useState } from "react"
import Chatbot from "@/components/Chatbot"

export default function PanchakarmaPage() {
  const [hover, setHover] = useState(false);

  // Main Panchakarma therapies
  const therapies = [
    {
      name: "Vamana (Therapeutic Emesis)",
      description:
        "Induces controlled vomiting to eliminate excess Kapha toxins from the body, improving respiratory and digestive health.",
      icon: Wind,
      benefits: ["Respiratory wellness", "Detoxifies stomach", "Boosts immunity"],
    },
    {
      name: "Virechana (Purgation Therapy)",
      description:
        "Cleanses the Pitta-related toxins from the gastrointestinal tract using herbal laxatives for internal purification.",
      icon: Flame,
      benefits: ["Purifies liver", "Improves digestion", "Balances Pitta dosha"],
    },
    {
      name: "Basti (Medicated Enema Therapy)",
      description:
        "Administers herbal decoctions through the colon to eliminate Vata toxins and rejuvenate the body.",
      icon: Mountain,
      benefits: ["Improves digestion", "Reduces joint pain", "Balances Vata dosha"],
    },
    {
      name: "Nasya (Nasal Administration)",
      description:
        "Administers medicated oils or powders through the nostrils to cleanse head and sinuses.",
      icon: Leaf,
      benefits: ["Clears sinuses", "Improves mental clarity", "Reduces headaches"],
    },
    {
      name: "Raktamokshana (Bloodletting Therapy)",
      description:
        "Removes impure blood to treat specific skin disorders and circulatory issues.",
      icon: Flame,
      benefits: ["Improves circulation", "Treats skin disorders", "Detoxifies blood"],
    },
  ]

  // Principles of Panchakarma
  const principles = [
    {
      title: "Detoxification",
      description: "Eliminates accumulated toxins (Ama) from the body for improved health.",
      icon: "💧",
    },
    {
      title: "Balance of Doshas",
      description: "Restores natural balance of Vata, Pitta, and Kapha in the body.",
      icon: "⚖️",
    },
    {
      title: "Rejuvenation",
      description: "Enhances strength, vitality, and immunity after cleansing.",
      icon: "🌿",
    },
    {
      title: "Prevention of Disease",
      description: "Prepares the body to prevent future imbalances and chronic conditions.",
      icon: "🛡️",
    },
  ]

  // Step-by-step Panchakarma process
  const processSteps = [
    {
      title: "Purvakarma (Preliminary Preparations)",
      description: "Internal oleation and fomentation to loosen toxins and prepare the body.",
      icon: "🛁",
    },
    {
      title: "Pradhanakarma (Main Therapies)",
      description: "Execution of the five main Panchakarma therapies according to individual constitution.",
      icon: "⚡",
    },
    {
      title: "Paschatkarma (Post Therapy Care)",
      description: "Dietary and lifestyle recommendations to maintain balance and rejuvenation.",
      icon: "🍃",
    },
  ]

  return (
    <div className="min-h-screen bg-background relative">
      <AuroraBackground/>
      <FloatingNavbar />
      <CustomCursor isHover={hover}/>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <ScrollReveal>
                <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-8 leading-tight">
                  The Science of <GradientText>Panchakarma</GradientText>
                </h1>
                <p className="text-xl lg:text-2xl text-muted-foreground mb-12 leading-relaxed">
                  Discover the ancient Ayurvedic detoxification therapies designed to cleanse, rejuvenate, and restore balance to your body, mind, and spirit.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="relative flex gap-10 ">
                  <img
                    src="/panchakarma-hero.png"
                    alt="Panchakarma therapies"
                    className="rounded-2xl shadow-2xl mx-auto floating"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-2xl" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* What is Panchakarma */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
                    What is <GradientText>Panchakarma</GradientText>?
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    Panchakarma, meaning "five actions," is a set of five detoxification therapies in Ayurveda. It aims to cleanse the body of toxins (Ama), balance the doshas, and rejuvenate the physical and mental systems.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <ScrollReveal delay={100}>
                  <div className="space-y-6">
                    <img
                      src="/panchakarma-concept.png"
                      alt="Panchakarma cleansing concept"
                      className="rounded-xl shadow-lg w-full"
                    />
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <SpiritualCard className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-3 mb-6">
                        <Leaf className="h-8 w-8 text-primary" />
                        <h3 className="text-2xl font-serif font-semibold">Core Principles</h3>
                      </div>

                      <div className="space-y-4">
                        {principles.map((principle) => (
                          <div key={principle.title} className="flex items-start space-x-3">
                            <div className="text-2xl flex-shrink-0">{principle.icon}</div>
                            <div>
                              <h4 className="font-semibold mb-1">{principle.title}</h4>
                              <p className="text-sm text-muted-foreground">{principle.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </SpiritualCard>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Panchakarma Therapies */}
        <section className="py-20 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
                    Main <GradientText>Therapies</GradientText>
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    Panchakarma includes five primary therapies that target different doshas and body systems to detoxify, rejuvenate, and maintain balance.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid lg:grid-cols-3 gap-8">
                {therapies.map((therapy, index) => (
                  <ScrollReveal key={therapy.name} delay={index * 150}>
                    <SpiritualCard className="p-8 h-full hover:scale-105 transition-transform duration-300">
                      <div className="space-y-6 text-center">
                        <div
                          className={`w-20 h-20 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center mx-auto mb-4`}
                        >
                          <therapy.icon className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold">{therapy.name}</h3>
                        <p className="text-sm text-muted-foreground">{therapy.description}</p>
                        <div className="mt-3">
                          <h4 className="font-semibold text-primary mb-1">Benefits:</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            {therapy.benefits.map((b) => (
                              <li key={b} className="flex items-center space-x-2">
                                <span className="w-1 h-1 bg-primary rounded-full" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SpiritualCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Panchakarma Process */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
                    Step-by-Step <GradientText>Panchakarma Process</GradientText>
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    Understand the structured stages of Panchakarma for optimal detoxification, rejuvenation, and balance.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid md:grid-cols-3 gap-8">
                {processSteps.map((step, index) => (
                  <ScrollReveal key={step.title} delay={index * 150}>
                    <SpiritualCard className="p-6 text-center hover:scale-105 transition-transform duration-300">
                      <div className="space-y-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center mx-auto">
                          <span className="text-2xl">{step.icon}</span>
                        </div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </SpiritualCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <ScrollReveal>
                <div className="space-y-8">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold">
                    Begin Your <GradientText>Panchakarma Journey</GradientText>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Explore personalized detox and rejuvenation therapies based on Ayurvedic principles to restore your health, vitality, and balance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-semibold px-8 py-3"
                    >
                      Book a Panchakarma Session
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Chatbot */}
        <Chatbot />
      </main>

      <Footer />
    </div>
  )
}
