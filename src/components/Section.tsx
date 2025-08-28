import { ReactNode } from "react";

export default function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="my-10 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 border-b-2 border-gray-300 pb-2 text-gray-800">
        {title}
      </h2>
      {children}
    </section>
  );
}
