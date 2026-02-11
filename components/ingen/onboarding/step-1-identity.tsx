"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface Step1IdentityProps {
    onComplete: (value: string) => void
}

export function Step1Identity({ onComplete }: Step1IdentityProps) {
    const [typedText, setTypedText] = useState("")
    const [inputValue, setInputValue] = useState("")
    const [showInput, setShowInput] = useState(false)

    const question = "What world are we building?"
    const subtext = "(Describe your company in one messy sentence)"

    useEffect(() => {
        let i = 0
        const interval = setInterval(() => {
            setTypedText(question.substring(0, i + 1))
            i++
            if (i === question.length) {
                clearInterval(interval)
                setTimeout(() => setShowInput(true), 500)
            }
        }, 50)
        return () => clearInterval(interval)
    }, [])

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && inputValue.trim().length > 0) {
            onComplete(inputValue)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-3xl mx-auto font-mono">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 h-16 text-center">
                {typedText}
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-3 h-10 align-middle ml-2 bg-accent-blue"
                />
            </h1>

            {showInput && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full flex flex-col items-center"
                >
                    <p className="text-muted-foreground text-lg mb-8">{subtext}</p>

                    <input
                        autoFocus
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="e.g., an ai marketing tool for ecom brands..."
                        className="w-full bg-transparent border-b-2 border-white/20 text-2xl md:text-3xl py-4 text-center focus:outline-none focus:border-accent-blue transition-colors text-white placeholder:text-white/20"
                    />

                    <motion.div
                        className="mt-8 text-sm text-muted-foreground"
                        animate={{ opacity: inputValue.length > 0 ? 1 : 0 }}
                    >
                        Press <span className="text-white font-bold">ENTER</span> to initialize
                    </motion.div>
                </motion.div>
            )}
        </div>
    )
}
