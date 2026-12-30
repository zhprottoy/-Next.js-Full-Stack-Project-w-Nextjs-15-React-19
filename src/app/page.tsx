
import Link from "next/link";

export default function Home() {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/home-img.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <main className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold">
            Prottoy&apos;s Computer
            <br />
            Repair Shop
          </h1>

          <address className="mt-6 not-italic">
            555 Gateway Lane
            <br />
            Kansas City, KS 55555
          </address>

          <Link
            href="tel:5555555555"
            className="mt-4 inline-block hover:underline"
          >
            555-555-5555
          </Link>
        </div>
      </main>
    </div>
  );
}
