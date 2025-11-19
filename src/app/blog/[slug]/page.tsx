
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AlertTriangle, Heart, CheckCircle, CircleDot, Star, BookOpen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import { Button } from '@/components/ui/button';

const FirstSignsOfAutismContent = () => (
  <>
    <div className="relative bg-notebook-bg max-w-[720px] mx-auto rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] mb-12 overflow-hidden">
      <div className="absolute left-6 top-0 bottom-0 w-px bg-soft-red"></div>
      <div
        className="absolute inset-0 bg-repeat-y bg-[length:100%_28px] opacity-60"
        style={{ backgroundImage: 'linear-gradient(to bottom, transparent 27px, #E0DCDC 27px)' }}
      ></div>
      <div className="relative p-7 md:p-8">
        <h3 className="font-handwriting text-2xl font-bold text-accent mb-4 flex items-center gap-3">
          <Heart className="w-6 h-6 text-primary" />
          A Message to Parents
        </h3>
        <div className="space-y-5 text-foreground/90 text-lg leading-relaxed font-handwriting text-[21px]">
          <p>
            If you’re reading this article, you might be wondering whether your child is developing differently—and that alone tells us something important: you’re paying attention, you’re trying to understand, and you care deeply.
          </p>
          <p>
            Many of us at HISEN are parents too. Some of us have autistic children. We know the feeling of searching online at 2 AM, wondering whether something is “a phase,” “a delay,” or something more.
          </p>
          <p className="font-bold text-accent text-xl text-center !my-6">
            You are not alone. And whatever the outcome, your child is still the same wonderful, unique little person they were yesterday.
          </p>
          <p>
            This article is here to help you recognize early signs and understand your next steps — gently, without fear, and with the support of a community that gets it.
          </p>
        </div>
      </div>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg mb-12 p-8 md:p-10 border-t-4 border-primary">
        <div className="text-center mb-8">
            <h2 className="font-headline text-3xl font-bold text-accent mb-2 flex items-center justify-center gap-3">
              <BookOpen className="w-7 h-7 text-primary" />
              What Is Autism? (Explained Simply)
            </h2>
            <p className="text-lg text-foreground/80">A simple, compassionate explanation for families beginning this journey.</p>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-foreground/90">
            <p>
                Autism Spectrum Disorder (ASD) is a developmental difference that affects how a child interacts, communicates, and processes the world around them. It’s not an illness. It’s not anyone’s fault. It’s simply a different way of experiencing life.
            </p>
            <div className="bg-[#F5F8F6] border-l-4 border-accent p-5 rounded-lg my-4">
                <p className="font-semibold text-accent italic">The spectrum is wide — no two autistic children are the same.</p>
            </div>
            <ul className="space-y-4 pl-2">
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-1.5 flex-shrink-0" />
                    <span>Many autistic children show signs between 12–36 months, though some signs can appear earlier or later.</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-1.5 flex-shrink-0" />
                    <span>Early understanding helps families access support, therapy, and tools that can make daily life easier and help your child thrive.</span>
                </li>
            </ul>
        </div>
        <div className="bg-[#FFF8EC] rounded-lg p-5 mt-8 text-center text-sm text-foreground/80">
            <p>Every child grows at their own pace. If you're wondering whether something feels different, you're not alone — many parents have asked the same questions.</p>
        </div>
    </div>


    <div className="mb-12">
      <h2 className="font-headline text-3xl font-bold mb-4 text-accent text-center">Common Early Signs (12–36 Months)</h2>
      <p className="mb-8 italic text-lg text-center">These signs do not mean a diagnosis on their own. They are clues — things that might deserve a closer look.</p>
      
      <div className="space-y-10">
        <div>
          <h3 className="font-headline text-2xl font-semibold mb-4 flex items-center gap-3">Communication Differences</h3>
          <ul className="space-y-5">
            <li className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
              <div><strong>Limited eye contact:</strong> My child did look at me — just not as often as other babies. It didn’t mean he didn’t love me. He just connected differently.</div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
              <div><strong>Minimal response to their name:</strong> You might feel like your child “ignores” you. Many autistic kids don’t associate their name with needing to respond.</div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
              <div><strong>Delayed babbling or speech:</strong> Some kids talk later, some talk in their own way first.</div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
              <div><strong>Repeating words or phrases (echolalia):</strong> They might quote shows, songs, or repeat what you say — it’s their way of communicating and processing language.</div>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-headline text-2xl font-semibold mb-4 flex items-center gap-3">Social Interaction Differences</h3>
           <ul className="space-y-5">
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Prefers to play alone:</strong> They might enjoy being near others but prefer their own play style.</div>
             </li>
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Doesn't point to objects they want:</strong> Instead, they may pull your hand toward something or simply go get it themselves.</div>
             </li>
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Limited facial expressions:</strong> Some autistic children smile less or use fewer gestures, but still feel deeply.</div>
             </li>
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Difficulty sharing attention:</strong> For example, not showing you a toy or looking back and forth between you and something interesting.</div>
             </li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-2xl font-semibold mb-4 flex items-center gap-3">Behavior & Play Patterns</h3>
           <ul className="space-y-5">
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Lines up toys instead of playing pretend:</strong> This is calming and predictable for many autistic kids.</div>
             </li>
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Strong focus on spinning wheels, lights, textures:</strong> These aren’t “odd behaviors” — they are sensory regulation tools.</div>
             </li>
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Repetitive movements (stimming):</strong> Hand flapping, rocking, toe walking — these help children manage emotions or sensory overload.</div>
             </li>
             <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div><strong>Distress with changes in routine:</strong> Transitions can feel overwhelming without preparation.</div>
             </li>
          </ul>
        </div>
      </div>
    </div>
    
    <div className="bg-primary/10 border-l-4 border-primary p-8 rounded-lg my-16 shadow-md">
        <h3 className="font-headline text-2xl font-bold text-accent flex items-center gap-3 mb-4"><Heart className="w-7 h-7 text-primary"/> Very Human Signs Parents Notice</h3>
        <p className="mb-6 text-lg">These are the moments parents remember privately but rarely see listed online:</p>
        <ul className="space-y-3 list-disc pl-5 marker:text-primary text-lg">
            <li>Feeling like your child is “in their own world”</li>
            <li>Your baby doesn’t imitate (like clapping or waving)</li>
            <li>They prefer objects over faces</li>
            <li>They cry or laugh unexpectedly</li>
            <li>They have intense reactions to certain fabrics, sounds, or lights</li>
            <li>They are very calm… or very sensitive</li>
        </ul>
        <p className="mt-6 font-semibold text-accent text-lg">None of these make your child “wrong.” They make your child different — and deeply worth understanding.</p>
    </div>

    <div className="mb-12 bg-secondary rounded-xl shadow-lg p-8 md:p-10">
      <h2 className="font-headline text-2xl md:text-3xl font-bold mb-4 text-accent">🩺 When Should Parents Seek Support?</h2>
      <p className="mb-6 text-lg italic text-foreground/80">You don’t need a list of symptoms to ask questions. You only need:</p>
      
      <div className="bg-[#FFF8EC] p-6 rounded-lg my-6">
          <ul className="space-y-4 text-xl">
            <li className="font-semibold flex items-center gap-3">👉 <span className="font-bold">Concern</span></li>
            <li className="font-semibold flex items-center gap-3">👉 <span className="font-bold">Curiosity</span></li>
            <li className="font-semibold flex items-center gap-3">👉 <span className="font-bold">The feeling that something is different</span></li>
          </ul>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div>
          <h3 className="mt-4 mb-3 font-headline text-xl font-bold text-accent">Professionals you can talk to:</h3>
          <ul className="list-disc pl-5 space-y-2 text-lg">
            <li>Your family doctor or a pediatrician</li>
            <li>A speech-language pathologist or child psychologist</li>
            <li>Public health nurses or Autism assessment centers</li>
          </ul>
        </div>
        <div>
          <h3 className="mt-4 mb-3 font-headline text-xl font-bold text-accent">In Alberta, families can access:</h3>
          <ul className="list-disc pl-5 space-y-2 text-lg">
            <li>FSCD (Family Support for Children with Disabilities) funding</li>
            <li>PUF (Program Unit Funding) for preschoolers</li>
            <li>Early Intervention programs & School IEP/ISP supports</li>
          </ul>
        </div>
      </div>
       <p className="mt-8 font-bold text-primary text-xl text-center">HISEN can guide you through all of these.</p>
    </div>

    <div className="my-16">
        <h2 className="font-headline text-3xl font-bold mb-6 text-accent">🧡 How Families Can Support Development at Home</h2>
        <p className="mb-8 italic text-lg text-center">These strategies are parent-tested and gentle:</p>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-secondary/50 p-6 rounded-lg">
                <h4 className="font-semibold text-lg flex items-center gap-3 mb-2"><CircleDot className="w-5 h-5 text-accent" /> 1. Use simple, clear language</h4>
                <p className="pl-8 text-foreground/80">Short phrases work best: “Look,” “Come here,” “All done.”</p>
            </div>
             <div className="bg-secondary/50 p-6 rounded-lg">
                <h4 className="font-semibold text-lg flex items-center gap-3 mb-2"><CircleDot className="w-5 h-5 text-accent" /> 2. Encourage back-and-forth moments</h4>
                <p className="pl-8 text-foreground/80">Instead of asking questions, try simple games like Peek-a-boo or rolling a ball.</p>
            </div>
             <div className="bg-secondary/50 p-6 rounded-lg">
                <h4 className="font-semibold text-lg flex items-center gap-3 mb-2"><CircleDot className="w-5 h-5 text-accent" /> 3. Narrate daily routines</h4>
                <p className="pl-8 text-foreground/80">“Mom is cutting apples.” “Shoes on.” This builds connection and language.</p>
            </div>
             <div className="bg-secondary/50 p-6 rounded-lg">
                <h4 className="font-semibold text-lg flex items-center gap-3 mb-2"><CircleDot className="w-5 h-5 text-accent" /> 4. Reduce sensory overload</h4>
                <p className="pl-8 text-foreground/80">A quiet corner, noise-reducing headphones, predictable routines, and soft clothing can help.</p>
            </div>
        </div>
        <div className="bg-secondary/50 p-6 rounded-lg mt-6">
            <h4 className="font-semibold text-lg flex items-center gap-3 mb-2"><CircleDot className="w-5 h-5 text-accent" /> 5. Celebrate all progress</h4>
            <p className="pl-8 text-foreground/80">A new sound, a glance, touching a toy differently — all of these matter. Autistic progress is often slow but incredibly meaningful.</p>
        </div>
    </div>
    
    <div className="bg-accent/10 border-t-4 border-accent p-8 rounded-lg mt-20 text-center shadow-lg">
        <h3 className="font-headline text-2xl font-bold text-accent mb-4 flex items-center justify-center gap-2"><Star className="w-6 h-6 text-primary"/> Final Reminder (From One Parent to Another)</h3>
        <p className="mb-4 text-lg">You didn’t cause this. You didn’t miss anything. Your child is not broken. And you’re not behind.</p>
        <p className="text-xl font-semibold mb-4">You are learning. Your child is learning.<br />And together? You will grow in ways you never expected.</p>
        <p className="mb-4 text-lg">No matter what path your child takes — early support, diagnosis, therapies, school plans — your child is still your child, beautifully unique, capable, and deserving of every opportunity.</p>
        <p className="font-bold text-primary mt-6 text-xl">And HISEN is here to walk this journey with you. You never have to navigate this alone.</p>
    </div>
  </>
);


const blogPosts = [
  {
    slug: 'first-signs-of-autism',
    title: 'First Signs of Autism',
    subtitle: 'Understanding Early Developmental Indicators Through a Parent’s Eyes',
    preview: 'Early developmental clues parents can look for and when to seek assessment.',
    imageId: 'guide-autism-signs',
    content: <FirstSignsOfAutismContent />
  },
  {
    slug: 'autism-in-teenage-years',
    title: 'Autism in Teenage Years',
    subtitle: 'Navigating the changes of adolescence.',
    preview: 'Understanding communication, emotional changes, and school transitions during adolescence.',
    imageId: 'guide-autism-teen',
    content: <p>Full content for "Autism in Teenage Years" will go here. This page is a placeholder.</p>
  },
  {
    slug: 'newcomer-navigate-services',
    title: 'Newly Arrived in Canada: How to Navigate Services',
    subtitle: 'A guide for newcomer families.',
    preview: 'Step-by-step support for accessing health, education, and community services as a newcomer family.',
    imageId: 'guide-newcomer',
    content: <p>Full content for "Newly Arrived in Canada" will go here. This page is a placeholder.</p>
  },
  {
    slug: 'advocate-for-your-child',
    title: 'How to Advocate for Your Child in School',
    subtitle: 'Empowering parents in the education system.',
    preview: 'Learn how to communicate with teachers, request supports, and understand your child’s rights.',
    imageId: 'guide-advocacy',
    content: <p>Full content for "How to Advocate for Your Child in School" will go here. This page is a placeholder.</p>
  }
];


export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  const image = PlaceHolderImages.find((p) => p.id === post?.imageId);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-background">
      {image && (
        <header className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center text-white">
          <Image
            src={image.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
          <div className="absolute inset-0 bg-accent/40 z-10"></div>
          <div className="relative z-20 px-4 max-w-4xl mx-auto">
            <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-md">{post.title}</h1>
            <p className="mt-4 text-xl md:text-2xl font-semibold text-primary drop-shadow-md">{post.subtitle}</p>
          </div>
        </header>
      )}

      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#F7F0DD] border-l-4 border-primary p-4 rounded-lg mb-8 shadow-sm flex items-start gap-4">
            <AlertTriangle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-base text-accent">Disclaimer</h3>
              <p className="text-foreground/80 text-sm">
                This content is for informational purposes only and does not replace professional, medical, or legal advice.
              </p>
            </div>
          </div>
          
          <div className="prose prose-lg max-w-none mx-auto leading-relaxed text-lg">
            {post.content}
          </div>

          <div className="mt-20 bg-accent text-accent-foreground rounded-lg p-8 text-center shadow-xl">
            <h3 className="font-headline text-3xl font-bold mb-4">Ready to find support?</h3>
            <p className="mb-6 text-lg">HISEN is here to guide your family. Reach out to connect with our network.</p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-accent-foreground font-bold text-lg">
              <Link href="/#contact">Get Support From HISEN</Link>
            </Button>
          </div>

          <div className="text-center mt-16">
            <Link href="/#guides" className="text-primary hover:underline text-lg">
              &larr; Back to All Guides
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
