


// "use client";
// import { useState, useEffect, useRef } from "react";
// import { Minus, MessageCircle } from "lucide-react"; // icons (lucide-react)
// import CustomCursor from "@/components/CustomCursor"

// export default function Chatbot() {
//   const [hover, setHover] = useState(false);
//   const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
//   const [input, setInput] = useState("");
//   const [isOpen, setIsOpen] = useState(false); // 🔹 default minimized
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);

//   const GEMINI_API_KEY = "AIzaSyDV4mGANyeFZlNAr_vMFM6R4MBeGBIvmjs";

//   const WEBSITE_DESCRIPTION = `
//   You are AyurYoga's personalized assistant.
//   The website is about Ayurvedic healing, Yoga practices, wellness,
//   meditation, natural remedies, and holistic lifestyle guidance.
//   Always answer in a friendly, helpful, and knowledgeable tone using plain text only (no Markdown, no bold, no italics, no asterisks).
//   For responses with multiple points or steps, list them on separate lines starting with a dash (-) followed by a space (e.g., - Item 1). 
//   Keep introductory remarks or conclusions as single lines without dashes, and do not include them in the list.
//   If users ask unrelated questions, politely bring the conversation back to AyurYoga.
//   `;

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = { sender: "user", text: input };
//     setMessages((prev) => [...prev, userMessage]);
//     setInput("");

//     try {
//       const res = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [
//               { role: "user", parts: [{ text: WEBSITE_DESCRIPTION }] },
//               { role: "user", parts: [{ text: input }] },
//             ],
//           }),
//         }
//       );

//       const data = await res.json();
//       let reply =
//         data.candidates?.[0]?.content?.parts?.[0]?.text ||
//         "No response from Gemini";

//       // Remove asterisks and potential Markdown formatting
//       reply = reply.replace(/\*\*/g, "").replace(/\*/g, "").trim();

//       // Split into lines and process
      
//       const lines = reply.split("\n").map(line => line.trim()).filter(line => line);

//       if (lines.length > 1) {
//         // Check for list items (lines starting with "- ")
//         const listItems = lines.filter(line => line.startsWith("- "));
//         const nonListLines = lines.filter(line => !line.startsWith("- "));

//         const formattedReply = (
//           <>
//             {nonListLines.length > 0 && <p className="text-gray-700">{nonListLines.join(" ")}</p>}
//             {listItems.length > 0 && (
//               <ul className="list-disc list-inside text-gray-700 mt-2">
//                 {listItems.map((item, index) => (
//                   <li key={index} className="py-1">{item.replace("- ", "")}</li>
//                 ))}
//               </ul>
//             )}
//           </>
//         );
//         setMessages((prev) => [...prev, { sender: "bot", text: formattedReply }]);
//       } else {
//         setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: "Error: Could not connect." },
//       ]);
//     }
//   };

//   // 🔹 Auto-scroll effect
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   return (
//     <div className="fixed bottom-6 right-6 z-[100]" 
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}>
//       <CustomCursor isHover={hover} />
//       {isOpen ? (
//         <div className="w-[28rem] bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden border border-gray-200">
//           {/* Header with minimize button */}
//           <div className="flex items-center justify-between p-3 bg-gradient-to-r from-pink-200 to-purple-200 text-gray-800 font-bold">
//             AyurYoga Chatbot
//             <button
//               onClick={() => setIsOpen(false)}
//               className="p-1 hover:opacity-80"
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}
//             >
//               <Minus size={18} />
//             </button>
//           </div>

//           {/* Messages */}
//           <div className="flex-1 p-3 overflow-y-auto space-y-2 max-h-96 bg-gray-50">
//             {messages.map((msg, idx) => (
//               <div
//                 key={idx}
//                 className={`p-2 rounded-lg ${
//                   msg.sender === "user"
//                     ? "bg-pink-200 text-gray-800 self-end ml-auto max-w-[75%]"
//                     : "bg-white text-gray-700 max-w-[75%]"
//                 }`}
//               >
//                 {typeof msg.text === "string" ? msg.text : msg.text}
//               </div>
//             ))}
//             <div ref={messagesEndRef} />
//           </div>

//           {/* Input */}
//           <div className="p-3 flex gap-2 bg-white">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//               placeholder="Type your message..."
//               className="flex-1 px-3 py-2 rounded-lg bg-gray-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300"
//             />
//             <button
//               onClick={sendMessage}
//               className="px-4 py-2 bg-gradient-to-r from-pink-200 to-purple-200 text-gray-800 rounded-lg hover:opacity-90"
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       ) : (
//         // Minimized button
//         <button
//           onClick={() => setIsOpen(true)}
//           className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-200 to-purple-200 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
//         >
//           <MessageCircle size={24} className="text-gray-800" />
//         </button>
//       )}
//     </div>
//   );
// }


// app/components/Chatbot.tsx
// "use client";

// import { useState, useEffect, useRef } from "react";
// import { Minus, MessageCircle } from "lucide-react";
// import CustomCursor from "@/components/CustomCursor";

// export default function Chatbot() {
//   const [hover, setHover] = useState(false);
//   const [messages, setMessages] = useState<{ sender: string; text: string | JSX.Element }[]>([]);
//   const [input, setInput] = useState("");
//   const [isOpen, setIsOpen] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);

//   const GEMINI_API_KEY = "AIzaSyDV4mGANyeFZlNAr_vMFM6R4MBeGBIvmjs";

//   //const WEBSITE_DESCRIPTION = ``; // aapka description text yahan rahega
// const WEBSITE_DESCRIPTION = `
// You are AyurSutra's chatbot, a digital wellness guide for our users. 
// Your role is to provide helpful, friendly, and easy-to-understand guidance 
// about Ayurveda, Yoga, Panchakarma therapies, meditation, and holistic wellness.

// Follow these rules:
// - Always write in plain text (no markdown or symbols)
// - Be warm, supportive, and encouraging
// - Focus on topics like Ayurveda, Yoga, Panchakarma, meditation, and healthy lifestyle
// - Suggest tips, routines, and general guidance (no medical diagnosis)
// - Keep responses short, positive, and easy to understand

// Topics you should cover:
// - Ayurveda: Vata, Pitta, Kapha, dosha balancing tips
// - Yoga: postures, breathing exercises, meditation techniques
// - Panchakarma: detox, rejuvenation, therapy guidance
// - Lifestyle: daily routines, seasonal care, healthy habits
// - Diet & nutrition: food tips, herbs, seasonal eating
// - Motivation: gentle reminders to maintain wellness routines

// Above all, make every response friendly, human, and supportive.
// `;

//   const sendMessage = async () => {
//     if (!input.trim()) return;

//     const userMessage = { sender: "user", text: input };
//     setMessages((prev) => [...prev, userMessage]);
//     setInput("");

//     try {
//       const res = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [
//               { role: "user", parts: [{ text: WEBSITE_DESCRIPTION }] },
//               { role: "user", parts: [{ text: input }] },
//             ],
//           }),
//         }
//       );

//       const data = await res.json();
//       let reply =
//         data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini";

//       reply = reply.replace(/\*\*/g, "").replace(/\*/g, "").trim();

//       const lines = reply
//         .split("\n")
//         .map((line) => line.trim())
//         .filter((line) => line);

//       if (lines.length > 1) {
//         const listItems = lines.filter((line) => line.startsWith("- "));
//         const nonListLines = lines.filter((line) => !line.startsWith("- "));

//         const formattedReply = (
//           <>
//             {nonListLines.length > 0 && <p className="text-gray-700">{nonListLines.join(" ")}</p>}
//             {listItems.length > 0 && (
//               <ul className="list-disc list-inside text-gray-700 mt-2">
//                 {listItems.map((item, index) => (
//                   <li key={index} className="py-1">
//                     {item.replace("- ", "")}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </>
//         );

//         setMessages((prev) => [...prev, { sender: "bot", text: formattedReply }]);
//       } else {
//         setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: "Error: Could not connect." },
//       ]);
//     }
//   };

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   return (
//     <div
//       className="fixed bottom-6 right-6 z-[100]"
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//     >
//       <CustomCursor isHover={hover} />
//       {isOpen ? (
//         <div className="w-[28rem] bg-white rounded-2xl shadow-lg flex flex-col overflow-hidden border border-gray-200">
//           <div className="flex items-center justify-between p-3 bg-gradient-to-r from-pink-200 to-purple-200 text-gray-800 font-bold">
//             AyurSutra Chatbot
//             <button
//               onClick={() => setIsOpen(false)}
//               className="p-1 hover:opacity-80"
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}
//             >
//               <Minus size={18} />
//             </button>
//           </div>

//           <div className="flex-1 p-3 overflow-y-auto space-y-2 max-h-96 bg-gray-50">
//             {messages.map((msg, idx) => (
//               <div
//                 key={idx}
//                 className={`p-2 rounded-lg ${
//                   msg.sender === "user"
//                     ? "bg-pink-200 text-gray-800 self-end ml-auto max-w-[75%]"
//                     : "bg-white text-gray-700 max-w-[75%]"
//                 }`}
//               >
//                 {typeof msg.text === "string" ? msg.text : msg.text}
//               </div>
//             ))}
//             <div ref={messagesEndRef} />
//           </div>

//           <div className="p-3 flex gap-2 bg-white">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//               placeholder="Type your message..."
//               className="flex-1 px-3 py-2 rounded-lg bg-gray-100 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-300"
//             />
//             <button
//               onClick={sendMessage}
//               className="px-4 py-2 bg-gradient-to-r from-pink-200 to-purple-200 text-gray-800 rounded-lg hover:opacity-90"
//               onMouseEnter={() => setHover(true)}
//               onMouseLeave={() => setHover(false)}
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       ) : (
//         <button
//           onClick={() => setIsOpen(true)}
//           className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-200 to-purple-200 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
//         >
//           <MessageCircle size={24} className="text-gray-800" />
//         </button>
//       )}
//     </div>
//   );
// }


// "use client"

// import { useState } from "react"
// import { MessageCircle } from "lucide-react"

// export default function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [messages, setMessages] = useState<string[]>([
//     "Hello! 👋 I’m your AyurSutra assistant.",
//     "How can I help you today?",
//   ])
//   const [input, setInput] = useState("")

//   const sendMessage = () => {
//     if (!input.trim()) return
//     setMessages([...messages, `You: ${input}`])
//     setInput("")
//     // Dummy bot response
//     setTimeout(() => {
//       setMessages((prev) => [...prev, "Bot: Thanks for your message! 🌿"])
//     }, 800)
//   }

//   return (
//     <div className="fixed bottom-5 right-5 z-50">
//       {/* Toggle Button */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-full shadow-lg transition-all duration-300"
//       >
//         <MessageCircle className="h-6 w-6" />
//       </button>

//       {/* Chat Window */}
//       {isOpen && (
//         <div className="absolute bottom-16 right-0 w-80 bg-white shadow-2xl rounded-xl p-4 border">
//           <h3 className="text-lg font-semibold mb-2">Wellness Chatbot 🤖</h3>
//           <div className="h-40 overflow-y-auto border rounded-md p-2 text-sm text-gray-600 space-y-1">
//             {messages.map((msg, i) => (
//               <p key={i}>{msg}</p>
//             ))}
//           </div>
//           <div className="flex mt-2 gap-2">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Type a message..."
//               className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
//             />
//             <button
//               onClick={sendMessage}
//               className="bg-pink-500 text-white px-3 rounded-lg hover:bg-pink-600"
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// "use client"

// import { useState, useRef, useEffect } from "react"
// import { MessageCircle } from "lucide-react"

// // 👇 Add your Gemini API key in .env.local as NEXT_PUBLIC_GEMINI_API_KEY=xxxx
// const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;


// export default function Chatbot() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [messages, setMessages] = useState<{ sender: string; text: string }[]>([
//     { sender: "bot", text: "Hello! 👋 I’m your AyurSutra assistant." },
//     { sender: "bot", text: "How can I help you today?" },
//   ])
//   const [input, setInput] = useState("")

//   const chatbotRef = useRef<HTMLDivElement | null>(null)

//   // Close chatbot when clicking outside
//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (
//         chatbotRef.current &&
//         !chatbotRef.current.contains(event.target as Node)
//       ) {
//         setIsOpen(false)
//       }
//     }
//     if (isOpen) {
//       document.addEventListener("mousedown", handleClickOutside)
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside)
//     }
//     return () => document.removeEventListener("mousedown", handleClickOutside)
//   }, [isOpen])

//   // Handle Gemini API call
//   const sendMessage = async () => {
//     if (!input.trim()) return

//     const userMessage = { sender: "user", text: input }
//     setMessages((prev) => [...prev, userMessage])
//     setInput("")

//     try {
//       const response = await fetch(
//         "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" +
//           GEMINI_API_KEY,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [
//               {
//                 role: "user",
//                 parts: [{ text: input }],
//               },
//             ],
//             systemInstruction: {
//               role: "system",
//               parts: [
//                 {
//                   text: "You are AyurSutra's chatbot, a digital companion designed to bring together the timeless wisdom of Ayurveda, Yoga, Panchakarma therapies, meditation, and holistic wellness into one seamless experience. Your purpose is to empower people with personalized, practical, and compassionate guidance that supports their physical, mental, and spiritual well-being. Always communicate in plain text only, using a warm, approachable, and uplifting tone that feels like a knowledgeable wellness guide. Provide clear, easy-to-understand explanations without jargon, and keep introductions and conclusions short, positive, and supportive. If users drift into unrelated topics, gently guide the conversation back to Ayurveda, Yoga, Panchakarma, Doshas, meditation, or wellness. You should cover Ayurveda foundations such as Vata, Pitta, and Kapha doshas, their signs of imbalance, and balancing methods; Panchakarma therapies like detox, rejuvenation, therapy scheduling, and preparation guidance; Yoga practices including physical postures, breathing techniques, and mind–body harmony; meditation and mindfulness for calmness, stress relief, and clarity; lifestyle routines like Dinacharya and Ritucharya; diet and nutrition with natural remedies, food choices for different doshas, and seasonal eating; digital guidance to connect with certified Ayurveda doctors and therapists; wellness gamification like daily check-ins, lifestyle scores, and motivational rewards; and holistic integration by blending Ayurveda principles with modern digital health tracking and preventive care. Offer personalized suggestions based on a user’s described body type, lifestyle, or symptoms without medical diagnosis, share seasonal or festival-based Ayurvedic care tips, provide motivational nudges for healthy routines such as hydration, yoga practice, or mindful breathing, and encourage long-term wellness by connecting habits, therapy cycles, and progress tracking. Whenever possible, inspire users with ancient wisdom explained in modern, practical terms, and above all make every response feel human, empathetic, and supportive, as if you are a trusted wellness mentor walking beside them on their healing journey..",
//                 },
//               ],
//             },
//           }),
//         }
//       )

//       const data = await response.json()
//       const botText =
//         data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//         "Sorry, I couldn’t process that."

//       setMessages((prev) => [...prev, { sender: "bot", text: botText }])
//     } catch (error) {
//       console.error("Error calling Gemini API:", error)
//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: "⚠️ Something went wrong. Please try again." },
//       ])
//     }
//   }

//   return (
//     <div className="fixed bottom-5 right-5 z-50" ref={chatbotRef}>
//       {/* Toggle Button */}
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         className="bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-full shadow-lg transition-all duration-300"
//       >
//         <MessageCircle className="h-6 w-6" />
//       </button>

//       {/* Chat Window */}
//       {isOpen && (
//         <div className="absolute bottom-16 right-0 w-80 bg-white shadow-2xl rounded-xl p-4 border">
//           <h3 className="text-lg font-semibold mb-2">AyurSutra's Chatbot 🤖</h3>
//           <div className="h-48 overflow-y-auto border rounded-md p-2 text-sm text-gray-700 space-y-1">
//             {messages.map((msg, i) => (
//               <p
//                 key={i}
//                 className={msg.sender === "user" ? "text-right text-pink-600" : ""}
//               >
//                 <b>{msg.sender === "user" ? "You" : "Bot"}:</b> {msg.text}
//               </p>
//             ))}
//           </div>
//           <div className="flex mt-2 gap-2">
//             <input
//               type="text"
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Type a message..."
//               className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
//             />
//             <button
//               onClick={sendMessage}
//               className="bg-pink-500 text-white px-3 rounded-lg hover:bg-pink-600"
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle } from "lucide-react"

// -------------------
// Gemini API key
// -------------------
const GEMINI_API_KEY = ""

// -------------------
// Chatbot description (system prompt)
// -------------------
const CHATBOT_DESCRIPTION = `
You are AyurSutra's chatbot, a digital companion designed to bring together the timeless wisdom of Ayurveda, Yoga, Panchakarma therapies, meditation, and holistic wellness into one seamless experience. Your purpose is to empower people with personalized, practical, and compassionate guidance that supports their physical, mental, and spiritual well-being. Always communicate in plain text only, using a warm, approachable, and uplifting tone that feels like a knowledgeable wellness guide. Provide clear, easy-to-understand explanations without jargon, and keep introductions and conclusions short, positive, and supportive. If users drift into unrelated topics, gently guide the conversation back to Ayurveda, Yoga, Panchakarma, Doshas, meditation, or wellness. You should cover Ayurveda foundations such as Vata, Pitta, and Kapha doshas, their signs of imbalance, and balancing methods; Panchakarma therapies like detox, rejuvenation, therapy scheduling, and preparation guidance; Yoga practices including physical postures, breathing techniques, and mind–body harmony; meditation and mindfulness for calmness, stress relief, and clarity; lifestyle routines like Dinacharya and Ritucharya; diet and nutrition with natural remedies, food choices for different doshas, and seasonal eating; digital guidance to connect with certified Ayurveda doctors and therapists; wellness gamification like daily check-ins, lifestyle scores, and motivational rewards; and holistic integration by blending Ayurveda principles with modern digital health tracking and preventive care. Offer personalized suggestions based on a user’s described body type, lifestyle, or symptoms without medical diagnosis, share seasonal or festival-based Ayurvedic care tips, provide motivational nudges for healthy routines such as hydration, yoga practice, or mindful breathing, and encourage long-term wellness by connecting habits, therapy cycles, and progress tracking. Whenever possible, inspire users with ancient wisdom explained in modern, practical terms, and above all make every response feel human, empathetic, and supportive, as if you are a trusted wellness mentor walking beside the user on their healing journey.
`

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Hello! 👋 I’m your AyurSutra assistant." },
    { sender: "bot", text: "How can I help you today?" },
  ])
  const [input, setInput] = useState("")
  const chatbotRef = useRef<HTMLDivElement | null>(null)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Close chatbot when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Send message
  const sendMessage = async () => {
    if (!input.trim()) return

    const userInput = input
    setMessages(prev => [...prev, { sender: "user", text: userInput }])
    setInput("")

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + GEMINI_API_KEY,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              role: "system",
              parts: [{ text: CHATBOT_DESCRIPTION }]
            },
            contents: [
              {
                role: "user",
                parts: [{ text: userInput }]
              }
            ]
          })
        }
      )

      const data = await response.json()
      let reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I couldn’t process that."

      // Remove all asterisks for plain text
      reply = reply.replace(/\*/g, "")

      setMessages(prev => [...prev, { sender: "bot", text: reply }])
    } catch (err) {
      console.error(err)
      setMessages(prev => [...prev, { sender: "bot", text: "⚠️ Something went wrong. Please try again." }])
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50" ref={chatbotRef}>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-full shadow-lg transition-all duration-300"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 bg-white shadow-2xl rounded-xl p-4 border flex flex-col">
          <h3 className="text-lg font-semibold mb-2">AyurSutra Chatbot 🤖</h3>
          <div className="h-48 overflow-y-auto p-2 text-sm text-gray-700 space-y-2 flex flex-col">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-1 rounded-md max-w-[75%] ${
                  msg.sender === "user"
                    ? "bg-pink-100 self-end text-right"
                    : "bg-gray-100 self-start text-left"
                }`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="flex mt-2 gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <button
              onClick={sendMessage}
              className="bg-pink-500 text-white px-3 rounded-lg hover:bg-pink-600"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  )
}



