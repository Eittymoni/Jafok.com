"use client";

import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import { MdOutlineFlightTakeoff } from "react-icons/md";

type Airport = {
    code: string;
    city: string;
    airport: string;
};

interface FlightInputProps {
    airports?: Airport[];
}

const SAMPLE_AIRPORTS: Airport[] = [
    { code: "DAC", city: "Dhaka", airport: "Hazrat Shahjalal International Airport" },
    { code: "CGP", city: "Chattogram", airport: "Shah Amanat International Airport" },
    { code: "ZYL", city: "Sylhet", airport: "Osmani International Airport" },
    { code: "BZL", city: "Barishal", airport: "Barishal Airport" },
    { code: "JSR", city: "Jashore", airport: "Jashore Airport" },
    { code: "CXB", city: "Cox’s Bazar", airport: "Cox’s Bazar Airport" },
];

const FlightInputTakeoff: React.FC<FlightInputProps> = ({ airports = SAMPLE_AIRPORTS }) => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState<Airport>(airports[0]);

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-focus input when opening
    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 30);
        }
    }, [open]);

    // Click outside to close
    useEffect(() => {
        function handleDocClick(e: MouseEvent) {
            if (open && containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
                setQuery("");
            }
        }
        document.addEventListener("mousedown", handleDocClick);
        return () => document.removeEventListener("mousedown", handleDocClick);
    }, [open]);

    const filtered = airports.filter((a) => {
        if (!query) return true;
        const q = query.toLowerCase();
        return (
            a.code.toLowerCase().includes(q) ||
            a.city.toLowerCase().includes(q) ||
            a.airport.toLowerCase().includes(q)
        );
    });

    const highlight = (text: string): React.ReactNode => {
        if (!query) return text;
        const idx = text.toLowerCase().indexOf(query.toLowerCase());
        if (idx === -1) return text;
        return (
            <>
                {text.slice(0, idx)}
                <span className="font-semibold underline decoration-sky-300">
                    {text.slice(idx, idx + query.length)}
                </span>
                {text.slice(idx + query.length)}
            </>
        );
    };

    const handleSelect = (item: Airport) => {
        setSelected(item);
        setOpen(false);
        setQuery("");
    };

    return (
        <div ref={containerRef} className="relative w-full max-w-[16rem]">
            {/* Floating Label (always visible) */}
            <span className="absolute -top-2 left-6 px-1 text-[10px] font-semibold uppercase text-primary bg-white z-30">
                Departure City
            </span>

            {/* Compact view */}
            {!open && (
                <div
                    onClick={() => setOpen(true)}
                    className="relative flex items-center gap-3 bg-white border border-gray-300 rounded-xl px-2 py-3 cursor-pointer"
                >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-50">
                        <MdOutlineFlightTakeoff className="text-primary text-xl" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3">
                            <div className="text-xl font-semibold tracking-tight border-r pr-3 border-dashed border-r-gray-300">
                                {selected.code}
                            </div>

                            <div className="min-w-0">
                                <div className="text-sm font-semibold text-gray-900 truncate">{selected.city}</div>
                                <div className="text-xs text-gray-500 truncate max-w-[200px]">{selected.airport}</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center">
                        <IoIosArrowDropdown className="text-gray-400 text-2xl" />
                    </div>
                </div>
            )}

            {/* Expanded search panel */}
            {open && (
                <div className="absolute left-0 right-0 z-20 bg-white border border-gray-300 rounded-xl shadow-xl">
                    <div className="relative">
                        <input
                            ref={inputRef}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={"Search"}
                            className="w-full border border-gray-200 rounded-xl px-2 py-[22px] text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                            aria-label="Search city or airport"
                        />
                    </div>

                    {/* results */}
                    <div className="mt-3 max-h-60 overflow-auto flight-input-scrollbar">
                        {filtered.length === 0 ? (
                            <div className="py-4 text-center text-sm text-gray-500">
                                No matching cities / airports
                            </div>
                        ) : (
                            filtered.map((it, idx) => (
                                <button
                                    key={it.code + idx}
                                    onClick={() => handleSelect(it)}
                                    className="w-full cursor-pointer text-left flex items-center gap-3 py-3 px-2 hover:bg-sky-50"
                                >
                                    <div className="w-14 flex-shrink-0">
                                        <div className="text-lg font-semibold border-r border-gray-300 border-dashed">
                                            {it.code}
                                        </div>
                                    </div>

                                    <div className="min-w-0">
                                        <div className="text-sm font-medium">{highlight(it.city)}</div>
                                        <div className="text-xs text-gray-500 truncate">
                                            {highlight(it.airport)}
                                        </div>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FlightInputTakeoff;
