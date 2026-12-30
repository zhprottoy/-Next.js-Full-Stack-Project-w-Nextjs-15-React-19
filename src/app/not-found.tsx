import Image from "next/image";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="px-2 w-full">
      <h2 className="text-2xl">Page Not Found</h2>
      <Image
        className="m-0 rounded-xl"
        src="/images/image.png"
        width={2500}
        height={2000}
        sizes="2500px"
        alt="Page Not Found"
      />
    </div>
  );
}