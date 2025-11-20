
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AlertTriangle, Heart, CheckCircle, CircleDot, Star, BookOpen, BookMarked, Users, ToyBrick, MessageSquare, CalendarDays, BrainCircuit, BarChart, Check, Stethoscope, Lightbulb, UserCheck, PiggyBank, FolderKanban, HandHeart, ClipboardCheck, ArrowDownToDot, MessageCircle, HeartHandshake, Eye, Smile, Leaf, School, Globe, Scale, BookCopy, MessageCircleQuestion, FolderLock, ArrowRight, Home, GitBranch, ListChecks, ArrowLeft, FileText, User, Users2, BadgeCheck, FilePlus, Workflow, ShieldQuestion, ThumbsUp, Library, Info, CalendarClock, PhoneForwarded, HeartPulse, Building, Laptop, Gamepad2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const FirstSignsOfAutismContent = () => (
  <>
    <div className="relative bg-warm-cream max-w-[720px] mx-auto rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] mb-12 overflow-hidden">
      <div
        className="absolute inset-0 bg-repeat-y bg-[length:100%_28px] opacity-60"
        style={{ backgroundImage: 'linear-gradient(to bottom, transparent 27px, hsl(var(--notebook-lines)) 27px)' }}
      ></div>
      
      <div className="relative p-7 md:p-8 pl-10">
        <div className="space-y-5 text-lg leading-relaxed font-handwriting text-[21px] text-primary-foreground">
           <h3 className="font-handwriting text-2xl font-bold mb-4 flex items-center gap-3 text-primary-foreground">
             <Heart className="w-6 h-6 text-primary" />
             A Message to Parents
           </h3>
          <p>
            If you’re reading this article, you might be wondering whether your child is developing differently—and that alone tells us something important: you’re paying attention, you’re trying to understand, and you care deeply.
          </p>
          <p>
            Many of us at HISEN are parents too. Some of us have autistic children. We know the feeling of searching online at 2 AM, wondering whether something is “a phase,” “a delay,” or something more.
          </p>
          <p className="font-bold text-xl text-center !my-6">
            You are not alone. And whatever the outcome, your child is still the same wonderful, unique little person they were yesterday.
          </p>
          <p>
            This article is here to help you recognize early signs and understand your next steps — gently, without fear, and with the support of a community that gets it.
          </p>
        </div>
      </div>
    </div>
    
    <div className="bg-secondary rounded-xl shadow-lg mb-12 p-8 md:p-10 border-t-4 border-primary">
        <div className="text-center mb-8">
            <h2 className="font-headline text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-3">
              <BookOpen className="w-7 h-7 text-primary" />
              What Is Autism? (Explained Simply)
            </h2>
            <p className="text-lg text-foreground/80">A simple, compassionate explanation for families beginning this journey.</p>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-foreground/90">
            <p>
                Autism Spectrum Disorder (ASD) is a developmental difference that affects how a child interacts, communicates, and processes the world around them. It’s not an illness. It’s not anyone’s fault. It’s simply a different way of experiencing life.
            </p>
            <div className="bg-accent border-l-4 border-primary p-5 rounded-lg my-4">
                <p className="font-semibold text-foreground italic">The spectrum is wide — no two autistic children are the same.</p>
            </div>
            <ul className="space-y-4 pl-2">
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
                    <span>Many autistic children show signs between 12–36 months, though some signs can appear earlier or later.</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1.5 flex-shrink-0" />
                    <span>Early understanding helps families access support, therapy, and tools that can make daily life easier and help your child thrive.</span>
                </li>
            </ul>
        </div>
        <div className="bg-accent rounded-lg p-5 mt-8 text-center text-sm text-foreground/80">
            <p>Every child grows at their own pace. If you're wondering whether something feels different, you're not alone — many parents have asked the same questions.</p>
        </div>
    </div>

    <div className="mb-8 bg-secondary max-w-[760px] mx-auto p-7 md:p-8 rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
      <h2 className="font-headline text-2xl font-semibold mb-3 text-foreground text-center">Common Early Signs (12–36 Months)</h2>
      <p className="mb-6 italic text-lg text-center text-foreground/80 leading-relaxed">These signs do not mean a diagnosis on their own. They are clues — things that might deserve a closer look.</p>
      
      <div className="space-y-5">
        <div className="bg-accent p-6 rounded-xl">
          <h3 className="font-headline text-xl font-semibold mb-4 flex items-center gap-3 text-foreground"><BookMarked className="w-5 h-5 text-primary" />Communication Differences</h3>
          <ul className="space-y-4 list-none pl-2">
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
              <div><strong>Limited eye contact:</strong> My child did look at me — just not as often as other babies. He just connected differently.</div>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
              <div><strong>Minimal response to their name:</strong> You might feel like your child “ignores” you. Many autistic kids don’t associate their name with needing to respond.</div>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
              <div><strong>Delayed babbling or speech:</strong> Some kids talk later, some talk in their own way first.</div>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
              <div><strong>Repeating words or phrases (echolalia):</strong> They might quote shows, songs, or repeat what you say — it’s their way of communicating and processing language.</div>
            </li>
          </ul>
        </div>
        
        <div className="bg-accent p-6 rounded-xl">
          <h3 className="font-headline text-xl font-semibold mb-4 flex items-center gap-3 text-foreground"><Users className="w-5 h-5 text-primary" />Social Interaction Differences</h3>
           <ul className="space-y-4 list-none pl-2">
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Prefers to play alone:</strong> They might enjoy being near others but prefer their own play style.</div>
             </li>
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Doesn't point to objects they want:</strong> Instead, they may pull your hand toward something or simply go get it themselves.</div>
             </li>
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Limited facial expressions:</strong> Some autistic children smile less or use fewer gestures, but still feel deeply.</div>
             </li>
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Difficulty sharing attention:</strong> For example, not showing you a toy or looking back and forth between you and something interesting.</div>
             </li>
          </ul>
        </div>

        <div className="bg-accent p-6 rounded-xl">
          <h3 className="font-headline text-xl font-semibold mb-4 flex items-center gap-3 text-foreground"><ToyBrick className="w-5 h-5 text-primary" />Behavior &amp; Play Patterns</h3>
           <ul className="space-y-4 list-none pl-2">
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Lines up toys instead of playing pretend:</strong> This is calming and predictable for many autistic kids.</div>
             </li>
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Strong focus on spinning wheels, lights, textures:</strong> These aren’t “odd behaviors” — they are sensory regulation tools.</div>
             </li>
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Repetitive movements (stimming):</strong> Hand flapping, rocking, toe walking — these help children manage emotions or sensory overload.</div>
             </li>
             <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
                <div><strong>Distress with changes in routine:</strong> Transitions can feel overwhelming without preparation.</div>
             </li>
          </ul>
        </div>
      </div>
    </div>
    
    <div className="bg-accent/50 border-l-4 border-primary p-8 rounded-lg my-16 shadow-md">
        <h3 className="font-headline text-2xl font-bold text-foreground flex items-center gap-3 mb-4"><Heart className="w-7 h-7 text-primary"/> Very Human Signs Parents Notice</h3>
        <p className="mb-6 text-lg">These are the moments parents remember privately but rarely see listed online:</p>
        <ul className="space-y-3 list-disc pl-5 marker:text-primary text-lg">
            <li>Feeling like your child is “in their own world”</li>
            <li>Your baby doesn’t imitate (like clapping or waving)</li>
            <li>They prefer objects over faces</li>
            <li>They cry or laugh unexpectedly</li>
            <li>They have intense reactions to certain fabrics, sounds, or lights</li>
            <li>They are very calm… or very sensitive</li>
        </ul>
        <p className="mt-6 font-semibold text-foreground text-lg">None of these make your child “wrong.” They make your child different — and deeply worth understanding.</p>
    </div>

    <div className="my-16 max-w-[760px] mx-auto bg-secondary p-8 md:p-9 rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
      <h2 className="font-headline text-2xl md:text-[26px] font-bold text-primary text-center leading-snug">When Should Parents Seek Support?</h2>
      <div className="w-16 h-1 bg-primary/70 mx-auto mt-4 mb-5 rounded-full"></div>
      <p className="mb-7 text-center text-lg text-foreground/80 leading-relaxed italic max-w-2xl mx-auto">
        You don’t need a full checklist of symptoms to ask questions. All you need is concern, curiosity, or the feeling that something is different. Seeking guidance early can make a real difference for your child’s growth and confidence.
      </p>
      
      <div className="space-y-5 md:space-y-6">
        <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
          <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><Lightbulb className="w-5 h-5 text-primary"/>Signs to Pay Attention To</h3>
          <div className="space-y-3 text-foreground/90 leading-tight text-[17px]">
            <p><strong>Difficulty with communication:</strong> limited eye contact, delayed speech, minimal response to their name, or repeating words unusually.</p>
            <p><strong>Social differences:</strong> preferring to play alone, not pointing to show interest, or limited facial expressions.</p>
            <p><strong>Behavior or sensory patterns:</strong> lining up toys, strong focus on spinning wheels, repetitive movements (stimming), or distress with changes in routine.</p>
            <p><strong>Emotional signs:</strong> intense reactions to minor changes, frequent frustration, or difficulty regulating emotions.</p>
          </div>
          <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
            Tip: Notice patterns over time rather than isolated behaviors. Every child is unique, and early support can make a meaningful difference.
          </div>
        </div>

        <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
          <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><UserCheck className="w-5 h-5 text-primary"/>Professionals You Can Talk To</h3>
          <div className="space-y-3 text-foreground/90 leading-tight text-[17px]">
            <p><strong>Family doctor or pediatrician:</strong> first step for questions, concerns, and referrals.</p>
            <p><strong>Speech-language pathologist:</strong> for communication challenges or delayed speech.</p>
            <p><strong>Child psychologist or behavioral specialist:</strong> guidance on social, emotional, or behavioral support.</p>
            <p><strong>Public health nurses or Autism assessment centers:</strong> evaluations, resources, and ongoing support.</p>
          </div>
          <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
            Tip: No question is too small. Seeking guidance early helps families feel supported and informed.
          </div>
        </div>
        
        <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
          <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><PiggyBank className="w-5 h-5 text-primary"/>Support &amp; Funding in Alberta</h3>
          <div className="space-y-3 text-foreground/90 leading-tight text-[17px]">
            <p><strong>FSCD (Family Support for Children with Disabilities):</strong> provides funding and resources for developmental support.</p>
            <p><strong>PUF (Program Unit Funding) for preschoolers:</strong> additional support in school settings.</p>
            <p><strong>Early Intervention programs:</strong> help children develop skills in communication, socialization, and daily routines.</p>
            <p><strong>School IEP/ISP supports:</strong> individualized plans to meet learning and social needs.</p>
          </div>
          <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
            Tip: HISEN can guide you through these programs and help determine which resources are right for your child.
          </div>
        </div>

        <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
          <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><FolderKanban className="w-5 h-5 text-primary"/>Practical Steps for Parents</h3>
          <div className="space-y-3 text-foreground/90 leading-tight text-[17px]">
            <p><strong>Document observations:</strong> keep notes, photos, or videos of behaviors to share with professionals.</p>
            <p><strong>Ask questions early:</strong> don’t wait for a “full checklist” of symptoms before seeking advice.</p>
            <p><strong>Follow up consistently:</strong> monitor progress and maintain communication with specialists.</p>
            <p><strong>Build a supportive home environment:</strong> routines, play, communication, and emotional support reinforce professional guidance.</p>
          </div>
          <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
            Tip: Being proactive empowers both you and your child — small steps add up over time.
          </div>
        </div>

        <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
          <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><HandHeart className="w-5 h-5 text-primary"/>Emotional Support for Families</h3>
          <div className="space-y-3 text-foreground/90 leading-tight text-[17px]">
            <p><strong>Connect with other parents</strong> or support groups to share experiences and gain guidance.</p>
            <p><strong>Practice self-care:</strong> supporting your child can be stressful, so taking care of yourself is vital.</p>
            <p><strong>Celebrate your child’s strengths:</strong> every child has unique abilities and talents worth acknowledging.</p>
          </div>
          <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
            Tip: You are not alone — support is available for both your child and your family.
          </div>
        </div>
      </div>
      <div className="mt-8 text-center">
        <p className="text-primary font-bold text-lg">HISEN can guide you through all of these.</p>
      </div>
    </div>

    <div className="my-16 max-w-[760px] mx-auto bg-secondary p-8 md:p-9 rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
        <h2 className="font-headline text-2xl md:text-[26px] font-bold text-primary text-center leading-snug">How Families Can Support Development at Home</h2>
        <div className="w-16 h-1 bg-primary/70 mx-auto my-4 rounded-full"></div>
        <p className="mb-7 text-center text-lg text-foreground/80 leading-relaxed italic max-w-2xl mx-auto">
          “Every child develops at their own pace, and every small moment counts. Families can support development at home by creating a structured, predictable environment, fostering communication and social skills, attending to sensory needs, and nurturing emotional growth. Here are practical ways to help your child thrive.”
        </p>
        <div className="space-y-5 md:space-y-6">
            
          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><CalendarDays className="w-5 h-5 text-primary"/>Create Structure and Predictability</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p><strong>Establish a daily routine:</strong> Predictability reduces anxiety. Use visual schedules with pictures, lists, or calendars to outline the day’s activities.</p>
              <p><strong>Use visual aids:</strong> Timers, checklists, and picture schedules help children anticipate transitions.</p>
              <p><strong>Break down tasks:</strong> Teach new skills step by step, keeping instructions simple and clear.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: Routines are a framework, not a cage — they help your child feel safe and confident.
            </div>
          </div>

          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><BrainCircuit className="w-5 h-5 text-primary"/>Build a Sensory-Friendly Environment</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p><strong>Identify sensory needs:</strong> Many children have sensitivities. Occupational therapists can help create a sensory profile.</p>
              <p><strong>Create a quiet space:</strong> A calm area lets your child retreat when feeling overwhelmed.</p>
              <p><strong>Use sensory tools:</strong> Weighted blankets, fidget toys, or noise-canceling headphones can provide comfort.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: A thoughtfully designed sensory space helps children regulate emotions and feel secure.
            </div>
          </div>
          
          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><ToyBrick className="w-5 h-5 text-primary"/>Encourage Play and Exploration</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p>Let your child explore toys, objects, and activities they are curious about.</p>
              <p>Offer choices and follow their lead — their imagination is a guide.</p>
              <p>Rotate activities to maintain engagement, but allow them to return to favorites for comfort.</p>
              <p>Incorporate their special interests to keep them motivated.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: Celebrate creativity, not correctness. Play is a learning moment.
            </div>
          </div>

          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><MessageSquare className="w-5 h-5 text-primary"/>Support Communication</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p>Talk, narrate, and describe daily routines. Respond to gestures, sounds, and words.</p>
              <p>Use visual aids, picture cards, or simple signs to assist communication.</p>
              <p>Read together daily — even short stories or picture books build connection.</p>
              <p>Encourage alternative communication like PECS or speech-generating devices.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: Every attempt at communication matters. Applaud effort, not just words.
            </div>
          </div>

          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><CalendarDays className="w-5 h-5 text-primary"/>Establish Gentle Routines</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p>Predictable schedules make transitions easier.</p>
              <p>Give warnings before changes: “In 5 minutes, we’ll clean up.”</p>
              <p>Keep routines flexible when needed — comfort matters more than rigidity.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: Routines help your child feel safe and supported, not restricted.
            </div>
          </div>

          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><Users className="w-5 h-5 text-primary"/>Foster Social and Emotional Skills</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p>Play alongside your child and follow their lead in social activities.</p>
              <p>Provide safe, structured opportunities for peer interaction.</p>
              <p>Encourage sharing, turn-taking, and expressing emotions through words, art, movement, or play.</p>
              <p>Model naming your own emotions and validate your child’s feelings.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: Connection and emotional awareness matter more than perfection — joy and engagement are the goal.
            </div>
          </div>
          
          <div className="bg-accent p-6 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
            <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><BarChart className="w-5 h-5 text-primary"/>Reinforce Learning and Celebrate Milestones</h3>
            <div className="space-y-3 text-foreground/90 leading-relaxed text-[17px]">
              <p>Small steps count: first words, new play skills, or shared attention.</p>
              <p>Keep a journal or photo log to track growth over time.</p>
              <p>Provide positive reinforcement and regular encouragement.</p>
              <p>Involve the family in routines to strengthen bonds.</p>
            </div>
            <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
                Tip: Every child has a unique path. Celebrate their journey, not just milestones.
            </div>
          </div>

        </div>
        <p className="mt-8 text-center text-lg text-foreground/80 leading-relaxed italic">
          “Supporting your child at home is a daily act of love. Every moment spent playing, talking, or simply being present helps your child feel seen, valued, and understood.”
        </p>
    </div>
    
    <div className="bg-accent/50 border-t-4 border-accent p-8 rounded-lg mt-20 text-center shadow-lg">
        <h3 className="font-headline text-2xl font-bold text-foreground mb-4 flex items-center justify-center gap-2"><Star className="w-6 h-6 text-primary"/> Final Reminder (From One Parent to Another)</h3>
        <p className="mb-4 text-lg">You didn’t cause this. You didn’t miss anything. Your child is not broken. And you’re not behind.</p>
        <p className="text-xl font-semibold mb-4">You are learning. Your child is learning.<br />And together? You will grow in ways you never expected.</p>
        <p className="mb-4 text-lg">No matter what path your child takes — early support, diagnosis, therapies, school plans — your child is still your child, beautifully unique, capable, and deserving of every opportunity.</p>
        <p className="font-bold text-primary mt-6 text-xl">And HISEN is here to walk this journey with you. You never have to navigate this alone.</p>
    </div>
  </>
);

const AutismInTeenageYearsContent = () => (
  <div className="max-w-[760px] mx-auto space-y-6">
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><Eye className="w-5 h-5 text-primary"/>Why the Teenage Years Matter</h3>
      <p className="text-foreground/90 text-[17px] leading-relaxed">
        Adolescence brings rapid physical, emotional, and social changes. For autistic teens, these transitions can feel intense and overwhelming, but they are also full of potential for growth and self-discovery. Understanding their experiences through a neurodiversity lens helps families support teens in building confidence, resilience, and self-advocacy.
      </p>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Tip: Focus on strengths and individuality, not only challenges. Every teen has their own pace and style of development.
      </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><School className="w-5 h-5 text-primary"/>Navigating the High School Environment</h3>
      <p className="text-foreground/90 text-[17px] leading-relaxed mb-4">
        High school brings increased academic, social, and organizational demands. Targeted supports and accommodations are key for success.
      </p>
      <h4 className="font-bold text-foreground/90 mb-2">Executive Function Support:</h4>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li><strong>Externalize Time:</strong> Use visual timers, written schedules, and daily checklists. Consider color-coded systems for classes or tasks.</li>
        <li><strong>Break Down Tasks:</strong> Divide large projects into manageable steps (e.g., “Find 3 sources,” “Create an outline”).</li>
        <li><strong>Designated Launch Pad:</strong> Set a consistent spot for backpack, keys, and important papers.</li>
      </ul>
      <h4 className="font-bold text-foreground/90 mt-4 mb-2">IEP / 504 Advocacy:</h4>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li>Ensure accommodations reflect adolescent needs, not just childhood.</li>
        <li><strong>Examples:</strong> extended test time, alternative test locations, laptop use, or a “Pass to Go” card for sensory breaks.</li>
        <li>Request weekly check-ins with teachers or counselors to manage homework and stress proactively.</li>
      </ul>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Suggestion: Small organizational strategies reduce stress and increase independence.
      </div>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><MessageCircle className="w-5 h-5 text-primary"/>Communication &amp; Social Interaction</h3>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed mb-4">
        <li>Difficulty interpreting sarcasm or subtle social cues.</li>
        <li>Preference for structured or online communication.</li>
        <li>Social anxiety may increase in group settings.</li>
      </ul>
      <h4 className="font-bold text-foreground/90 mb-2">Support Strategies:</h4>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li>Teach social rules explicitly (e.g., texting vs. emailing).</li>
        <li>Model intention vs. impact: role-play social scenarios.</li>
        <li>Use social stories to explain expected behavior.</li>
        <li>Encourage alternate communication methods: PECS, visual aids, or apps.</li>
      </ul>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Tip: Celebrate effort in communication, not perfection.
      </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><BrainCircuit className="w-5 h-5 text-primary"/>Emotional Regulation &amp; Mental Health</h3>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed mb-4">
        <li>Sensory overload may intensify, especially in noisy or unpredictable settings.</li>
        <li>Mood fluctuations, strong reactions, and potential burnout.</li>
      </ul>
      <h4 className="font-bold text-foreground/90 mb-2">Support Strategies:</h4>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li><strong>Sensory Decompression Routines:</strong> Quiet time, headphones, or special interests after school.</li>
        <li><strong>Safe Spaces:</strong> Quiet corners with controllable light, weighted blankets, or fidgets.</li>
        <li><strong>Coping Mechanisms:</strong> Build a “Green Zone” list — calming activities like deep pressure, books, or exercise.</li>
        <li><strong>Recognize Burnout:</strong> Look out for fatigue, regression, isolation, or loss of interests.</li>
      </ul>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Tip: Emotional awareness and proactive support are essential for resilience.
      </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><ClipboardCheck className="w-5 h-5 text-primary"/>Home Environment &amp; Demand Management</h3>
      <p className="text-foreground/90 text-[17px] leading-relaxed mb-4">
        Autistic teens may resist tasks, viewing them as overwhelming demands.
      </p>
      <h4 className="font-bold text-foreground/90 mb-2">Strategies to Manage This:</h4>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li>Offer choice: “Do you want to do the dishes or walk the dog first?”</li>
        <li>Use indirect language: “The dishwasher is empty,” instead of ordering.</li>
        <li>Link chores to special interests for motivation.</li>
      </ul>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Note: Connection and understanding matter more than compliance.
      </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><Smile className="w-5 h-5 text-primary"/>Identity, Self-Esteem &amp; Special Interests</h3>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed mb-4">
        <li>Masking to “fit in” can be exhausting and harm self-esteem.</li>
        <li>Friendships may be few but deeply meaningful.</li>
        <li>Special interests can become strengths and sources of identity.</li>
      </ul>
      <h4 className="font-bold text-foreground/90 mb-2">Support Strategies:</h4>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li>Normalize stimming as a self-regulation tool.</li>
        <li>Encourage self-advocacy and exploration of interests.</li>
        <li>Reinforce personal boundaries and choices.</li>
      </ul>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Tip: Focus on authenticity, not conformity.
      </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><HeartHandshake className="w-5 h-5 text-primary"/>How Families Can Support Their Teen</h3>
      <ul className="space-y-2 list-disc pl-5 text-[17px] text-foreground/90 leading-relaxed">
        <li>Validate feelings without judgment.</li>
        <li>Maintain predictable routines at home.</li>
        <li>Encourage special interests as sources of strength.</li>
        <li>Collaborate with school (IEP/ISP) to support academic and social needs.</li>
        <li>Offer breaks or sensory safe spaces when needed.</li>
      </ul>
      <div className="mt-4 bg-muted p-3 rounded-lg text-sm italic">
        Tip: Listening first is often the most powerful support.
      </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-3 flex items-center gap-3"><Leaf className="w-5 h-5 text-primary"/>Closing Encouragement</h3>
      <p className="text-foreground/90 text-[17px] leading-relaxed italic">
        “Supporting your autistic teen is a daily act of love and understanding. Every moment spent listening, validating, and guiding helps them feel seen, valued, and empowered to thrive in their own unique way.”
      </p>
    </div>
  </div>
);

const NewlyArrivedInCanadaContent = () => (
  <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
    <div className="bg-secondary p-8 md:p-9 rounded-2xl shadow-lg">
      <p className="mb-6">
        Arriving in a new country is exciting—but it can also feel overwhelming, especially when navigating new systems in a different language while advocating for your child’s developmental, emotional, or educational needs.
      </p>
      <p>
        This guide was created to help HISEN families understand the essential supports available in Canada and Alberta, and how to access them with confidence.
      </p>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><Stethoscope className="w-5 h-5 text-primary"/>Health Services</h3>
      <p className="mb-4">
        Understanding the Canadian health system is the most important first step—especially if your child needs developmental, psychological, or autism-related supports.
      </p>
      <h4 className="font-bold text-foreground mb-2">Register for Your Provincial Health Card (AHCIP)</h4>
      <p className="mb-4">You need this card to access:</p>
      <ul className="space-y-2 list-disc pl-5 mb-4">
        <li>doctors</li>
        <li>pediatricians</li>
        <li>specialists</li>
        <li>developmental clinics</li>
        <li>emergency care</li>
        <li>autism assessment services</li>
      </ul>
      <p className="mb-4 font-semibold">Apply as soon as possible after arriving.</p>
      
      <h4 className="font-bold text-foreground mt-6 mb-2">Accessing Medical Care</h4>
      <p className="mb-4">If you don’t have a family doctor yet:</p>
      <ul className="space-y-2 list-disc pl-5 mb-4">
        <li>Visit a walk-in clinic</li>
        <li>Call Health Link 811 (language interpretation available)</li>
        <li>Ask clinics if they accept new patients</li>
      </ul>

      <h4 className="font-bold text-foreground mt-6 mb-2">Pediatric &amp; Developmental Assessments</h4>
      <p className="mb-4">Most specialists require a referral. You can request:</p>
      <ul className="space-y-2 list-disc pl-5 mb-4">
        <li>Pediatricians (for ages 0–18)</li>
        <li>Child/Adolescent Psychiatrists</li>
        <li>Speech-Language Pathologists</li>
        <li>Occupational Therapists</li>
        <li>Developmental Pediatricians</li>
        <li>Autism assessment teams</li>
      </ul>
      
      <div className="bg-muted border-l-4 border-primary p-4 rounded-lg mt-6">
        <h5 className="font-bold text-primary mb-2">For Developmental Concerns (Autism, ADHD, etc.) — HISEN Actionable Guidance</h5>
        <ul className="space-y-3 text-foreground/90 text-base">
          <li className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
            <div><strong>Ask clearly for referrals.</strong><br/>Example: “I am concerned about autism/ADHD/learning differences. I need a referral for a Pediatrician or developmental specialist.”</div>
          </li>
          <li className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
            <div><strong>Bring documentation from your home country.</strong><br/>Even if it’s not in English, translated reports help speed up assessments.</div>
          </li>
          <li className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
            <div><strong>Explore Alberta Health Services (AHS) Programs.</strong><br/>These include developmental clinics, autism evaluations, and therapy supports.</div>
          </li>
           <li className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary mt-1.5 flex-shrink-0" />
            <div><strong>Be persistent.</strong><br/>If wait times are long, ask the clinic to add your child to the cancellation list or notify you of earlier openings.</div>
          </li>
        </ul>
      </div>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
        <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><School className="w-5 h-5 text-primary"/>Education System (The Teenage Years)</h3>
        <p className="mb-4">In Alberta, schools must support each student according to their learning, cultural, and developmental needs.</p>
        <h4 className="font-bold text-foreground mb-2">Your Child Has the Right To:</h4>
        <ul className="space-y-2 list-disc pl-5 mb-4">
            <li>Free public schooling until age 20 (or 21 in some cases)</li>
            <li>English Language Learning (ELL) supports</li>
            <li>Special education services</li>
            <li>Accommodations for disabilities, learning differences, or developmental challenges</li>
        </ul>
        <h4 className="font-bold text-foreground mt-6 mb-2">Supports Schools Can Provide:</h4>
        <ul className="space-y-2 list-disc pl-5 mb-4">
            <li>IEPs/ISPs (Individualized Education Plans / Supports)</li>
            <li>Modified or adapted assignments</li>
            <li>Extended time and quiet testing spaces</li>
            <li>Assistive technology (laptops, software, communication supports)</li>
            <li>Breaks for emotional or sensory regulation</li>
            <li>Culturally appropriate support</li>
        </ul>
        <h4 className="font-bold text-foreground mt-6 mb-2">For Teens with Autism, the school should address:</h4>
        <ul className="space-y-2 list-disc pl-5 mb-4">
            <li>Executive functioning (organization, planning, completing tasks)</li>
            <li>Social-emotional regulation</li>
            <li>Anxiety triggers (crowded hallways, noise, transitions)</li>
            <li>Sensory needs (quiet spaces, flexible seating, headphones)</li>
        </ul>
        <div className="bg-muted p-4 rounded-lg mt-6 text-base italic">
          <h5 className="font-bold text-primary mb-2 not-italic">HISEN Recommendations</h5>
          <ul className="space-y-2 list-disc pl-5">
              <li>Request a “Go-To Adult”: A teacher or EA your teen can check in with daily.</li>
              <li>Ask for interpretation for all formal meetings. Schools must provide it when needed.</li>
              <li>Attend all IEP meetings. Your voice matters in deciding your child’s goals and supports.</li>
          </ul>
        </div>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
        <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><HeartHandshake className="w-5 h-5 text-primary"/>Child &amp; Family Development Supports</h3>
        <p className="mb-4">These supports exist outside of school and are crucial for families raising children with developmental differences.</p>
        <h4 className="font-bold text-foreground mb-2">Key Programs in Alberta:</h4>
        <h5 className="font-semibold text-foreground/90 mt-4 mb-2">FSCD (Family Support for Children with Disabilities)</h5>
        <p className="mb-4">Most important program for families with autistic or developmentally delayed children. It can fund:</p>
        <ul className="space-y-2 list-disc pl-5 mb-4">
            <li>respite care</li>
            <li>behavioral/therapy supports</li>
            <li>specialized services</li>
            <li>parent coaching</li>
            <li>some private assessments</li>
        </ul>
        <h5 className="font-semibold text-foreground/90 mt-4 mb-2">PUF (Program Unit Funding)</h5>
        <p className="mb-4">For ages 2.5–6 (not applicable for teens, but useful for younger siblings).</p>
        <h5 className="font-semibold text-foreground/90 mt-4 mb-2">Family Resource Networks (FRNs)</h5>
        <p className="mb-4">Offer culturally informed programs, parent workshops, home visits, and referrals. Many have Spanish-speaking staff.</p>
        <h5 className="font-semibold text-foreground/90 mt-4 mb-2">Autism Evaluations</h5>
        <p>Can be accessed through AHS or private clinics (FSCD may cover a portion if needed).</p>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
        <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><Globe className="w-5 h-5 text-primary"/>Community Settlement Supports</h3>
        <p className="mb-4">Newcomers do not need to navigate Canada alone. Many organizations help with settlement, culture, and connection.</p>
        <h4 className="font-bold text-foreground mb-2">Helpful Organizations in Alberta:</h4>
        <ul className="space-y-3 list-disc pl-5 mb-4">
            <li><strong>Multicultural Health Brokers (MCHB):</strong> Support families through health, culture, and system navigation.</li>
            <li><strong>Settlement Agencies:</strong> Help with housing, jobs, ESL classes, government forms, and sometimes FSCD applications.</li>
            <li><strong>Parent Support Groups:</strong> Connect with families who share similar journeys.</li>
            <li><strong>Community Resource Centers:</strong> Provide programs, early learning activities, and family events.</li>
        </ul>
        <div className="bg-muted p-4 rounded-lg mt-6 text-base italic">
          <h5 className="font-bold text-primary mb-2 not-italic">Why Community Support Matters</h5>
          <p>These organizations help families:</p>
          <ul className="space-y-2 list-disc pl-5 mt-2">
            <li>reduce isolation</li>
            <li>understand Canadian systems</li>
            <li>access culturally safe supports</li>
            <li>build confidence</li>
          </ul>
        </div>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><ClipboardCheck className="w-5 h-5 text-primary"/>Tips for New Families</h3>
      <ul className="space-y-4">
        <li>
          <h4 className="font-bold text-foreground mb-1">Stay Organized</h4>
          <p>Keep school reports, medical documents, and ID in one folder. Save digital copies. Note dates of referrals and meetings.</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground mb-1">Use Interpretation</h4>
          <p>You have the right to understand everything related to your child. Ask for interpretation at hospitals, schools, government agencies, and therapy centers.</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground mb-1">Prepare for Appointments</h4>
          <p>Write questions beforehand. Bring reports or examples of concerns. Request written summaries.</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground mb-1">Advocate Calmly but Clearly</h4>
          <p>You are your child’s voice. Persistence—not aggression—is the most effective strategy in Canada.</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground mb-1">Explore Your Community</h4>
          <p>Local centers often offer free playgroups, youth activities, newcomer workshops, and mental health support.</p>
        </li>
      </ul>
    </div>
    
    <div className="bg-accent/50 border-t-4 border-primary p-8 rounded-lg mt-12 text-center shadow-xl">
        <h3 className="font-headline text-2xl font-bold text-foreground mb-4">Final Reminder</h3>
        <p className="mb-4">
          Canada has many supports for families—especially those navigating autism, trauma, developmental needs, and school transitions. You do not need to figure everything out alone.
        </p>
        <p className="font-semibold text-primary text-lg">
          HISEN is here to guide you step by step with culturally respectful, Spanish-language, immigrant-centered support. We walk with you, advocate with you, and help your family build a strong foundation in Alberta.
        </p>
    </div>
  </div>
);

const AdvocateForYourChildContent = () => (
  <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
    <div className="bg-secondary p-8 rounded-2xl shadow-lg">
      <h3 className="font-headline text-2xl font-bold text-primary mb-4">Why Advocacy Matters</h3>
      <p>
        Parents know their child best. In Canadian schools, collaboration between families and teachers is essential for student success. For newcomer families, advocacy means ensuring your child's needs—both for learning and for cultural integration—are recognized and supported.
      </p>
      <p className="mt-4 font-semibold text-primary italic">Your voice is the most important tool your child has!</p>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><Lightbulb className="w-5 h-5 text-primary"/>Start With the Right Mindset</h3>
      <p className="mb-4">When you are new to the system, it is easy to feel intimidated. Remember, you are your child's expert.</p>
      <ul className="space-y-4">
        <li>
          <h4 className="font-bold text-foreground mb-1">Approach conversations as teamwork:</h4>
          <p>Schools are focused on finding solutions. View teachers and administrators as partners in your child’s success, not obstacles.</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground mb-1">Be respectful but assertive:</h4>
          <p>It's okay to ask tough questions gently. Use phrases that start with “I am concerned about…” or “What specific support can the school provide for…”</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground mb-1">Bring concrete examples of what your child struggles with:</h4>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-foreground/80">
            <li>“When there is a sudden change in routine, my child has a meltdown.”</li>
            <li>“My child cannot complete assignments that require long-term planning (executive function).”</li>
          </ul>
        </li>
      </ul>
    </div>
    
    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><BookCopy className="w-5 h-5 text-primary"/>Key School Supports You Can Request in Alberta</h3>
      <p className="mb-4">The following supports are standard in the Alberta education system. Know these terms:</p>
      <ul className="space-y-4">
        <li>
          <h4 className="font-bold text-foreground">English Language Learning (ELL) support:</h4>
          <p className="text-foreground/80">Runs concurrently with special education support.</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground">Assessments:</h4>
          <p className="text-foreground/80">Schools can conduct educational assessments for learning difficulties (usually free).</p>
        </li>
        <li>
          <h4 className="font-bold text-foreground">IEP/ISP (Individualized Education Plan / Support Plan):</h4>
          <p className="text-foreground/80">Legally outlines goals, accommodations, and strategies.</p>
          <div className="mt-2 bg-muted p-3 rounded-lg text-sm italic">
            <strong>Focus for Teens with Autism:</strong> Include Executive Function (organization, time management) and Sensory/Emotional Regulation (quiet space, fidgets).
          </div>
        </li>
        <li>
          <h4 className="font-bold text-foreground">Accommodations for sensory needs:</h4>
           <ul className="list-disc pl-5 mt-2 space-y-1 text-foreground/80">
            <li>Preferential seating away from doors/windows</li>
            <li>Noise-canceling headphones during busy class times</li>
            <li>Scheduled sensory breaks (supervised)</li>
          </ul>
        </li>
        <li>
          <h4 className="font-bold text-foreground">Communication strategies between home and school:</h4>
          <p className="text-foreground/80">Request weekly logs or emails from a key teacher/mentor regarding homework, mood, deadlines.</p>
        </li>
      </ul>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><MessageCircleQuestion className="w-5 h-5 text-primary"/>Helpful Phrases for Meetings (Use a Translator!)</h3>
      <p className="mb-4">When using a professional interpreter, these phrases guide practical outcomes:</p>
      <ul className="space-y-3 text-base list-disc pl-5">
        <li>“Can you help me understand my child’s IEP goals for mathematics this term?” <em className="text-foreground/70">(Focus on specifics)</em></li>
        <li>“What strategies are working in the classroom that I can reinforce at home?” <em className="text-foreground/70">(Focus on teamwork)</em></li>
        <li>“How can we collaborate to ensure my child is using their sensory break accommodation when needed?” <em className="text-foreground/70">(Focus on implementation)</em></li>
        <li>“What are the next steps we can take together, and who is responsible for scheduling the follow-up meeting?” <em className="text-foreground/70">(Focus on accountability)</em></li>
        <li>“I require the school to provide a professional interpreter for our next formal meeting.” <em className="text-foreground/70">(Your right as a newcomer)</em></li>
      </ul>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><FolderLock className="w-5 h-5 text-primary"/>Document Everything (Mantenga Registros)</h3>
      <p className="mb-4">Documentation serves as evidence and memory:</p>
      <ul className="space-y-2 list-disc pl-5">
        <li><strong>Keep all emails:</strong> Create a dedicated folder; emails are official documentation.</li>
        <li><strong>Take detailed notes during meetings:</strong> Include date, attendees, and agreements (e.g., “Ms. Smith agreed to check his planner daily”).</li>
        <li><strong>Request written copies of plans or changes:</strong> Always ask for signed copies of IEPs and formal letters.</li>
      </ul>
    </div>

    <div className="bg-accent p-6 rounded-2xl shadow-lg">
      <h3 className="font-headline text-xl font-bold text-primary mb-4 flex items-center gap-3"><Scale className="w-5 h-5 text-primary"/>Know Your Rights (Derechos en el Sistema)</h3>
      <p className="mb-4">In Alberta, all children are protected under law. Parents have the right to be involved.</p>
      <h4 className="font-bold text-foreground mb-2">Children have the right to:</h4>
      <ul className="space-y-2 list-disc pl-5">
        <li><strong>A safe and inclusive environment:</strong> Protection from bullying and discrimination.</li>
        <li><strong>Learning accommodations:</strong> Needs addressed through an IEP or equivalent plan.</li>
        <li><strong>Cultural and language supports:</strong> Cultural identity respected; access to ELL and interpretation services.</li>
      </ul>
    </div>
    
    <div className="bg-accent/50 border-t-4 border-primary p-8 rounded-lg mt-12 text-center shadow-xl">
        <h3 className="font-headline text-2xl font-bold text-foreground mb-4">Final Message</h3>
        <p className="mb-4">
          Advocacy is not confrontation—it’s partnership. It is confident, clear communication of your child’s needs. HISEN is here to ensure you have the tools and confidence to navigate the system effectively.
        </p>
        <p className="font-semibold text-primary text-lg">
          When families and schools work together, children thrive.
        </p>
    </div>
  </div>
);

const GuideToEarlySignsOfAutismContent = () => (
  <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
    <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary">What Is Autism?</CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-4">
        <p>Autism Spectrum Disorder (ASD) is a neurodevelopmental condition involving differences in social communication, behaviors, and sensory processing. Every autistic child is unique in how they see and interact with the world. Many early traits appear in infancy or toddlerhood, and recognizing them early helps families access support more effectively.</p>
      </CardContent>
    </Card>

    <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary">HISEN Community Perspective</CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-4">
        <p>For many Hispanic families in Alberta, early autism signs can feel confusing due to language barriers, lack of information, and unfamiliar systems. HISEN provides Spanish-language support, culturally informed workshops, and step-by-step guidance to help families access services confidently.</p>
      </CardContent>
    </Card>

    <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
          <Users className="w-6 h-6 text-primary" />
          Recognizing Early Signs
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-6">
        <div>
          <h4 className="font-bold text-xl text-foreground mb-2">Social Interaction &amp; Communication</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Reduced or inconsistent eye contact</li>
            <li>Limited gestures (pointing, waving, showing objects)</li>
            <li>Less sharing of interests</li>
            <li>Delayed response to name</li>
            <li>Delayed babbling (9–12 months)</li>
            <li>Few or no words by 12–18 months</li>
            <li>Echolalia (repeating phrases)</li>
            <li>Difficulty with pretend play</li>
          </ul>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">HISEN Guidance:</span> Families are encouraged to document behaviors using videos, journals, or charts. HISEN can provide Spanish interpretation for medical or school appointments.
          </div>
        </div>

        <div>
          <h4 className="font-bold text-xl text-foreground mb-2 flex items-center gap-3"><GitBranch className="w-5 h-5 text-primary"/>Behavior, Routines & Repetitive Patterns</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Strong need for sameness; distress with minor changes</li>
            <li>Repetitive movements (hand-flapping, rocking, lining up objects)</li>
            <li>Intense focus on specific toys or topics</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xl text-foreground mb-2 flex items-center gap-3"><BrainCircuit className="w-5 h-5 text-primary"/>Sensory Differences</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Overreaction to sounds, textures, lights</li>
            <li>Underreaction or muted sensory responses</li>
            <li>Seeking sensory input repeatedly</li>
          </ul>
           <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Community Tip:</span> HISEN teaches families how to adjust home and school environments to support sensory comfort.
          </div>
        </div>

        <div>
          <h4 className="font-bold text-xl text-foreground mb-2">Rigidity in Play &amp; Imagination</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Reduced imaginative play</li>
            <li>Prefers organizing, sorting, lining items</li>
            <li>Difficulty with transitions during play</li>
          </ul>
        </div>

         <div>
          <h4 className="font-bold text-xl text-foreground mb-2">Regression or Loss of Skills</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Loss of speech, gestures, or social responses</li>
            <li>Skills may plateau, especially in communication or pretend play</li>
          </ul>
        </div>
      </CardContent>
    </Card>

    <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
          <Home className="w-6 h-6 text-primary" />
          Supporting Your Child in Early Years Settings
        </CardTitle>
        <CardDescription>(Adapted from Neurodivergence Wales)</CardDescription>
      </CardHeader>
      <CardContent className="p-0 space-y-2">
        <ul className="list-disc pl-5 space-y-2">
          <li>Create predictable routines (visual schedules, pictures)</li>
          <li>Simplify verbal instructions</li>
          <li>Encourage turn-taking and guided play</li>
          <li>Reduce sensory overload (quiet corners, dim lights)</li>
          <li>Use timers and preparation for transitions</li>
        </ul>
        <div className="mt-4 bg-accent p-4 rounded-lg italic">
          <span className="font-bold text-primary">HISEN Integration:</span> HISEN provides bilingual resources, parent coaching, and cultural support for families learning to apply these tools.
        </div>
      </CardContent>
    </Card>

    <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary">When to Seek Help</CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-2">
        <ul className="list-disc pl-5 space-y-2">
          <li>If several signs appear across home, daycare, and playgroups</li>
          <li>Bring videos, notes, or timelines to your pediatrician</li>
          <li>Request referrals for speech, OT, developmental evaluation, or autism assessment</li>
          <li>Ask for interpretation support if needed</li>
        </ul>
      </CardContent>
    </Card>

    <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary">Why Early Identification Matters</CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-2">
        <ul className="list-disc pl-5 space-y-2">
          <li>Early intervention improves social, emotional, and developmental outcomes</li>
          <li>Helps access FSCD, school plans, therapy, and community supports</li>
          <li>Empowers families to advocate with confidence</li>
        </ul>
      </CardContent>
    </Card>

     <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl text-primary">HISEN Commitment</CardTitle>
      </CardHeader>
      <CardContent className="p-0 space-y-2">
        <ul className="list-disc pl-5 space-y-2">
          <li>Step-by-step support for newcomer families</li>
          <li>Spanish-language explanation of assessments, programs, and rights</li>
          <li>Advocacy coaching for school and medical systems</li>
          <li>Connection to other Hispanic families for shared learning</li>
        </ul>
      </CardContent>
    </Card>
    
  </div>
);

const HowToApplyForFSCDContent = () => (
    <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary">Introduction &amp; Purpose</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>Applying for Family Support for Children with Disabilities (FSCD) can feel overwhelming—especially if you're new to Canada or navigating systems in a second language. This guide breaks everything down step by step so you can feel confident, supported, and prepared.</p>
                <div className="mt-4 bg-accent p-4 rounded-lg italic">
                  <p><span className="font-bold text-primary">HISEN Perspective:</span> We understand that navigating FSCD can be challenging for immigrant and Hispanic families. HISEN provides Spanish-language guidance, step-by-step support, and culturally informed workshops to help you through the process.</p>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <Library className="w-6 h-6 text-primary" />
                    What Is FSCD &amp; Why It’s Worth Exploring
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>FSCD is a program from the Alberta Government that provides support to families raising a child with a chronic, developmental, physical, sensory, mental, or neurological disability. The goal is to strengthen your child’s development and your family’s well-being.</p>
                <h4 className="font-bold text-xl text-foreground mb-2">FSCD Can Help With:</h4>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Respite care (a break for parents)</li>
                    <li>Specialized therapies (OT, Speech, Behavioural Supports)</li>
                    <li>Mileage and parking for medical appointments</li>
                    <li>Counselling for caregivers</li>
                    <li>Help finding or hiring service providers</li>
                    <li>Intensive specialized services for complex needs</li>
                </ul>

                <h4 className="font-bold text-xl text-foreground mt-6 mb-2">Understanding FSCD Supports: The Two Levels</h4>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-primary font-bold">Family Support Services (FSS)</TableHead>
                                <TableHead className="text-primary font-bold">Child Focused Supports (CFS)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>This is the basic level families receive after eligibility. Includes respite care, counselling, medical travel reimbursement, and clothing/footwear related to disability needs.</TableCell>
                                <TableCell>Requires a full Assessment of Needs. Includes Specialized Services, Behavioural &amp; Development Supports (BDS), community aides or personal care aides, and multidisciplinary, intensive support for severe disabilities. This is where most therapy funding comes from.</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
                 <div className="mt-4 bg-accent p-4 rounded-lg italic">
                    <p><span className="font-bold text-primary">Supports Include:</span> Respite care, therapy, developmental aids, medical cost assistance, and specialized services.</p>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <BadgeCheck className="w-6 h-6 text-primary" />
                    Eligibility Requirements
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Age:</strong> Your child must be under 18.</li>
                    <li><strong>Residency:</strong> Your child must live in Alberta and be a Canadian citizen or permanent resident.</li>
                    <li><strong>Guardianship:</strong> You must be the legal guardian and live with the child.</li>
                    <li><strong>Disability:</strong> Your child must have a diagnosed OR suspected disability with medical documentation.</li>
                </ul>
                <div className="mt-4 bg-accent p-4 rounded-lg italic">
                    <p><span className="font-bold text-primary">HISEN Tip:</span> We can assist with interpretation, translation of documents, and provide culturally sensitive guidance throughout your application process. You can apply even if the diagnosis is not finalized, as long as you have a letter confirming your child is on a diagnostic waitlist.</p>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <FilePlus className="w-6 h-6 text-primary" />
                    Getting Ready: What to Gather
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Proof of Child’s Status:</strong> Birth certificate, PR Card, IMM5292, or Canadian Passport.</li>
                    <li><strong>Medical Documentation:</strong> A report from a qualified professional with the diagnosis or suspected condition, date, professional’s name, and how the disability affects daily life.</li>
                    <li><strong>Relationship Documents:</strong> Birth certificate or guardianship/adoption records.</li>
                    <li><strong>Financial Note:</strong> Be prepared to pay for reports, as FSCD does not cover diagnostic report fees but may reimburse some costs later.</li>
                </ul>
                <div className="mt-4 bg-accent p-4 rounded-lg italic">
                    <p><span className="font-bold text-primary">HISEN Tip:</span> Do not delay your application while awaiting a final diagnosis if you have a confirmation letter for the waitlist.</p>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <Workflow className="w-6 h-6 text-primary" />
                    How to Apply Step by Step
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <ol className="list-decimal pl-5 space-y-2">
                    <li><strong>Initiate Online:</strong> Apply via the MyAlbertaSupports portal. If you need help, call Alberta Supports at 1-877-644-9992 and request an interpreter.</li>
                    <li><strong>Submit Documents:</strong> Upload all required documents at once, as you cannot add more after submission.</li>
                    <li><strong>Eligibility Review:</strong> The Disability Application Processing (DAP) unit will review your application.</li>
                    <li><strong>Initial FSS Agreement:</strong> If eligible, you will first receive a basic Family Support Services (FSS) agreement.</li>
                    <li><strong>Request CFS:</strong> It is important to ask to be placed on the waitlist for Child Focused Supports (CFS) to get a full assessment for specialized services.</li>
                    <li><strong>Assessment &amp; IFSP:</strong> Work with a caseworker to build an Individualized Family Support Plan (IFSP).</li>
                </ol>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <HandHeart className="w-6 h-6 text-primary" />
                    Advocacy for Specialized Services (CFS)
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>To be eligible for CFS, your child must show needs in at least two areas, such as communication, behavior, sensory regulation, cognitive skills, or daily living. During the Assessment of Needs, be specific about the level of supervision required, safety concerns, extra disability-related expenses, and the impact on daily routines.</p>
                <h4 className="font-bold text-xl text-foreground mt-4 mb-2">Choosing Service Providers</h4>
                <p>You can choose an agency, a private provider, or a bilingual/culturally aligned specialist. Prioritize providers who are neurodiversity-affirming, trauma-informed, and experienced with immigrant families.</p>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <ShieldQuestion className="w-6 h-6 text-primary" />
                    What If Things Don’t Go as Expected?
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>If you disagree with a decision, first try to resolve it with your worker. If that fails, you have the right to file a formal appeal within 45 days. You can request mediation and interpretation. A Citizen’s Appeal Panel will review your case. The 45-day deadline is strict.</p>
                <div className="mt-4 bg-accent p-4 rounded-lg italic">
                    <p><span className="font-bold text-primary">Final Encouragement:</span> You don’t have to do this alone. FSCD can bring stability, respite, and access to therapies. HISEN and community partners are here to walk with you every step of the way.</p>
                </div>
            </CardContent>
        </Card>
    </div>
);

const SampleLettersContent = () => (
    <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary">Introduction &amp; Overview</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>These templates are designed to help families communicate their child’s needs clearly and effectively to teachers, administrators, or healthcare providers.</p>
                <div className="mt-4 bg-accent p-4 rounded-lg italic">
                  <p><span className="font-bold text-primary">HISEN Perspective:</span> Many immigrant or newcomer families may feel unsure how to request support. Letters are a professional, respectful way to ensure your voice is included in your child’s journey.</p>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <FileText className="w-6 h-6 text-primary" />
                    Request for Assessment
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>Use this letter to ask the school or a doctor for a formal assessment (e.g., developmental, educational, clinical).</p>
                <div className="relative bg-warm-cream p-6 rounded-lg font-handwriting text-lg text-neutral-800 shadow-inner mt-4 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-repeat-y bg-[length:100%_1.75rem] opacity-60"
                        style={{ backgroundImage: 'linear-gradient(to bottom, transparent 1.65rem, hsl(var(--notebook-lines)) 1.65rem)' }}
                    ></div>
                    <div className="relative pl-4">
                        <p>[Your Name]<br />[Address, City, ZIP]<br />[Email / Phone Number]<br />[Date]</p>
                        <br />
                        <p>[Recipient Name / Title]<br />[School or Clinic Name]<br />[Address]</p>
                        <br />
                        <p>Dear [Recipient Name],</p>
                        <br />
                        <p>I am writing to request a [type of assessment] for my child, [Child’s Name], age [X years]. Over the past [time period], I have observed concerns with [e.g., speech, attention, social interaction].</p>
                        <br />
                        <p>Examples of behaviors include:</p>
                        <ul className="list-disc pl-6">
                            <li>[Behavior 1]</li>
                            <li>[Behavior 2]</li>
                            <li>[Behavior 3]</li>
                        </ul>
                        <br />
                        <p>I believe a formal assessment will help us better understand [Child’s Name]’s needs and how to provide the right support. Please let me know the next steps.</p>
                        <br />
                        <p>Sincerely,<br />[Your Name]</p>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <UserCheck className="w-6 h-6 text-primary" />
                    Request for Accommodations / IEP Input
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>Use this letter to ask the school for specific accommodations, supports, or modifications for your child.</p>
                <div className="relative bg-warm-cream p-6 rounded-lg font-handwriting text-lg text-neutral-800 shadow-inner mt-4 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-repeat-y bg-[length:100%_1.75rem] opacity-60"
                        style={{ backgroundImage: 'linear-gradient(to bottom, transparent 1.65rem, hsl(var(--notebook-lines)) 1.65rem)' }}
                    ></div>
                    <div className="relative pl-4">
                        <p>[Your Name]<br />[Address, City, ZIP]<br />[Email / Phone Number]<br />[Date]</p>
                        <br />
                        <p>[Teacher / Principal / Coordinator Name]<br />[School Name]<br />[Address]</p>
                        <br />
                        <p>Dear [Recipient Name],</p>
                        <br />
                        <p>I am writing to request accommodations for my child, [Child’s Name]. I have observed that my child struggles with [challenge, e.g., sensory sensitivities, focusing in class].</p>
                        <br />
                        <p>Some supports that might help include:</p>
                        <ul className="list-disc pl-6">
                            <li>[Support 1, e.g., Flexible seating]</li>
                            <li>[Support 2, e.g., Extra time on tests]</li>
                            <li>[Support 3, e.g., Use of noise-canceling headphones]</li>
                        </ul>
                        <br />
                        <p>I would appreciate the opportunity to discuss these and other strategies to help [Child’s Name] succeed. Thank you for your partnership.</p>
                        <br />
                        <p>Sincerely,<br />[Your Name]</p>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <CalendarDays className="w-6 h-6 text-primary" />
                    Follow-Up / Progress Check
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>Use this letter to maintain ongoing communication and check in on your child's progress with teachers or clinicians.</p>
                <div className="relative bg-warm-cream p-6 rounded-lg font-handwriting text-lg text-neutral-800 shadow-inner mt-4 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-repeat-y bg-[length:100%_1.75rem] opacity-60"
                        style={{ backgroundImage: 'linear-gradient(to bottom, transparent 1.65rem, hsl(var(--notebook-lines)) 1.65rem)' }}
                    ></div>
                    <div className="relative pl-4">
                        <p>[Your Name]<br />[Address, City, ZIP]<br />[Email / Phone Number]<br />[Date]</p>
                        <br />
                        <p>[Teacher / Clinician Name]<br />[School / Clinic Name]<br />[Address]</p>
                        <br />
                        <p>Dear [Recipient Name],</p>
                        <br />
                        <p>I am following up regarding my child, [Child’s Name]’s, progress since our last discussion on [date or topic]. I have noticed [brief updates on improvements or ongoing challenges].</p>
                        <br />
                        <p>I would like to schedule a brief meeting to review how things are going and discuss any new strategies, particularly regarding [subject/area].</p>
                        <br />
                        <p>Thank you for your continued support.</p>
                        <br />
                        <p>Sincerely,<br />[Your Name]</p>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <ThumbsUp className="w-6 h-6 text-primary" />
                    Advocacy Letters (General Support)
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                <p>Use this template to ensure your voice is included in any decisions affecting your child, from support plans to meetings.</p>
                <div className="relative bg-warm-cream p-6 rounded-lg font-handwriting text-lg text-neutral-800 shadow-inner mt-4 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-repeat-y bg-[length:100%_1.75rem] opacity-60"
                        style={{ backgroundImage: 'linear-gradient(to bottom, transparent 1.65rem, hsl(var(--notebook-lines)) 1.65rem)' }}
                    ></div>
                    <div className="relative pl-4">
                        <p>[Your Name]<br />[Address, City, ZIP]<br />[Email / Phone Number]<br />[Date]</p>
                        <br />
                        <p>[Recipient Name / Title]<br />[School / Clinic Name]<br />[Address]</p>
                        <br />
                        <p>Dear [Recipient Name],</p>
                        <br />
                        <p>I am writing to advocate for my child, [Child’s Name], regarding [specific concern]. From my perspective at home, I have observed [brief description of behaviors or needs].</p>
                        <br />
                        <p>I am requesting the following actions:</p>
                        <ul className="list-disc pl-6">
                            <li>[Request 1, e.g., Schedule an IEP meeting]</li>
                            <li>[Request 2, e.g., Provide a behavior report]</li>
                        </ul>
                        <br />
                        <p>Please let me know a convenient time to meet. Thank you for including me as a partner in [Child’s Name]’s support plan.</p>
                        <br />
                        <p>Sincerely,<br />[Your Name]</p>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-primary" />
                    Tips for Using These Letters
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-2">
                 <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Be Polite &amp; Factual:</strong> Keep your tone respectful and focus on objective observations.</li>
                    <li><strong>Include Details:</strong> Mention dates, specific behaviors, and examples.</li>
                    <li><strong>Attach Documents:</strong> If you have reports or notes, include copies.</li>
                    <li><strong>Keep Records:</strong> Always save a copy of the letters you send for your own records.</li>
                    <li><strong>Use Collaborative Language:</strong> Frame your requests as a partnership. Phrases like "working together" and "your insights are valuable" can be very effective.</li>
                </ul>
            </CardContent>
        </Card>

        <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
            <CardHeader className="p-0 mb-4">
                <CardTitle className="font-headline text-2xl text-primary">Final Encouragement</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
                 <p>Using letters helps ensure your child’s needs are clearly communicated and officially documented. It creates a record of communication and supports ongoing collaboration.</p>
                 <div className="mt-4 bg-accent p-4 rounded-lg italic">
                    <p><span className="font-bold text-primary">HISEN Tip:</span> Even if you feel unsure, sending a letter is a powerful step. It establishes a professional record and shows you are an active partner in your child’s education and well-being. Remember, interpretation services and culturally informed guidance are available to support you.</p>
                </div>
            </CardContent>
        </Card>
    </div>
);

const WaitlistAndAppointmentPrepContent = () => (
    <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Info className="w-6 h-6 text-primary" />
            Introduction &amp; Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Waiting for specialized services in Alberta can be stressful. This guide provides proactive strategies, organizational tools, and supportive tips so your child receives timely care and your family feels empowered while you wait.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <CalendarClock className="w-6 h-6 text-primary" />
            Navigating the Alberta Waitlists
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Long wait times for AHS-funded services (diagnostics, psychiatry, speech therapy, developmental assessments) are common, but families can take strategic steps to reduce delays.</p>
          <h4 className="font-bold text-xl text-foreground pt-4">Be Proactive</h4>
          <p>Once your family doctor sends a referral, follow up within a week to confirm that your child is on the specialist’s list.</p>
  
          <h4 className="font-bold text-xl text-foreground pt-4">The Cancellation List (Your Shortcut)</h4>
          <p>Every clinic maintains a cancellation list. This is often the fastest way to get an earlier appointment. Call and say:</p>
          <blockquote className="border-l-4 border-primary pl-4 italic my-4">"Please place my child on the cancellation list. We are available to come in on very short notice."</blockquote>
  
          <h4 className="font-bold text-xl text-foreground pt-4">Keep a Waitlist Log</h4>
          <p>Track details in a notebook or digital file:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Date Referral Sent</li>
            <li>Specialist/Clinic Name</li>
            <li>Estimated Wait Time</li>
            <li>Date of Last Follow-Up Call (call every 4–6 weeks)</li>
          </ul>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Tip:</span> Being organized and persistent is seen positively and can help your child get appointments sooner.
          </div>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <ClipboardCheck className="w-6 h-6 text-primary" />
            Appointment Preparation (Maximizing Your Time)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Specialist appointments can be brief (20–45 minutes). Being prepared ensures your family communicates your child’s needs effectively.</p>
          <h4 className="font-bold text-xl text-foreground pt-4">Top 5 Concerns List</h4>
          <div className="relative bg-warm-cream p-6 rounded-lg font-handwriting text-lg text-neutral-800 shadow-inner mt-4 overflow-hidden">
            <div
                className="absolute inset-0 bg-repeat-y bg-[length:100%_1.75rem]"
                style={{ backgroundImage: 'linear-gradient(to bottom, transparent 1.65rem, hsl(var(--notebook-lines)) 1.65rem)' }}
            ></div>
            <div className="relative pl-4">
                <ul className="list-disc pl-6 space-y-1">
                    <li>Sleep challenges</li>
                    <li>Anxiety</li>
                    <li>School refusal</li>
                    <li>Sensory needs</li>
                    <li>Communication difficulties</li>
                </ul>
            </div>
          </div>
  
          <h4 className="font-bold text-xl text-foreground pt-4">Document Specific Examples</h4>
          <p>Provide concrete examples rather than general statements. For example:</p>
          <blockquote className="border-l-4 border-primary pl-4 italic my-4">"Three times in the last month, my child became aggressive after a sudden change in routine, leading to a refusal to attend school."</blockquote>
  
          <h4 className="font-bold text-xl text-foreground pt-4">Organize Documentation</h4>
          <p>Bring a folder with:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Current medications</li>
            <li>AHCIP card and ID</li>
            <li>Diagnosis reports from your home country (translated if possible)</li>
            <li>Most recent IEP or school report</li>
          </ul>
  
          <h4 className="font-bold text-xl text-foreground pt-4">Prepare Your Teen</h4>
          <p>Reassure them the doctor is there to help, not judge. Practice key phrases your teen might use to express feelings or concerns.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <HeartHandshake className="w-6 h-6 text-primary" />
            Supports Available While You Wait
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <h4 className="font-bold text-xl text-foreground">Crisis &amp; Emotional Support (Free, No Referral Needed)</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Alberta Mental Health Helpline: <a href="tel:1-877-303-2642" className="hover:underline">1-877-303-2642</a> (24/7)</li>
            <li>Kids Help Phone: <a href="tel:1-800-668-6868" className="hover:underline">1-800-668-6868</a> (Text/call options for teens)</li>
          </ul>
  
          <h4 className="font-bold text-xl text-foreground pt-4">Community Resources</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Local Family Resource Networks (FRNs) provide parenting programs, support groups, and connections to services without long waits.</li>
            <li>Community centers offer drop-in programs, social skills groups, and workshops for children and teens.</li>
          </ul>
  
          <h4 className="font-bold text-xl text-foreground pt-4">FSCD Respite Services</h4>
          <p>If eligible, use the Respite portion of FSCD funding. Scheduled breaks give parents time to recharge and maintain family well-being while waiting for assessments or therapy.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-primary" />
            Pro Tips for Families
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Consistency and organization are your best allies. Track every referral, document behaviors, prepare for appointments, and use community supports. Your advocacy can make a real difference in reducing stress and accessing timely care.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary" />
            HISEN Perspective &amp; Cultural Tips
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Families new to Alberta may feel unsure navigating waitlists. Use interpretation services if needed. Keep copies of all documentation in your first language as well as English if possible.</p>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">HISEN Tip:</span> Proactive communication is viewed positively by providers and can help reduce delays.
          </div>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Star className="w-6 h-6 text-primary" />
            Final Encouragement
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>You don’t have to wait idly: support exists immediately. Organization, preparation, and persistence improve access and outcomes. HISEN and community partners are ready to walk with you every step of the way.</p>
        </CardContent>
      </Card>
    </div>
);

const UnderstandingChildRightsContent = () => (
    <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Info className="w-6 h-6 text-primary" />
            Introduction &amp; Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Every child in Canada has protected rights to healthcare, education, and disability supports, regardless of immigration status. These rights are supported by laws like the Canadian Charter of Rights and Freedoms and the UN Convention on the Rights of the Child. It is essential for families to understand and actively advocate for these rights.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <HeartPulse className="w-6 h-6 text-primary" />
            Right to Healthcare
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>The Canada Health Act ensures access to medically necessary services. Here’s what newcomer families need to know:</p>
          <div className="overflow-x-auto mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">Right / Access Point</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Advocacy Focus</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Universality &amp; Eligibility</TableCell>
                  <TableCell>Apply for AHCIP as soon as residency is established; waiting period up to 3 months.</TableCell>
                  <TableCell>Apply immediately to minimize delays.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Medically Necessary Services</TableCell>
                  <TableCell>Covers family doctor visits, ER, hospital procedures, referrals to specialists (pediatricians, child psychiatrists).</TableCell>
                  <TableCell>Request referrals proactively; include co-occurring mental health concerns.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Interpreter Services</TableCell>
                  <TableCell>AHS provides professional interpreters for complex appointments.</TableCell>
                  <TableCell>Do not allow child to translate; request interpreters in advance.</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Tips:</span> Keep records organized, track appointments and referrals, and advocate early for specialist referrals.
          </div>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <School className="w-6 h-6 text-primary" />
            Right to Education
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Inclusive education guarantees quality schooling for all students, regardless of disability or newcomer status.</p>
          <div className="overflow-x-auto mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">Right / Access Point</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Advocacy Focus</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Free Public Education</TableCell>
                  <TableCell>All children in Alberta may attend school until Grade 12 (or 19).</TableCell>
                  <TableCell>Enroll immediately to start assessment and support planning.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Individualized Education Plan (IEP)</TableCell>
                  <TableCell>Required for students with special education needs; outlines goals, supports, accommodations.</TableCell>
                  <TableCell>Be involved; request amendments; appeal if necessary.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Accommodation vs Modification</TableCell>
                  <TableCell>Accommodations help access curriculum; modifications lower curriculum standards.</TableCell>
                  <TableCell>Advocate for accommodations to maintain diploma eligibility.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Language Support</TableCell>
                  <TableCell>ELL/ESL programs run alongside special education support.</TableCell>
                  <TableCell>Request interpreters for all official meetings, including IEP reviews.</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Tips:</span> Keep school records, assessments, and communication logs; advocate for culturally responsive support.
          </div>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <HandHeart className="w-6 h-6 text-primary" />
            Right to Disability Supports (FSCD)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>FSCD provides supports to help children with disabilities live full, supported lives.</p>
          <div className="overflow-x-auto mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">Right / Access Point</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Advocacy Focus</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Eligibility for Funding</TableCell>
                  <TableCell>Child must be under 18, a citizen or permanent resident, reside in Alberta.</TableCell>
                  <TableCell>Have PR card or IMM 5292 ready.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Family Support Services (FSS)</TableCell>
                  <TableCell>Respite care, family counselling, help with medical costs.</TableCell>
                  <TableCell>Apply for respite; caregiver support is critical.</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Child-Focused Supports (CFS)</TableCell>
                  <TableCell>Intensive therapy, BDS, personal aides; requires Assessment of Needs.</TableCell>
                  <TableCell>If initially offered FSS only, request CFS waitlist; keep documentation organized.</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
           <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Tips:</span> Keep detailed notes of your child’s needs, advocate in writing, and use community supports.
          </div>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Users className="w-6 h-6 text-primary" />
            Additional Supports While Accessing Services
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <h4 className="font-bold text-xl text-foreground">Crisis &amp; Emotional Support (Free, No Referral Needed)</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Alberta Mental Health Helpline: 1-877-303-2642</li>
            <li>Kids Help Phone: 1-800-668-6868</li>
          </ul>
          <h4 className="font-bold text-xl text-foreground pt-4">Community Resources</h4>
          <ul className="list-disc pl-5 space-y-2">
            <li>Family Resource Networks (FRNs)</li>
            <li>Local community centers: social skills groups, workshops</li>
          </ul>
          <h4 className="font-bold text-xl text-foreground pt-4">FSCD Respite Services</h4>
          <p>Scheduled breaks for parents while awaiting therapy or assessments.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <ListChecks className="w-6 h-6 text-primary" />
            Practical Steps for Newcomer Families
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-2">
          <ul className="list-disc pl-5 space-y-2">
            <li>Organize documentation: medical, school, legal</li>
            <li>Track referrals and appointments in a waitlist log</li>
            <li>Advocate early: submit letters requesting assessments, accommodations, supports</li>
            <li>Request interpretation services for school, medical, or legal meetings</li>
            <li>Leverage HISEN and community resources</li>
          </ul>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Star className="w-6 h-6 text-primary" />
            Key Takeaways &amp; Encouragement
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <ul className="list-disc pl-5 space-y-2">
              <li>Every child has protected rights to healthcare, education, and disability supports.</li>
              <li>Families must actively request and advocate for services.</li>
              <li>Organization, persistence, and documentation are critical.</li>
              <li>HISEN and community partners provide culturally informed guidance and support.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
);

const LowCostSupportsContent = () => (
    <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Info className="w-6 h-6 text-primary" />
            Introduction &amp; Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <p>Waiting for FSCD, specialized therapy, or other disability supports can take weeks or months. While official funding is pending, families can access free or low-cost services, programs, and tools to support development, routines, and reduce stress at home.</p>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Building className="w-6 h-6 text-primary" />
            Community-Based Programs
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
          <h4 className="font-bold text-xl text-foreground">Local Family Resource Networks (FRNs)</h4>
          <p>Parenting workshops, developmental screenings, support groups, free consultations, activity kits, peer mentoring.</p>

          <h4 className="font-bold text-xl text-foreground pt-4">Community Centers & Libraries</h4>
          <p>Social skills groups, storytime, sensory play, drop-in programs, recreational classes.</p>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Tips:</span>
            <ul className="list-disc pl-5 mt-2">
                <li>Call in advance to ask about accommodations for sensory sensitivities or behavioral challenges.</li>
                <li>Keep a small notebook with attendance and observations for tracking progress.</li>
            </ul>
          </div>
        </CardContent>
      </Card>
  
      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <HeartHandshake className="w-6 h-6 text-primary" />
            Non-Profit &amp; Charitable Organizations
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
            <h4 className="font-bold text-xl text-foreground">Examples:</h4>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Autism Alberta / Autism Society of Alberta:</strong> peer support, parent coaching, online workshops.</li>
                <li><strong>FCSS:</strong> parenting programs, counseling referrals, skill-building groups.</li>
                <li><strong>Specialized online communities:</strong> Facebook groups, forums for parents of children with ASD, ADHD, or developmental delays.</li>
            </ul>
          <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Pro Tips:</span>
            <ul className="list-disc pl-5 mt-2">
                <li>Ask for donation-based or sliding-scale services.</li>
                <li>Explore virtual programs — many are free and reduce travel time.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Laptop className="w-6 h-6 text-primary" />
            Online Therapy &amp; Skill-Building Tools
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
            <h4 className="font-bold text-xl text-foreground">Speech, Occupational, and Behavioral Supports:</h4>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Speech apps:</strong> Speech Blubs, Articulation Station, Starfall.</li>
                <li><strong>Occupational therapy games:</strong> printable worksheets, home sensory activities.</li>
                <li><strong>Behavioral skills:</strong> ClassDojo, Zones of Regulation tools, parent-guided social skills.</li>
            </ul>
            <div className="mt-4 bg-accent p-4 rounded-lg italic">
            <span className="font-bold text-primary">Tips:</span>
            <ul className="list-disc pl-5 mt-2">
                <li>Limit screen time and supplement with hands-on activities.</li>
                <li>Record sessions in a notebook: progress, successes, challenges.</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <School className="w-6 h-6 text-primary" />
            School &amp; Education Supports
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
            <h4 className="font-bold text-xl text-foreground">School-Based Supports Before Funding Arrives:</h4>
            <ul className="list-disc pl-5 space-y-2">
                <li>Request IEP assessments or accommodations early.</li>
                <li>Access teacher or school resource specialist advice for at-home activities.</li>
                <li>Check for after-school clubs or homework support programs.</li>
            </ul>
            <div className="mt-4 bg-accent p-4 rounded-lg italic">
                <span className="font-bold text-primary">Pro Tip:</span> Keep copies of all school communications; request meeting summaries in writing.
            </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <PhoneForwarded className="w-6 h-6 text-primary" />
            Mental Health &amp; Caregiver Support
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
            <h4 className="font-bold text-xl text-foreground">Free Helplines & Online Resources:</h4>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Alberta Mental Health Helpline:</strong> 1-877-303-2642 (24/7)</li>
                <li><strong>Kids Help Phone:</strong> 1-800-668-6868 (Text/Call)</li>
                <li><strong>Online parenting support:</strong> HISEN workshops, community forums</li>
            </ul>

            <h4 className="font-bold text-xl text-foreground pt-4">Respite & Peer Support:</h4>
            <ul className="list-disc pl-5 space-y-2">
                <li>Informal respite via volunteer networks, faith-based organizations, or extended family.</li>
                <li>Parent-to-parent mentorship programs.</li>
            </ul>
        </CardContent>
      </Card>

      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <Home className="w-6 h-6 text-primary" />
            DIY &amp; Home-Based Therapy Activities
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-4">
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Occupational Therapy:</strong> Fine motor (threading beads, puzzles, playdough, cutting), sensory bins (rice, beans, sand, water).</li>
                <li><strong>Speech & Communication:</strong> Daily reading, turn-taking games, storytelling, visual schedules, social stories.</li>
                <li><strong>Behavior & Emotional Regulation:</strong> Zones of Regulation, calm-down jars, breathing exercises, fidget tools.</li>
            </ul>
            <div className="mt-4 bg-accent p-4 rounded-lg italic">
                <span className="font-bold text-primary">Tip:</span> Document all activities and progress — useful for future FSCD assessments and caseworker meetings.
            </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary p-6 rounded-2xl shadow-lg">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="font-headline text-2xl text-primary flex items-center gap-3">
            <ListChecks className="w-6 h-6 text-primary" />
            Practical Tips for Families
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 space-y-2">
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Consistency is key:</strong> Small daily activities maintain skills.</li>
                <li><strong>Use free community resources:</strong> Seek programs actively.</li>
                <li><strong>Track all efforts:</strong> Record dates, duration, and outcomes.</li>
                <li><strong>Advocate early:</strong> Demonstrating engagement strengthens FSCD or school funding cases.</li>
            </ul>
        </CardContent>
        <CardContent className="p-0 pt-6">
            <h4 className="font-bold text-xl text-foreground mb-4">Sample Activity Tracker</h4>
            <div className="border rounded-lg overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Activity Type</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Notes / Observations</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>Speech / Language</TableCell>
                            <TableCell>15 min</TableCell>
                            <TableCell>Practiced "s" and "r" sounds</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Fine Motor</TableCell>
                            <TableCell>10 min</TableCell>
                            <TableCell>Bead threading, hand strengthening</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Sensory / Calm-down</TableCell>
                            <TableCell>5 min</TableCell>
                            <TableCell>Used rice bin, calm jar</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Social / Play</TableCell>
                            <TableCell>20 min</TableCell>
                            <TableCell>Turn-taking board game</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Behavior / Regulation</TableCell>
                            <TableCell>5 min</TableCell>
                            <TableCell>Zones of Regulation check-in</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </CardContent>
      </Card>

    </div>
);


const PlaceholderContent = ({ title }: { title: string }) => (
    <div className="max-w-[760px] mx-auto space-y-8 text-lg leading-relaxed text-foreground/90">
      <div className="bg-secondary p-8 rounded-2xl shadow-lg">
        <h3 className="font-headline text-2xl font-bold text-primary mb-4">{title}</h3>
        <p>
          Content for this guide is coming soon. Please check back later.
        </p>
      </div>
    </div>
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
    title: 'The Parent’s Guide to Autism in the Teenage Years',
    subtitle: 'Understanding Adolescence Through a Neurodiversity Lens',
    preview: 'Understanding communication, emotional changes, and school transitions during adolescence.',
    imageId: 'guide-autism-teen',
    content: <AutismInTeenageYearsContent />
  },
  {
    slug: 'newcomer-navigate-services',
    title: 'Newly Arrived in Canada: How to Navigate Services',
    subtitle: 'A Guide for Immigrant Families (With a Focus on Autism & Child Development)',
    preview: 'Step-by-step support for accessing health, education, and community services as a newcomer family.',
    imageId: 'guide-newcomer',
    content: <NewlyArrivedInCanadaContent />
  },
  {
    slug: 'advocate-for-your-child',
    title: 'How to Advocate for Your Child in School',
    subtitle: 'Learn How to Communicate with Teachers, Request Supports, and Understand Your Child’s Rights',
    preview: 'Learn how to communicate with teachers, request supports, and understand your child’s rights.',
    imageId: 'guide-advocacy',
    content: <AdvocateForYourChildContent />
  },
  {
    slug: 'guide-early-signs-autism',
    title: 'Guide to Early Signs of Autism',
    subtitle: 'Recognize developmental differences early to access support, resources, and tailored care for your child.',
    preview: 'Recognize developmental differences early to access support, resources, and tailored care for your child.',
    imageId: 'guide-early-signs',
    content: <GuideToEarlySignsOfAutismContent />
  },
  {
    slug: 'how-to-apply-fscd',
    title: 'How to Apply for FSCD',
    subtitle: 'Step-by-step guidance for families to secure funding and services for children with developmental needs in Alberta.',
    preview: 'Step-by-step guidance for families to secure funding and services for children with developmental needs in Alberta.',
    imageId: 'guide-fscd-application',
    content: <HowToApplyForFSCDContent />
  },
  {
    slug: 'sample-letters',
    title: 'Sample Letters for Schools and Doctors',
    subtitle: 'Templates and examples to communicate your child’s needs effectively with teachers, administrators, and healthcare providers.',
    preview: 'Templates and examples to communicate your child’s needs effectively with teachers, administrators, and healthcare providers.',
    imageId: 'guide-sample-letters',
    content: <SampleLettersContent />
  },
  {
    slug: 'waitlist-preparation',
    title: 'Waitlist Information and Appointment Preparation',
    subtitle: 'Practical tips to manage waitlists, organize appointments, and maximize your child’s access to timely assessments and support.',
    preview: 'Practical tips to manage waitlists, organize appointments, and maximize your child’s access to timely assessments and support.',
    imageId: 'guide-waitlist-prep',
    content: <WaitlistAndAppointmentPrepContent />
  },
  {
    slug: 'understanding-child-rights',
    title: 'Understanding Your Child’s Rights & Access to Services in Canada',
    subtitle: 'What your child is entitled to — healthcare, education, and disability supports — no matter how new you are to the country.',
    preview: 'A guide to your child\'s rights for healthcare, education, and disability support as a newcomer to Canada.',
    imageId: 'guide-rights-services',
    content: <UnderstandingChildRightsContent />
  },
  {
    slug: 'low-cost-supports',
    title: 'Low-Cost & Free Supports While Waiting for Funding',
    subtitle: 'Therapies, programs, and tools you can use right now — without waiting for official funding.',
    preview: 'Discover free and low-cost therapies, programs, and tools available while you wait for funding.',
    imageId: 'guide-low-cost-supports',
    content: <LowCostSupportsContent />
  },
  {
    slug: 'communication-tools-newcomer',
    title: 'Communication Tools for Newcomer Parents',
    subtitle: 'Simple templates to help you talk to doctors, teachers, and service providers with confidence.',
    preview: 'Templates and scripts to help newcomer parents communicate effectively with schools and healthcare providers.',
    imageId: 'guide-communication-tools',
    content: <PlaceholderContent title="Communication Tools for Newcomer Parents" />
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
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <div className="relative z-20 px-4 max-w-4xl mx-auto">
            <h1 className="font-headline text-4xl md:text-6xl font-bold drop-shadow-md text-foreground">{post.title}</h1>
            <p className="mt-2 text-xl md:text-2xl font-semibold text-primary drop-shadow-md">{post.subtitle}</p>
          </div>
        </header>
      )}

      <div className="container mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-secondary border-l-4 border-primary p-3 rounded-lg my-4 shadow-sm flex items-start gap-4">
            <AlertTriangle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-base text-foreground">Disclaimer</h3>
              <p className="text-foreground/80 text-sm">
                This content is for informational purposes only and does not replace professional, medical, or legal advice.
              </p>
            </div>
          </div>
          
          <div className="prose prose-lg max-w-none mx-auto leading-relaxed text-lg not-prose">
            {post.content}
          </div>

          <div className="mt-20 bg-accent text-accent-foreground rounded-lg p-8 text-center shadow-xl">
            <h3 className="font-headline text-3xl font-bold mb-4">Ready to find support?</h3>
            <p className="mb-6 text-lg">HISEN is here to guide your family. Reach out to connect with our network.</p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg">
              <Link href="/#contact">Get Support From HISEN</Link>
            </Button>
          </div>

          <div className="text-center mt-16">
            <Link href="/blog" className="text-primary hover:underline text-lg">
              &larr; Back to All Guides
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
