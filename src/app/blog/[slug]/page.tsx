import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AlertTriangle, Heart, Flower, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';

const FirstSignsOfAutismContent = () => (
  <>
    <h2 className="font-headline text-2xl md:text-3xl font-bold text-accent mb-6">
      Understanding Early Developmental Indicators Through a Parent’s Eyes
    </h2>

    <div className="bg-yellow-100/60 border-l-4 border-yellow-400 p-6 rounded-lg mb-8 shadow-sm">
      <h3 className="font-headline text-xl font-bold text-yellow-800 mb-2">💛 A Message to Parents</h3>
      <p className="mb-4">
        If you’re reading this article, you might be wondering whether your child is developing differently — and that alone tells us something important:
      </p>
      <ul className="space-y-2 text-foreground/90 list-none pl-0">
        <li>👉 You’re paying attention. You’re trying to understand. You care deeply.</li>
      </ul>
      <p className="mt-4">
        Many of us at HISEN are parents too. Some of us have autistic children. We know the feeling of searching online at 2 AM, wondering whether something is “a phase,” “a delay,” or something more.
      </p>
      <p className="mt-4 font-semibold">
        You are not alone. And whatever the outcome, your child is still the same wonderful, unique little person they were yesterday.
      </p>
      <p className="mt-4">
        This article is here to help you recognize early signs and understand your next steps — gently, without fear, and with the support of a community that gets it.
      </p>
    </div>

    <div className="mb-8">
      <h3 className="font-headline text-2xl font-bold text-accent mb-4">🌱 What Is Autism? (Explained Simply)</h3>
      <p className="mb-4">
        Autism Spectrum Disorder (ASD) is a developmental difference that affects how a child interacts, communicates, and processes the world around them. It’s not an illness. It’s not anyone’s fault. It’s simply a different way of experiencing life.
      </p>
      <ul className="space-y-2 list-disc pl-5 text-foreground/80">
        <li>Many autistic children show signs between 12–36 months, though some signs can appear earlier or later.</li>
        <li>The spectrum is wide — no two autistic children are the same.</li>
      </ul>
      <p className="mt-4">
        Early understanding helps families access support, therapy, and tools that can make daily life easier and help your child thrive.
      </p>
    </div>

    <div className="mb-8">
      <h3 className="font-headline text-2xl font-bold text-accent mb-4">🔎 Common Early Signs (12–36 Months)</h3>
      <p className="mb-6 italic text-foreground/80">These signs do not mean a diagnosis on their own. They are clues — things that might deserve a closer look.</p>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-headline text-xl font-semibold text-accent mb-2">1. Communication Differences (Real-Life Examples)</h4>
          <ul className="space-y-3 pl-5">
            <li><strong className="text-foreground">✔ Limited eye contact:</strong> My child did look at me — just not as often as other babies. It didn’t mean he didn’t love me. He just connected differently.</li>
            <li><strong className="text-foreground">✔ Minimal response to their name:</strong> You might feel like your child “ignores” you. Many autistic kids don’t associate their name with needing to respond.</li>
            <li><strong className="text-foreground">✔ Delayed babbling or speech:</strong> Some kids talk later, some talk in their own way first.</li>
            <li><strong className="text-foreground">✔ Repeating words or phrases (echolalia):</strong> They might quote shows, songs, or repeat what you say — it’s their way of communicating and processing language.</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-headline text-xl font-semibold text-accent mb-2">2. Social Interaction Differences</h4>
          <ul className="space-y-3 pl-5">
            <li><strong className="text-foreground">✔ Prefers to play alone:</strong> They might enjoy being near others but prefer their own play style.</li>
            <li><strong className="text-foreground">✔ Doesn't point to objects they want:</strong> Instead, they may pull your hand toward something or simply go get it themselves.</li>
            <li><strong className="text-foreground">✔ Limited facial expressions:</strong> Some autistic children smile less or use fewer gestures, but still feel deeply.</li>
            <li><strong className="text-foreground">✔ Difficulty sharing attention:</strong> For example, not showing you a toy or looking back and forth between you and something interesting.</li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline text-xl font-semibold text-accent mb-2">3. Behavior & Play Patterns</h4>
          <ul className="space-y-3 pl-5">
            <li><strong className="text-foreground">✔ Lines up toys instead of playing pretend:</strong> This is calming and predictable for many autistic kids.</li>
            <li><strong className="text-foreground">✔ Strong focus on spinning wheels, lights, textures:</strong> These aren’t “odd behaviors” — they are sensory regulation tools.</li>
            <li><strong className="text-foreground">✔ Repetitive movements (stimming):</strong> Hand flapping, rocking, toe walking — these help children manage emotions or sensory overload.</li>
            <li><strong className="text-foreground">✔ Distress with changes in routine:</strong> Transitions can feel overwhelming without preparation.</li>
          </ul>
        </div>
      </div>
    </div>
    
    <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-lg my-10 shadow-sm">
        <h3 className="font-headline text-xl font-bold text-accent flex items-center gap-2 mb-2"><Heart className="w-5 h-5 text-primary"/> Very Human Signs Parents Notice</h3>
        <p className="mb-4 text-foreground/80">These are the moments parents remember privately but rarely see listed online:</p>
        <ul className="space-y-2 list-disc pl-5 text-foreground/80">
            <li>Feeling like your child is “in their own world”</li>
            <li>Your baby doesn’t imitate (like clapping or waving)</li>
            <li>They prefer objects over faces</li>
            <li>They cry or laugh unexpectedly</li>
            <li>They have intense reactions to certain fabrics, sounds, or lights</li>
            <li>They are very calm… or very sensitive</li>
        </ul>
        <p className="mt-4 font-semibold text-accent">None of these make your child “wrong.” They make your child different — and deeply worth understanding.</p>
    </div>

    <div className="mb-8">
      <h3 className="font-headline text-2xl font-bold text-accent mb-4">🩺 When Should Parents Seek Support?</h3>
      <p className="mb-4">You don’t need a list of symptoms to ask questions. You only need:</p>
      <ul className="space-y-2 list-none pl-0 text-lg">
        <li>👉 Concern</li>
        <li>👉 Curiosity</li>
        <li>👉 The feeling that something is different</li>
      </ul>
      <p className="mt-6 mb-2 font-semibold">Professionals you can talk to:</p>
      <ul className="list-disc pl-5 space-y-1 text-foreground/80">
        <li>Your family doctor or a pediatrician</li>
        <li>A speech-language pathologist or child psychologist</li>
        <li>Public health nurses or Autism assessment centers</li>
      </ul>
      <p className="mt-4 mb-2 font-semibold">In Alberta, families can access:</p>
      <ul className="list-disc pl-5 space-y-1 text-foreground/80">
        <li>FSCD (Family Support for Children with Disabilities) funding</li>
        <li>PUF (Program Unit Funding) for preschoolers</li>
        <li>Early Intervention programs & School IEP/ISP supports</li>
      </ul>
       <p className="mt-4 font-bold text-primary">HISEN can guide you through all of these.</p>
    </div>

    <div className="mb-8">
        <h3 className="font-headline text-2xl font-bold text-accent mb-4">🧡 How Families Can Support Development at Home</h3>
        <p className="mb-6 italic text-foreground/80">These strategies are parent-tested and gentle:</p>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-secondary/50 p-4 rounded-lg">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Flower className="w-5 h-5 text-primary" /> 1. Use simple, clear language</h4>
                <p className="text-sm text-foreground/80">Short phrases work best: “Look,” “Come here,” “All done.”</p>
            </div>
             <div className="bg-secondary/50 p-4 rounded-lg">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Flower className="w-5 h-5 text-primary" /> 2. Encourage back-and-forth moments</h4>
                <p className="text-sm text-foreground/80">Instead of asking questions, try simple games like Peek-a-boo or rolling a ball.</p>
            </div>
             <div className="bg-secondary/50 p-4 rounded-lg">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Flower className="w-5 h-5 text-primary" /> 3. Narrate daily routines</h4>
                <p className="text-sm text-foreground/80">“Mom is cutting apples.” “Shoes on.” This builds connection and language.</p>
            </div>
             <div className="bg-secondary/50 p-4 rounded-lg">
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Flower className="w-5 h-5 text-primary" /> 4. Reduce sensory overload</h4>
                <p className="text-sm text-foreground/80">A quiet corner, noise-reducing headphones, predictable routines, and soft clothing can help.</p>
            </div>
        </div>
        <div className="bg-secondary/50 p-4 rounded-lg mt-6">
            <h4 className="font-semibold flex items-center gap-2 mb-2"><Flower className="w-5 h-5 text-primary" /> 5. Celebrate all progress</h4>
            <p className="text-sm text-foreground/80">A new sound, a glance, touching a toy differently — all of these matter. Autistic progress is often slow but incredibly meaningful.</p>
        </div>
    </div>
    
    <div className="bg-accent/10 border-t-4 border-accent p-8 rounded-lg mt-12 text-center shadow-lg">
        <h3 className="font-headline text-2xl font-bold text-accent mb-4 flex items-center justify-center gap-2"><Star className="w-6 h-6 text-primary"/> Final Reminder (From One Parent to Another)</h3>
        <p className="mb-4">You didn’t cause this. You didn’t miss anything. Your child is not broken. And you’re not behind.</p>
        <p className="text-lg font-semibold mb-4">You are learning. Your child is learning.<br />And together? You will grow in ways you never expected.</p>
        <p className="mb-4">No matter what path your child takes — early support, diagnosis, therapies, school plans — your child is still your child, beautifully unique, capable, and deserving of every opportunity.</p>
        <p className="font-bold text-primary mt-6 text-xl">And HISEN is here to walk this journey with you. You never have to navigate this alone.</p>
    </div>
  </>
);


const blogPosts = [
  {
    slug: 'first-signs-of-autism',
    title: 'First Signs of Autism',
    preview: 'Early developmental clues parents can look for and when to seek assessment.',
    imageId: 'guide-autism-signs',
    content: <FirstSignsOfAutismContent />
  },
  {
    slug: 'autism-in-teenage-years',
    title: 'Autism in Teenage Years',
    preview: 'Understanding communication, emotional changes, and school transitions during adolescence.',
    imageId: 'guide-autism-teen',
    content: <p>Full content for "Autism in Teenage Years" will go here. This page is a placeholder.</p>
  },
  {
    slug: 'newcomer-navigate-services',
    title: 'Newly Arrived in Canada: How to Navigate Services',
    preview: 'Step-by-step support for accessing health, education, and community services as a newcomer family.',
    imageId: 'guide-newcomer',
    content: <p>Full content for "Newly Arrived in Canada" will go here. This page is a placeholder.</p>
  },
  {
    slug: 'advocate-for-your-child',
    title: 'How to Advocate for Your Child in School',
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
    <article className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-headline text-3xl md:text-5xl font-bold text-accent">{post.title}</h1>
          </div>
          
          {image && (
            <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
              <Image
                src={image.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}

          <Alert variant="destructive" className="mb-8 bg-yellow-100 border-yellow-300 text-yellow-800 [&>svg]:text-yellow-800">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Disclaimer</AlertTitle>
            <AlertDescription>
              This content is for informational purposes only and does not replace professional or legal advice.
            </AlertDescription>
          </Alert>
          
          <div className="prose lg:prose-xl max-w-none mx-auto text-foreground/90">
            {post.content}
          </div>

          <div className="text-center mt-12">
            <Link href="/#guides" className="text-primary hover:underline">
              &larr; Back to Guides
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
