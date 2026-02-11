
"use client"

import { FadeIn } from "@/components/ingen/fade-in"

export function FounderLetter() {
    return (
        <section className="py-24 bg-black">
            <div className="container mx-auto px-6 max-w-3xl">
                <FadeIn>
                    <div className="space-y-6 text-lg text-gray-300 leading-relaxed font-serif">
                        <h2 className="text-3xl font-sans font-bold text-white mb-8">Why I Built iNGEN.</h2>

                        <p>
                            I got tired of watching brilliant founders drown in admin. We promised ourselves we'd change the world,
                            but we ended up just managing Jira tickets and Slack notifications. The tools that were supposed to help us
                            actually became the job.
                        </p>

                        <p>
                            iNGEN is my answer to that chaos. It is not just software; it is a philosophy of pure execution.
                            It strips away the noise and leaves only the signal. It forces you to operate at a higher standard.
                        </p>

                        <p className="font-bold text-white pt-4">
                            If you are building something real, apply. If not, iNGEN isn’t for you.
                        </p>

                        <div className="pt-8">
                            <div className="font-mono text-sm text-gray-500 uppercase tracking-widest">Adhiraj Dogra</div>
                            <div className="mt-2 h-12 w-32 border-b border-gray-700 opacity-50 skew-x-12" />
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
