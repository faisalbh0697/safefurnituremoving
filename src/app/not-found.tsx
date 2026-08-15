import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy">404</h1>
      <p className="mt-3 text-zinc-600">الصفحة غير موجودة</p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-md bg-brand px-5 py-2.5 text-sm font-bold text-white"
      >
        الرئيسية
      </Link>
    </section>
  );
}
