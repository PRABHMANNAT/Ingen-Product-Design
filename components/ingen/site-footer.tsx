
"use client"

import Link from "next/link"
import { ShieldCheck, Lock, Terminal } from "lucide-react"

export function SiteFooter() {
    return (
        <footer className="bg-black border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Terminal className="h-6 w-6 text-white" />
                            <span className="font-bold text-xl tracking-tighter">iNGEN</span>
                        </div>
                        <p className="text-gray-500 max-w-sm mb-6">
                            The operating system for founders who ship. Built for the 1%.
                        </p>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-mono">
                                <ShieldCheck className="h-3 w-3" /> SOC 2 Compatible
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 text-xs font-mono">
                                <Lock className="h-3 w-3" /> 256-bit Encrypted
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Product Architecture</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Security</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Status System</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">DPA</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Sub-processors</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-xs text-gray-600 font-mono">
                        © 2025 iNGEN Labs Inc.
                    </div>
                    <div className="flex items-center gap-6">
                        <a href="mailto:founder@ingenlabs.com" className="text-xs text-gray-500 hover:text-white transition-colors">founder@ingenlabs.com</a>
                        <span className="text-xs text-gray-600">|</span>
                        <a href="#" className="text-xs text-emerald-500 hover:text-emerald-400 transition-colors font-mono">iNGEN HQ Key System: Online</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
