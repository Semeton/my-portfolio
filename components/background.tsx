import Image from "next/image";
import Link from "next/link";
import Favourites from "@/components/favourites";
import { PageTitle, Row } from "@/components/row";

const linkClass =
  "text-[hsl(var(--brand))] underline-offset-4 hover:underline";

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Row label={<h2 className="font-semibold">{title}</h2>}>
      <div className="space-y-4">{children}</div>
    </Row>
  );
}

function Photo({
  src,
  alt,
  caption,
  height,
  focus,
}: {
  src: string;
  alt: string;
  caption: string;
  height: number;
  focus: string;
}) {
  return (
    <figure className="my-6">
      <Image
        src={src}
        alt={alt}
        width={900}
        height={height}
        className="aspect-[4/3] w-full rounded-md object-cover"
        style={{ objectPosition: focus }}
      />
      <figcaption className="mt-2 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function WardStories() {
  return (
    <>
      <p>
        I&apos;ve written about{" "}
        <External href="https://semeton.medium.com/the-nigerian-healthcare-worker-must-be-crazy-opinion-23fa11a0b923">
          what those wards were like
        </External>
        . One night on a neonatal ward, the power went out in heavy rain while a
        newborn was on an oxygen concentrator. There was no backup generator. I
        ran out into the rain to set up an oxygen tank by hand.
      </p>
      <p>
        Another night, in a different hospital, a patient needed blood, but
        electricity was being rationed and the ward was dark. The head nurse told
        us to wait for the light, so we could watch for a reaction. When we
        finally started the transfusion, the patient did react. In the dark, we
        would have missed it.
      </p>
    </>
  );
}

function Nursing() {
  return (
    <Part title="Nursing">
      <p>
        I studied Nursing Science at the College of Medicine, University of
        Lagos, from 2015 to 2021. I graduated in January 2022 with
        distinction, with the joint-highest CGPA in my class, and was inducted
        into the Nursing and Midwifery Council of Nigeria in April 2022.
      </p>
      <p>
        I did my internship year with the Lagos State Health Service Commission
        from November 2022 to November 2023, while working as a software engineer at
        ScholarshipIQ and then Zercom Systems. For a while I was doing both.
      </p>
      <Photo
        src="/images/about-nursing.jpg"
        alt="Semeton in theatre scrubs, cap and mask"
        caption="In theatre scrubs during my nursing years."
        height={1200}
        focus="center 18%"
      />
      <WardStories />
    </Part>
  );
}

function Design() {
  return (
    <Part title="Design">
      <p>
        Alongside my degree I worked as a brand and graphic designer. In 2019 I
        became national graphic designer for the Nigerian University Nursing
        Students Association, and in 2020 I branded SmoothieDaddi from scratch.
      </p>
      <p>
        From August 2021 to May 2022 I was creative director at ADOMedia, a
        design agency in Lagos. I led the creative team, mentored intern
        designers and rebuilt the agency&apos;s website. Then I left agency work
        to focus on software and kept a few freelance clients, designing the
        brand identities for PIT Africa and Tanda Foods.
      </p>
      <p>
        My design work is on{" "}
        <External href="https://www.behance.net/balogunsemeton">Behance</External>.
      </p>
    </Part>
  );
}

function PayingItForward() {
  return (
    <p>
      When I asked Emmanuel how I could repay him, he told me to pay it
      forward. I&apos;ve tried to. I trained interns at Bincom and ADOMedia, and I
      volunteered on Seamless Technologies&apos; Codeable programme, teaching software
      engineering to Special Olympics athletes and to students at the
      Kirikiri correctional centre in Lagos. I wrote about it in{" "}
      <External href="https://semeton.medium.com/paying-it-forward-behind-bars-7b71c584caec">
        Paying It Forward, Behind Bars
      </External>
      .
    </p>
  );
}

function Software() {
  return (
    <Part title="Into software">
      <p>
        I first wrote code in 2016, in Visual Basic, for a computer science
        course in my first year at university. My project was a quadratic
        equation calculator that could handle complex roots. When I submitted it,
        the lecturer asked how I came up with the solution, and what my major
        was. He was shocked to hear nursing. I tell more of that story in{" "}
        <External href="https://semeton.medium.com/living-the-dream-4691b1f39341">
          Living the Dream?
        </External>
      </p>
      <p>
        In 2018 I started tinkering with HTML and CSS in the school library
        during my free hours. I didn&apos;t fully grasp what I was doing, but I
        kept at it. What drives me is the thrill of diagnostics and
        problem-solving.
      </p>
      <p>
        In 2020, as a final-year student, I joined the tech apprenticeship at
        Bincom Dev Center, with{" "}
        <External href="https://ogwodev.com/">Emmanuel Ogwo</External> as my
        mentor. I worked on Social Lender and on ARM Learn for ARM Pensions,
        which was also my first time working on Linux.
      </p>
      <PayingItForward />
      <p>
        From Bincom I went to ScholarshipIQ, then Zercom Systems, Seamless
        Technologies and eGov Foundation. The details are in my{" "}
        <Link href="/work" className={linkClass}>
          work history
        </Link>
        .
      </p>
    </Part>
  );
}

function Now() {
  return (
    <Part title="Now">
      <p>
        I trained as a nurse and left for software, and software has taken me
        back to health. With eGov Foundation I support{" "}
        <Link href="/projects/digit-hcm" className={linkClass}>
          DIGIT HCM
        </Link>
        , the platform used for malaria campaigns in Nigeria, where field workers
        record every household visit on phones that are offline for much of the
        day.
      </p>
      <p>
        In September 2026 I was on site in Taraba for a campaign cycle when
        supervisors reported workers locked out of days they had worked. The
        server was dating each visit by when the phone synced, not by when it
        happened. Those dates feed attendance and payment, so they decide whether
        someone gets paid for the day.
      </p>
      <p>
        In November I shadowed Namibia&apos;s national measles-rubella and polio
        campaign with WHO teams, including at a border transit post, and followed
        the numbers from paper tally to national dashboard.
      </p>
      <Photo
        src="/images/photo-oshana-sunset.webp"
        alt="An acacia tree in silhouette against an orange and grey sunset"
        caption="Oshana, northern Namibia, during the campaign in November 2026."
        height={506}
        focus="center"
      />
      <p>
        I&apos;m also studying for a Master&apos;s in Information Technology at
        Miva Open University, specialising in artificial intelligence. My
        dissertation, due in March 2027, comes from the same work: a
        retrieval-augmented generation system for first-level triage of the
        incidents field workers report during health campaigns in Nigeria.
      </p>
    </Part>
  );
}

const landscapes = [
  {
    src: "/images/photo-namibia-hills.webp",
    alt: "Rocky hills rising out of dry bushland under a pale sky",
    height: 742,
    className: "col-span-3 aspect-[16/9]",
    focus: "center",
  },
  {
    src: "/images/photo-ruacana.webp",
    alt: "Water falling down a sheer rock face into a gorge",
    height: 1280,
    className: "aspect-[3/4]",
    focus: "center 80%",
  },
  {
    src: "/images/photo-lagos-wreck.webp",
    alt: "A rusted shipwreck lying on a beach",
    height: 1280,
    className: "aspect-[3/4]",
    focus: "center 60%",
  },
  {
    src: "/images/photo-lagos-sunset.webp",
    alt: "Silhouette of someone carrying a crate on their head at sunset by the water",
    height: 1280,
    className: "aspect-[3/4]",
    focus: "center 95%",
  },
];

function Landscapes() {
  return (
    <figure className="my-6">
      <div className="grid grid-cols-3 gap-2">
        {landscapes.map(({ src, alt, height, className, focus }) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            width={height > 1000 ? 720 : 1320}
            height={height}
            className={`w-full rounded-md object-cover ${className}`}
            style={{ objectPosition: focus }}
          />
        ))}
      </div>
      <figcaption className="mt-2 text-sm text-muted-foreground">
        Hills in central Namibia, Ruacana Falls, and two from the Lagos coast.
      </figcaption>
    </figure>
  );
}

function Outside() {
  return (
    <Part title="Outside work">
      <p>
        I take amateur landscape photographs, I cycle, and I co-host{" "}
        <External href="https://open.spotify.com/show/6IIbErw26bSWgRs5NWz8vw">
          Perspective
        </External>
        , a podcast, with a close friend. I write personal essays on{" "}
        <External href="https://medium.com/@semeton">Medium</External>, from
        travel diaries to{" "}
        <External href="https://semeton.medium.com/on-the-god-question-10262250a36d">
          On the God Question
        </External>
        .
      </p>
      <Landscapes />
      <p>
        My favourite person of all time is Richard Feynman, mostly because he
        refused to live through one filter.
      </p>
      <Photo
        src="/images/about-outside.jpg"
        alt="Semeton sitting on a park bench in a black jacket and cap"
        caption="Off the clock."
        height={1599}
        focus="center 43%"
      />
    </Part>
  );
}

export default function Background() {
  return (
    <div className="leading-relaxed">
      <PageTitle title="About">
        <p>
          I&apos;ve rarely done one thing at a time. I studied nursing while
          working as a designer, started engineering as a final-year student, and
          wrote software through my nursing internship. Each of those shaped how
          I build systems now.
        </p>
      </PageTitle>
      <Nursing />
      <Design />
      <Software />
      <Now />
      <Outside />
      <Favourites />
    </div>
  );
}
