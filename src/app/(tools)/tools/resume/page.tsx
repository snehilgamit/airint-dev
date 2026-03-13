"use client";
import React, { useCallback, useRef, useState } from "react";
import { Header } from "@/components/Header/Header";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";


/**
 * Resume Upload Page
 * - Design system pulls from your theme.css (Tailwind with CSS variables)
 * - Drag & drop + click-to-upload
 * - Restricts to PDF & DOCX and 2MB limit
 * - Clean, centered hero like the provided reference
 *
 * Ensure `theme.css` (with your @theme tokens) is imported globally in your app.
 */
export default function ResumeUploadPage() {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string>("");
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [showOverlay, setShowOverlay] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const router = useRouter();


    const openPicker = () => inputRef.current?.click();

    const onFiles = useCallback((files: FileList | null) => {
        setError("");
        if (!files || files.length === 0) return;
        const f = files[0];

        // Validate
        const allowed = [
            "application/pdf",
            // Common docx mime types (browsers can vary)
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "application/msword",
        ];

        const isTypeOk = allowed.includes(f.type) || /\.docx?$/i.test(f.name);
        if (!isTypeOk) {
            setError("Only PDF & DOCX files are supported.");
            return;
        }

        const maxBytes = 2 * 1024 * 1024; // 2MB
        if (f.size > maxBytes) {
            setError("Max file size is 2MB.");
            return;
        }

        setFile(f);
    }, []);


    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        onFiles(e.dataTransfer.files ?? null);
    };

    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDragging) setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleSubmit = async () => {
        if (!file) return setError("Please select a resume to upload.");
        setIsUploading(true);
        setError("");
        setShowOverlay(true); // show transition

        // Fake API: “analyzing…”
        setTimeout(() => {
            // You can pass a temp id via query for later real fetch
            router.push(`/tools/analyse?tmp=${encodeURIComponent(file.name)}`);

        }, 1200);
    };

    return (
        <main className="min-h-screen w-full bg-background text-on-surface font-inter">
            <Header />

            {/* Ambient gradient background */}
            <div
                aria-hidden
                className="pointer-events-none fixed inset-0 -z-10"
                style={{
                    background:
                        "radial-gradient(90% 60% at 70% 20%, var(--color-tertiary-fixed, #ffdbd2) 0%, transparent 55%), radial-gradient(80% 60% at 20% 30%, var(--color-secondary-fixed, #e2e5ca) 0%, transparent 55%)",
                }}
            />

            <section className="mx-auto max-w-5xl px-6 pt-6 pb-24 md:px-12">
                <div className="mx-auto grid max-w-3xl place-items-center text-center">
                    <span className="mb-4 text-sm font-semibold tracking-wide text-secondary">
                        RESUME CHECKER
                    </span>
                    <h1 className="font-poopins text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-on-surface text-center">
                        Is your resume good enough?
                    </h1>
                    <p className="mt-6 max-w-2xl text-balance text-lg leading-7 text-on-surface/80">
                        An AI-powered career assistant that reviews your resume like a real HR.
                        It spots gaps, highlights strengths, and gives you clear, actionable feedback
                        so you land more interviews faster.
                    </p>
                </div>

                {/* Dropzone Card */}
                <div className="mx-auto mt-12 max-w-3xl">
                    <div
                        onDrop={onDrop}
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        className={[
                            "rounded-2xl border border-dashed p-8 md:p-10",
                            "bg-surface shadow-sm",
                            isDragging ? "border-tertiary bg-surface/60" : "border-outline/40",
                        ].join(" ")}
                    >
                        {/* INNER: keep everything related to the card INSIDE this flex column */}
                        <div className="flex flex-col items-center gap-5">
                            <div className="text-center">
                                <p className="text-base text-on-surface/80">
                                    Drop your resume here or choose a file.
                                </p>
                                <p className="mt-1 text-sm text-on-surface/60">
                                    PDF & DOCX only. Max 2MB file size.
                                </p>
                            </div>

                            {/* Hidden Input */}
                            <input
                                ref={inputRef}
                                type="file"
                                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                className="hidden"
                                onChange={(e) => onFiles(e.target.files)}
                            />

                            {/* Primary Action */}
                            <button
                                type="button"
                                onClick={openPicker}
                                className="inline-flex items-center justify-center rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-on-secondary shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-4 focus:ring-secondary/30"
                                aria-label="Upload your resume"
                            >
                                Upload Your Resume
                            </button>

                            {/* Selected file preview */}
                            {file && (
                                <div className="mt-2 flex items-center gap-3 rounded-lg bg-surface-variant/30 px-3 py-2 text-sm">
                                    <span className="truncate text-on-surface/90" title={file.name}>
                                        {file.name}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setFile(null)}
                                        className="ml-auto rounded-md px-2 py-1 text-xs text-error hover:underline"
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}

                            {/* Error */}
                            {error && (
                                <div
                                    role="alert"
                                    className="mt-2 rounded-md bg-error/20 px-3 py-2 text-sm font-medium text-error"
                                >
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <div className="mt-4">
                                <button
                                    type="button"
                                    disabled={!file || isUploading}
                                    onClick={handleSubmit}
                                    className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-on-primary shadow-sm transition enabled:hover:opacity-90 disabled:opacity-50"
                                >
                                    {isUploading ? "Uploading…" : "Continue"}
                                </button>
                            </div>

                            {/* Privacy */}
                            <div className="mt-3 flex items-center gap-2 text-xs text-on-surface/60">
                                <Lock className="h-4 w-4 text-on-surface/60" aria-hidden />
                                <span>Privacy guaranteed</span>
                            </div>
                        </div>
                        {/* END inner flex column */}
                    </div>
                    {/* END dropzone wrapper */}
                </div>
                {/* END max-w container */}
            </section>

            {/* Smooth overlay lives OUTSIDE the section */}
            {showOverlay && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 backdrop-blur-sm animate-fade-in">
                    <div className="rounded-2xl bg-surface px-6 py-5 shadow-lg border border-outline/30">
                        <div className="flex items-center gap-3">
                            <span className="h-3 w-3 animate-pulse rounded-full bg-primary"></span>
                            <span className="text-sm text-on-surface/80">Analyzing your resume…</span>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}