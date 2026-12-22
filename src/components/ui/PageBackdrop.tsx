import { GrainOverlay } from "@/components/ui/GrainOverlay";

/** Quiet static atmosphere for inner pages (no WebGL here). */
export function PageBackdrop() {
  return (
    <>
      <GrainOverlay />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(84,119,146,0.28),transparent_62%)]" />
        <div className="absolute -left-40 top-1/2 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(249,232,162,0.07),transparent_62%)]" />
      </div>
    </>
  );
}
