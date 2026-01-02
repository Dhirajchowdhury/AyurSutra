"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/scroll-reveal"
import { GradientText } from "@/components/gradient-text"
import { Sparkles, MapPin, Phone, Crown } from "lucide-react"

export default function PanchkarmaTherapistPage() {
  const [hover, setHover] = useState(false)

  const centres = [
    {
      name: "Ayush Ayurveda Wellness Centre",
      location: "Kolkata, West Bengal",
      description: "Specialized in Panchakarma detox and Ayurvedic therapies.",
    },
    {
      name: "Kerala Ayurvedic Healing Village",
      location: "Palakkad, Kerala",
      description: "Authentic Ayurveda treatments with traditional practices.",
    },
    {
      name: "Arya Vaidya Sala",
      location: "Kottakkal, Kerala",
      description: "Over 100 years of Ayurvedic healing excellence.",
    },
    {
      name: "Patanjali Yogpeeth",
      location: "Haridwar, Uttarakhand",
      description: "Integrated yoga and Panchakarma therapy.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white/90 to-pink-50">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <ScrollReveal>
          <Sparkles className="h-12 w-12 text-primary mx-auto mb-6" />
          <h1 className="text-5xl lg:text-6xl font-serif font-bold mb-6">
            Find the Best <GradientText>Panchakarma Therapists</GradientText>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover trusted hospitals, Ayurveda centres, and rehab facilities near you. 
            Subscribe for exclusive access to top doctors and direct contact details.
          </p>
        </ScrollReveal>
      </section>

      {/* Centres List */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {centres.map((centre, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-pink-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-6 w-6 text-pink-500" />
                <h3 className="text-xl font-semibold">{centre.name}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-3">{centre.location}</p>
              <p className="text-gray-700">{centre.description}</p>
              <Button
                variant="outline"
                className="mt-4 border-pink-400 text-pink-600 hover:bg-pink-50 hover:text-pink-700 rounded-full"
              >
                View Details
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Subscription Model */}
      <section className="py-20 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <Crown className="h-12 w-12 text-amber-500 mx-auto mb-6" />
          <h2 className="text-4xl font-serif font-bold mb-4">
            Unlock Premium Access
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Subscribe now to get exclusive access to direct contact details of 
            <span className="font-semibold text-pink-600"> top doctors, therapists, and Ayurveda specialists</span>.
          </p>

          <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-pink-100">
            <h3 className="text-2xl font-semibold mb-4">Premium Membership</h3>
            <p className="text-gray-700 mb-6">₹999/month — Cancel anytime</p>

            <Button
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 text-lg rounded-full"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              Subscribe Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
