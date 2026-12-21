import { useRef } from "react";

const steps = [
  ["Assign a task", "Choose an assignee, deadline and priority. Add an SOP if the work needs a checklist.", "taskimg3"],
  ["Verify the work", "Review the submitted image. Approve the work or return it with a reason.", "verifyimg2"],
  ["Review progress", "Open Reports to see completed tasks and work awaiting review.", "reportsimg"],
];

export default function WatchDemoPopup({ children }) {
  const dialog = useRef(null);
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
      <span onClick={() => { dialog.current.showModal(); dialog.current.scrollTop = 0; }}>{children}</span>
      <dialog ref={dialog} aria-label="IndoTask product tour" className="m-auto max-h-[85dvh] w-[94vw] max-w-3xl rounded-xl backdrop:bg-black/60">
        <form method="dialog" className="sticky top-0 bg-white p-2 text-right">
          <button className="rounded-lg px-4 py-2 text-blue-700">Close tour</button>
        </form>
        {tour}
      </dialog>
    </>
  );
}
