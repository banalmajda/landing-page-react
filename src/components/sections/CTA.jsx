import Button from "../ui/Button";
import Next from "../icons/Next";

export default function CTA() {
  return (
    <main className="bg-gray-100">
      <section className="container mx-auto px-10 ">
        <div className="text-center w-3/4 mx-auto px-20 py-4">
          <h2 className="text-6xl font-bold leading-tight mb-6">
            Pellentesque suscipit fringilla libero eu.
          </h2>
          <Button
            variant="secondary"
            className="flex items-center gap-3 mx-auto"
          >
            Get a demo
            <Next />
          </Button>
        </div>
      </section>
    </main>
  );
}
