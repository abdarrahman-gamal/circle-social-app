
import { Button, Card, CardBody } from "@heroui/react";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main
      dir="rtl"
      className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 text-slate-900 dark:bg-slate-950 dark:text-white"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(57,113,255,0.12),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(57,113,255,0.09),transparent_30%)]"
      />

      <Card
        shadow="lg"
        radius="lg"
        className="relative w-full max-w-5xl overflow-hidden border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
      >
        <CardBody className="p-0">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Illustration */}
            <section className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-blue-50/70 p-8 dark:bg-blue-950/20 md:min-h-[480px]">

              <div
                aria-hidden="true"
                className="absolute h-64 w-64 rounded-full border border-blue-200/70 dark:border-blue-900"
              />

              <div
                aria-hidden="true"
                className="absolute h-80 w-80 rounded-full border border-dashed border-blue-200 dark:border-blue-900/70"
              />

              <div className="relative flex flex-col items-center">
                <span className="text-[clamp(7rem,18vw,12rem)] font-black leading-none tracking-[-0.08em] text-primary">
                  404
                </span>

                <div className="absolute -bottom-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white text-primary shadow-lg dark:border-blue-900 dark:bg-slate-900">
                  <SearchX size={32} strokeWidth={1.7} />
                </div>
              </div>

              <div className="absolute right-5 top-8 rounded-xl border border-blue-100 bg-white/90 px-4 py-2 text-xs font-semibold text-primary shadow-sm backdrop-blur dark:border-blue-900 dark:bg-slate-900/90">
                PAGE NOT FOUND
              </div>

              <div className="absolute bottom-8 left-5 rounded-xl border border-slate-200 bg-white/90 px-4 py-2 text-xs text-slate-500 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-400">
                Lost in the circle?
              </div>
            </section>

            {/* Content */}
            <section className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16">

              {/* Brand */}
              <div className="mb-8 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                  <Home size={19} />
                </div>

                <span className="text-lg font-bold tracking-tight">
                  Circle<span className="text-primary">.</span>
                </span>

                <span className="mr-1 text-xs text-slate-400">
                  SOCIAL APP
                </span>
              </div>

              {/* Error badge */}
              <span className="mb-4 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-primary dark:bg-blue-950/60 dark:text-blue-400">
                خطأ 404
              </span>

              <h1 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                يبدو أنك وصلت إلى
                <span className="mt-2 block text-primary">
                  مكان غير موجود!
                </span>
              </h1>

              <p className="mb-9 max-w-md text-sm leading-8 text-slate-500 dark:text-slate-400 sm:text-base">
                عذرًا، الصفحة التي تبحث عنها غير متاحة.
                ربما تم نقل الرابط أو حذفه أو أنك أدخلت
                عنوانًا غير صحيح.
              </p>

              {/* HeroUI Button */}
              <Button
                color="primary"
                size="lg"
                radius="lg"
                onPress={() => navigate("/")}
                startContent={<Home size={18} />}
                endContent={<ArrowLeft size={17} />}
                className="font-semibold shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
              >
                العودة إلى المنشورات
              </Button>

              <p className="mt-8 text-xs text-slate-400 dark:text-slate-500">
                © {new Date().getFullYear()} Circle Social App
              </p>
            </section>
          </div>
        </CardBody>
      </Card>
    </main>
  );
}
