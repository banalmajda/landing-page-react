import Button from "../ui/Button";
export default function Hero() {
  return (
    <main className="bg-gray-100">
      <section className="container bg-gray-100 flex justify-between items-center   mx-auto p-10">
        <div>
          <h1 className="text-7xl font-bold mb-6">
            Lessons and insights <br />
            <span className="text-green-500">from 8 years</span>
          </h1>
          <p>
            Where to grow your business as a photographer, aficionado or social
            media?
          </p>
          <Button variant="secondary" className="mt-6">
            Register
          </Button>
        </div>
        <div>
          <img className="w-[85%] h-auto" src="hero.png" alt="" />
        </div>
      </section>
    </main>
  );
}
