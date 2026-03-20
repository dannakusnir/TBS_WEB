import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Teen Programming",
  description:
    "TBS Nefesh teen program for grades 8-12. Trips, social action, interfaith experiences, volunteer opportunities, and community for Jewish teens in Rockland County.",
  openGraph: {
    title: "Teen Programming | Temple Beth Sholom",
    description:
      "Nefesh: a program for Jewish teens in grades 8-12 at Temple Beth Sholom, Rockland County.",
  },
};

const PROGRAM_AREAS = [
  {
    title: "Community Trips",
    description:
      "Local outings and adventures that bring teens together outside the synagogue walls.",
  },
  {
    title: "Social Action",
    description:
      "Hands-on community service projects that put Jewish values into practice.",
  },
  {
    title: "Interfaith Experiences",
    description:
      "Opportunities to connect with peers from other faith communities and build understanding.",
  },
  {
    title: "Enrichment Programs",
    description:
      "Speakers, workshops, and learning experiences that go beyond the classroom.",
  },
  {
    title: "Volunteer Opportunities",
    description:
      "Real ways to give back and make a difference in the Rockland County community.",
  },
  {
    title: "Mental Health Awareness",
    description:
      "Open conversations and resources that support teen well-being.",
  },
];

export default function TeenProgrammingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center overflow-hidden">
        <Image
          src="/images/events/Purim/17639705-f7e5-4254-a0a5-437e5eab5faf.JPG"
          alt="TBS teens performing on stage during Purim celebrations"
          fill
          className="object-cover object-[center_45%] sm:object-[center_40%] md:object-[center_35%]"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
          <div className="max-w-2xl">
            <p className="text-tbs-gold-300 text-sm font-medium tracking-[0.2em] uppercase mb-6">
              Grades 8–12
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-[family-name:var(--font-heading)] leading-[1.05] text-white mb-6">
              TBS Nefesh
            </h1>
            <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed mb-10 max-w-lg">
              A place for Jewish teens to stay connected, get involved, and
              figure out who they are , together.
            </p>
            <a
              href="mailto:sstraut@tbsrockland.org?subject=Teen Programming Inquiry"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full bg-white text-tbs-blue-800 hover:bg-tbs-gold-100 transition-all duration-300 shadow-lg"
            >
              Get Involved
            </a>
          </div>
        </div>
      </section>

      {/* About Nefesh */}
      <section className="py-16 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-tbs-gold-500 text-sm font-medium tracking-[0.15em] uppercase mb-4">
                Beyond B&apos;nai Mitzvah
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-8">
                What Is Nefesh?
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Nefesh is our teen program for students in grades 8 through
                  12. It&apos;s designed to keep teens engaged in synagogue life
                  after their Bar or Bat Mitzvah , not through more homework,
                  but through real experiences.
                </p>
                <p>
                  From local trips and social action events to interfaith
                  conversations and volunteer projects, Nefesh gives teens a
                  reason to stay connected to their Jewish community during the
                  years when it matters most.
                </p>
                <p>
                  We believe a strong synagogue community is essential for the
                  growth and development of our young people. Nefesh is where
                  teens find community, build friendships, and figure out what
                  Judaism means to them , on their own terms.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/events/Purim/6f1b094f-4a69-4f27-8a16-7e3a101aacca.JPG"
                alt="Teens together at a TBS community event"
                fill
                className="object-cover object-[center_40%] sm:object-[center_35%] md:object-[center_30%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 md:py-28 bg-warm-50">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-tbs-gold-500 text-sm font-medium tracking-[0.15em] uppercase mb-4">
              The Program
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-4">
              What We Do
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Nefesh covers a range of experiences , all designed to help teens
              stay engaged, connected, and growing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PROGRAM_AREAS.map((item) => (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:shadow-lg hover:border-tbs-gold-200 transition-all duration-300"
              >
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-tbs-blue-800 mb-3 group-hover:text-tbs-blue-600 transition-colors">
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

      {/* CTA */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <Image
          src="/images/events/Purim/83e54496-ea5c-4c25-a100-14651aad6ac5.JPG"
          alt="Teens celebrating together at Temple Beth Sholom"
          fill
          className="object-cover object-[center_45%] sm:object-[center_35%] md:object-[center_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tbs-blue-900/90 to-tbs-blue-800/80" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
            Want to Join Nefesh?
          </h2>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            If you&apos;re in grades 8–12 (or your kid is), reach out. We&apos;d
            love to tell you what&apos;s coming up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${CONTACT.phone}`}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full bg-white text-tbs-blue-800 hover:bg-tbs-gold-100 transition-all duration-300 shadow-lg"
            >
              Call {CONTACT.phone}
            </a>
            <a
              href="mailto:sstraut@tbsrockland.org?subject=Nefesh Teen Program Inquiry"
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
