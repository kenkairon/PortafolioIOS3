"use client";

import { useState } from "react";
import { ArrowUpRight, Gamepad2, Play } from "lucide-react";
import { juegoConfig } from "@/lib/data";

export default function GameLauncher() {
    const [embedded, setEmbedded] = useState(false);

    return (
        <div className="flex flex-col gap-3">
            <p className="text-[13.5px] text-ios-text dark:text-white/90 leading-relaxed">
                {juegoConfig.nombre} es un juego que desarrollé: sobrevive al enjambre, recoge cristales, sube de nivel y
                construye tu combo. Funciona con teclado o arrastrando el dedo en el celular.
            </p>

            <a
                href={juegoConfig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-ios-blue text-white px-5 py-4 active:scale-95 transition-transform shadow-icon"
            >
                <span className="flex items-center gap-2 text-[15px] font-semibold">
                    <Gamepad2 size={18} /> Jugar {juegoConfig.nombre}
                </span>
                <ArrowUpRight size={20} />
            </a>

            {!embedded ? (
                <button
                    onClick={() => setEmbedded(true)}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-black/[0.04] dark:bg-white/10 text-ios-text dark:text-white py-3 text-[13px] font-medium"
                >
                    <Play size={14} /> Probar aquí mismo
                </button>
            ) : (
                <iframe
                    src={juegoConfig.url}
                    title={juegoConfig.nombre}
                    loading="lazy"
                    allow="fullscreen"
                    sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                    className="w-full h-[55vh] rounded-2xl border border-black/10 dark:border-white/10"
                />
            )}
        </div>
    );
}