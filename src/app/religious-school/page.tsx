import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Religious School",
  description:
    "TBS Religious School in Rockland County. K-12 Jewish education with Hebrew, Torah, music, and B'nai Mitzvah preparation at RJCC Rockland. Led by Education Director Shanna Straut.",
  openGraph: {
    title: "Religious School | Temple Beth Sholom",
    description:
      "K-12 Jewish education at RJCC Rockland, West Nyack, NY. Led by Education Director Shanna Straut.",
  },
};

const PROGRAM_HIGHLIGHTS = [
  {
    text: "Hebrew language and prayer",
    detail: "Building skills at every level",
  },
  {
    text: "Torah and Jewish history",
    detail: "Stories and lessons that stick",
  },
  {
    text: "Jewish values and ethics",
    detail: "Tikkun olam, kindness, and community",
  },
  {
    text: "B'nai Mitzvah preparation",
    detail: "Guidance, confidence, and celebration",
  },
  {
    text: "Music and creative arts",
    detail: "Singing, art projects, and holiday crafts",
  },
];

export default function ReligiousSchoolPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center overflow-hidden">
        <Image
          src="/images/holidays/holidays-7249.jpg"
          alt="Young people on the bimah during a service at Temple Beth Sholom"
          fill
          className="object-cover object-[center_45%] sm:object-[center_40%] md:object-[center_35%]"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
          <div className="max-w-2xl">
            <p className="text-tbs-gold-300 text-sm font-medium tracking-[0.2em] uppercase mb-6">
              Education
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-[family-name:var(--font-heading)] leading-[1.05] text-white mb-6">
              Religious<br />School
            </h1>
            <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed mb-10 max-w-lg">
              Where kids learn Hebrew, sing in the choir, do community service projects, and make friends they&apos;ll keep for life. Led by Education Director Shanna Straut.
            </p>
            <a
              href="mailto:sstraut@tbsrockland.org?subject=Religious School Enrollment Inquiry"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full bg-white text-tbs-blue-800 hover:bg-tbs-gold-100 transition-all duration-300 shadow-lg"
            >
              Inquire About Enrollment
            </a>
          </div>
        </div>
      </section>

      {/* About the School */}
      <section className="py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-tbs-gold-500 text-sm font-medium tracking-[0.15em] uppercase mb-4">
                Our School
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-8">
                A Spirited, Creative K–12 Program
              </h2>

              <div className="bg-warm-50 rounded-2xl p-6 sm:p-8 mb-8 border border-warm-200">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-tbs-gold-100 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-tbs-gold-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">
                        RJCC Rockland
                      </p>
                      <p className="text-gray-500">{CONTACT.fullAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-tbs-gold-100 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-tbs-gold-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">
                        Kindergarten through Confirmation
                      </p>
                      <p className="text-gray-500">
                        Contact us for current schedule and details
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">
                This isn&apos;t the religious school you remember from growing up. Shanna Straut, our Education Director, has built a K-12 program that&apos;s hands-on, creative, and actually fun. Kids learn Hebrew, dive into Torah stories, sing with Cantor Anna, and do real tikkun olam projects. Every child is known by name. Every teacher cares.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-6">
                What Your Child Will Learn
              </h3>
              <div className="space-y-3">
                {PROGRAM_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 p-4 rounded-xl bg-warm-50 border border-warm-100"
                  >
                    <div className="w-6 h-6 rounded-full bg-tbs-mint-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-tbs-blue-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">{item.text}</p>
                      <p className="text-gray-500 text-sm">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 aspect-[4/3] rounded-2xl overflow-hidden relative">
                <Image
                  src="/images/events/a7da2f79-8a05-4a39-8afe-6064a189e844.JPG"
                  alt="Three smiling girls showing off their 'I love Temple Beth Sholom' hand stamps"
                  fill
                  className="object-cover object-[center_45%] sm:object-[center_35%] md:object-[center_30%]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Families Choose TBS */}
      <section className="py-16 md:py-28 bg-warm-50">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-tbs-gold-500 text-sm font-medium tracking-[0.15em] uppercase mb-4">
              More Than a Classroom
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-4">
              Why Families Choose TBS
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Ask any parent and they&apos;ll tell you the same thing: their kids don&apos;t want to miss Sunday school. Here&apos;s why.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {[
              {
                title: "They Know Your Kid",
                description:
                  "Small classes, real relationships. The teachers here notice when your child is having a tough day and celebrate when they nail their Hebrew reading.",
              },
              {
                title: "Learning That Sticks",
                description:
                  "Music, art, cooking, field trips. Kids learn Jewish values by doing, not just sitting.",
              },
              {
                title: "Friends for Life",
                description:
                  "The friendships kids make here carry through B'nai Mitzvah, teen years, and beyond.",
              },
              {
                title: "Families Welcome",
                description:
                  "Parents aren't just dropping off. Family Shabbats, holiday programs, and community events make it a whole-family experience.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:shadow-lg hover:border-tbs-gold-200 transition-all duration-300"
              >
                <h3 className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-3 group-hover:text-tbs-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B'nai Mitzvah */}
      <section id="bnai-mitzvah" className="py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-tbs-gold-500 text-sm font-medium tracking-[0.15em] uppercase mb-4">
                A Sacred Milestone
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-8">
                B&apos;nai Mitzvah
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  This is the big one. The day your kid stands on the bimah and leads the congregation. At TBS, we don&apos;t rush through it. Rabbi Doug and Cantor Anna work one-on-one with each student, building their confidence, their Hebrew, and their understanding of what this moment actually means.
                </p>
                <p>
                  Every student also takes on a community service project that connects Torah values to the real world. It&apos;s personal, it&apos;s meaningful, and by the time they lead services, they&apos;re ready.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                {[
                  { text: "Personalized Torah and Haftarah preparation", detail: "One-on-one guidance with our clergy" },
                  { text: "Hebrew reading and prayer skills", detail: "Building confidence at every level" },
                  { text: "Community service project", detail: "Tikkun olam in action" },
                  { text: "Leading Shabbat services", detail: "A proud moment for the whole family" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-start gap-3 p-4 rounded-xl bg-warm-50 border border-warm-100"
                  >
                    <div className="w-6 h-6 rounded-full bg-tbs-mint-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-tbs-blue-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">{item.text}</p>
                      <p className="text-gray-500 text-sm">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={`mailto:${CONTACT.email}?subject=B'nai Mitzvah Inquiry`}
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full bg-tbs-blue-700 text-white hover:bg-tbs-blue-800 transition-all duration-300 shadow-lg"
                >
                  Learn More About Our Program
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/events/Purim/17639705-f7e5-4254-a0a5-437e5eab5faf.JPG"
                alt="Teens performing the Purim Shpiel in colorful costumes on stage"
                fill
                className="object-cover object-[center_45%] sm:object-[center_35%] md:object-[center_30%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <Image
          src="/images/holidays/holidays-7606.jpg"
          alt="A joyful moment during a holiday program at TBS"
          fill
          className="object-cover object-[center_45%] sm:object-[center_35%] md:object-[center_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tbs-blue-900/90 to-tbs-blue-800/80" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
            Interested in Enrolling?
          </h2>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            Have questions? Want to visit a class? Shanna would love to hear from you. Reach out anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${CONTACT.phone}`}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full bg-white text-tbs-blue-800 hover:bg-tbs-gold-100 transition-all duration-300 shadow-lg"
            >
              Call {CONTACT.phone}
            </a>
            <a
              href="mailto:sstraut@tbsrockland.org?subject=Religious School Inquiry"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full border border-white/40 text-white hover:bg-white/10 transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
