
import { useRef, useState, useEffect } from "react";

const steps = [
  ["Assign a task", "Choose an assignee, deadline and priority. Add an SOP if the work needs a checklist.", "taskimg3"],
  ["Verify the work", "Review the submitted image. Approve the work or return it with a reason.", "verifyimg2"],
  ["Review progress", "Open Reports to see completed tasks and work awaiting review.", "reportsimg"],
];

export default function WatchDemoPopup({ children }) {
  const dialog = useRef(null);
  const videoRef = useRef(null);
  const [open, setOpen] = useState(false);

  const closePopup = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setOpen(false);
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closePopup();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const tour = (
    <section className="mx-auto max-w-3xl p-5 text-left text-gray-900">
      <h2 className="text-2xl font-bold">How IndoTask works</h2>
      {steps.map(([title, detail, image], index) => (
        <figure key={image} className="mt-6">
          <figcaption>
            <h3 className="text-lg font-semibold">{index + 1}. {title}</h3>
            <p className="my-2">{detail}</p>
          </figcaption>
          <img className="w-full rounded-lg" src={`/images/${image}.png`} alt={title + " in IndoTask"} loading="lazy" />
        </figure>
      ))}
    </section>
  );

  if (!children) return tour;

  return (
    <>
      {/* TRIGGER */}
      <span onClick={() => setOpen(true)}>
        {children}
      </span>

      {/* POPUP */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
          onClick={closePopup}
        >
          <div
            ref={dialog}
            className="relative w-full max-w-4xl bg-black rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closePopup}
              className="absolute top-3 right-4 z-20 text-white text-2xl"
              aria-label="Close video"
            >
              ✕
            </button>

            <video
              ref={videoRef}
              className="w-full aspect-video"
              src="/videos/IndoTask-Intro-WhatsApp.mp4"
              title="IndoTask Demo"
              controls
              autoPlay
              // muted
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}
