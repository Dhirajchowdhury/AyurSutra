


"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

// Interface with image field
interface YogaPose {
  id: string
  sanskrit: string
  english: string
  benefit: string
  description: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  image: string
}

// Yoga poses with placeholder image URLs (replace with local paths after downloading)
const yogaPoses: YogaPose[] = [
  {
    id: "tadasana",
    sanskrit: "Tadasana",
    english: "Mountain Pose",
    benefit: "Improves posture and balance",
    description: "Stand tall with feet hip-width apart, arms at sides, grounding through all four corners of feet.",
    difficulty: "Beginner",
    duration: "30-60 seconds",
    image: "https://images.pexels.com/photos/3772610/pexels-photo-3772610.jpeg", // Placeholder, download and save as /TADASANA_image.webp
  },
  {
    id: "bhujangasana",
    sanskrit: "Bhujangasana",
    english: "Cobra Pose",
    benefit: "Strengthens spine and opens chest",
    description: "Lie on stomach, place palms under shoulders, inhale and lift chest up while keeping elbows close.",
    difficulty: "Beginner",
    duration: "15-30 seconds",
    image: "https://images.pexels.com/photos/3772611/pexels-photo-3772611.jpeg", // Placeholder, download and save as /BHUJANGASANA_image.webp
  },
  {
    id: "trikonasana",
    sanskrit: "Trikonasana",
    english: "Triangle Pose",
    benefit: "Stretches legs, hips, and spine",
    description: "Stand with feet wide apart, extend arms, and bend sideways to touch shin or floor.",
    difficulty: "Intermediate",
    duration: "30-60 seconds",
    image: "https://images.pexels.com/photos/3772612/pexels-photo-3772612.jpeg", // Placeholder, download and save as /TRIKONASANA_image.jpg
  },
  {
    id: "vrikshasana",
    sanskrit: "Vrikshasana",
    english: "Tree Pose",
    benefit: "Enhances balance and focus",
    description: "Stand on one leg, place the other foot on the inner thigh, and bring hands to prayer position.",
    difficulty: "Beginner",
    duration: "20-40 seconds",
    image: "https://images.pexels.com/photos/3772613/pexels-photo-3772613.jpeg", // Placeholder, download and save as /VRIKSHASANA_image.webp
  },
  {
    id: "adho-mukha-svanasana",
    sanskrit: "Adho Mukha Svanasana",
    english: "Downward Facing Dog",
    benefit: "Stretches hamstrings and strengthens arms",
    description: "Form an inverted V-shape with body, hands and feet on the ground, hips lifted.",
    difficulty: "Beginner",
    duration: "30-60 seconds",
    image: "https://images.pexels.com/photos/3772614/pexels-photo-3772614.jpeg", // Placeholder, download and save as /ADHO_MUKHA_SVANASANA_image.webp
  },
  {
    id: "virabhadrasana-i",
    sanskrit: "Virabhadrasana I",
    english: "Warrior I",
    benefit: "Strengthens legs and opens hips",
    description: "Step one foot forward, bend knee, raise arms overhead, and square hips forward.",
    difficulty: "Beginner",
    duration: "20-40 seconds",
    image: "https://images.pexels.com/photos/3772615/pexels-photo-3772615.jpeg", // Placeholder, download and save as /VIRABHADRASANA_I_image.webp
  },
  {
    id: "virabhadrasana-ii",
    sanskrit: "Virabhadrasana II",
    english: "Warrior II",
    benefit: "Improves stamina and leg strength",
    description: "Stand with legs wide, one foot forward, arms extended, gaze over front hand.",
    difficulty: "Beginner",
    duration: "30-60 seconds",
    image: "https://images.pexels.com/photos/3772616/pexels-photo-3772616.jpeg", // Placeholder, download and save as /VIRABHADRASANA_II_image.webp
  },
  {
    id: "utthita-parsvakonasana",
    sanskrit: "Utthita Parsvakonasana",
    english: "Extended Side Angle",
    benefit: "Stretches sides and strengthens legs",
    description: "From Warrior II, lower forearm to thigh, extend other arm overhead.",
    difficulty: "Intermediate",
    duration: "30-60 seconds",
    image: "https://images.pexels.com/photos/3772617/pexels-photo-3772617.jpeg", // Placeholder, download and save as /UTTHITA_PARSVAKONASANA_image.webp
  },
  {
    id: "balasana",
    sanskrit: "Balasana",
    english: "Child's Pose",
    benefit: "Relieves stress and stretches hips",
    description: "Kneel, sit back on heels, fold forward, and rest forehead on ground.",
    difficulty: "Beginner",
    duration: "30-90 seconds",
    image: "https://images.pexels.com/photos/3772618/pexels-photo-3772618.jpeg", // Placeholder, download and save as /BALASANA_image.webp
  },
  {
    id: "setu-bandhasana",
    sanskrit: "Setu Bandhasana",
    english: "Bridge Pose",
    benefit: "Strengthens back and opens chest",
    description: "Lie on back, bend knees, lift hips toward ceiling, clasp hands under back.",
    difficulty: "Beginner",
    duration: "20-40 seconds",
    image: "https://images.pexels.com/photos/3772619/pexels-photo-3772619.jpeg", // Placeholder, download and save as /SETU_BANDHASANA_image.webp
  },
  {
    id: "dhanurasana",
    sanskrit: "Dhanurasana",
    english: "Bow Pose",
    benefit: "Improves flexibility and strengthens back",
    description: "Lie on stomach, grab ankles, lift chest and thighs upward.",
    difficulty: "Intermediate",
    duration: "15-30 seconds",
    image: "https://images.pexels.com/photos/3772620/pexels-photo-3772620.jpeg", // Placeholder, download and save as /DHANURASANA_image.webp
  },
  {
    id: "paschimottanasana",
    sanskrit: "Paschimottanasana",
    english: "Seated Forward Bend",
    benefit: "Stretches hamstrings and calms mind",
    description: "Sit with legs extended, reach forward to touch feet, hinge at hips.",
    difficulty: "Intermediate",
    duration: "30-60 seconds",
    image: "https://images.pexels.com/photos/3772621/pexels-photo-3772621.jpeg", // Placeholder, download and save as /PASCHIMOTTANASANA_image.webp
  },
  {
    id: "ardha-matsyendrasana",
    sanskrit: "Ardha Matsyendrasana",
    english: "Half Lord of the Fishes",
    benefit: "Improves digestion and spinal flexibility",
    description: "Sit with one leg bent, twist torso, and hold opposite knee.",
    difficulty: "Intermediate",
    duration: "20-40 seconds",
    image: "https://images.pexels.com/photos/3772622/pexels-photo-3772622.jpeg", // Placeholder, download and save as /ARDHA_MATSYENDRASANA_image.webp
  },
  {
    id: "savasana",
    sanskrit: "Savasana",
    english: "Corpse Pose",
    benefit: "Promotes relaxation and reduces stress",
    description: "Lie flat on back, arms at sides, close eyes, and breathe deeply.",
    difficulty: "Beginner",
    duration: "5-10 minutes",
    image: "https://images.pexels.com/photos/3772623/pexels-photo-3772623.jpeg", // Placeholder, download and save as /SAVASANA_image.webp
  },
  {
    id: "utkatasana",
    sanskrit: "Utkatasana",
    english: "Chair Pose",
    benefit: "Strengthens thighs and improves balance",
    description: "Stand, bend knees, lower hips as if sitting, raise arms overhead.",
    difficulty: "Intermediate",
    duration: "20-40 seconds",
    image: "https://images.pexels.com/photos/3772624/pexels-photo-3772624.jpeg", // Placeholder, download and save as /UTKATASANA_image.webp
  },
]

export default function YogaPoseCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [animatingPoses, setAnimatingPoses] = useState<Set<string>>(new Set())

  const nextPose = () => {
    setAnimatingPoses(new Set([yogaPoses[currentIndex].id]))
    setTimeout(() => {
      setAnimatingPoses(new Set())
      setCurrentIndex((prev) => (prev + 1) % yogaPoses.length)
    }, 500)
  }

  const prevPose = () => {
    setAnimatingPoses(new Set([yogaPoses[currentIndex].id]))
    setTimeout(() => {
      setAnimatingPoses(new Set())
      setCurrentIndex((prev) => (prev - 1 + yogaPoses.length) % yogaPoses.length)
    }, 500)
  }

  const pose = yogaPoses[currentIndex]

  return (
    <div className="w-full flex items-center justify-center p-6">
      <Card className="w-full max-w-3xl overflow-hidden shadow-2xl rounded-3xl border border-pink-200/50 bg-white/70 backdrop-blur-lg">
        <CardHeader className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-gradient-to-r from-pink-100/80 to-orange-100/80">
          <CardTitle className="text-2xl font-bold text-pink-800">
            {pose.english} <span className="text-sm text-pink-500">({pose.sanskrit})</span>
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevPose}
              className="rounded-full border-pink-300 text-pink-600 hover:bg-pink-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextPose}
              className="rounded-full border-pink-300 text-pink-600 hover:bg-pink-100"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="grid md:grid-cols-2 gap-6 p-6 items-center">
          {/* Pose Image */}
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-pink-50 to-orange-50 flex items-center justify-center">
            <img
              src={pose.image}
              alt={pose.english}
              className={`max-h-full max-w-full object-contain transition-all duration-500 ${
                animatingPoses.has(pose.id) ? "animate-pulse scale-110" : ""
              }`}
            />
          </div>

          {/* Pose Details */}
          <div className="space-y-4 text-gray-800">
            <p className="text-lg font-medium text-pink-700">{pose.benefit}</p>
            <p className="text-gray-600">{pose.description}</p>
            <div className="flex gap-4 text-sm">
              <span className="px-3 py-1 bg-pink-100 rounded-full text-pink-700 font-medium">
                {pose.difficulty}
              </span>
              <span className="px-3 py-1 bg-orange-100 rounded-full text-orange-700 font-medium">
                {pose.duration}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
