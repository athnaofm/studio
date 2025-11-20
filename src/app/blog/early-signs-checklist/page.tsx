'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, BrainCircuit, GitBranch, ListChecks, Users } from 'lucide-react';
import Link from 'next/link';

const ChecklistItem = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-start space-x-3">
    <Checkbox id={children?.toString()} className="mt-1" />
    <label
      htmlFor={children?.toString()}
      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
    >
      {children}
    </label>
  </div>
);

export default function EarlySignsChecklistPage() {
  return (
    <div className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="mb-8">
          <Link href="/blog/guide-early-signs-autism" className="text-primary hover:underline flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Guide
          </Link>
        </div>

        <Card className="shadow-lg bg-secondary">
          <CardHeader>
            <CardTitle className="font-headline text-3xl md:text-4xl text-foreground">Early Signs of Autism — Checklist for Families</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/80 mb-6">
              Observe your child in different settings (home, daycare, playground). Check any behaviors that are consistent or concerning. Bring this checklist to your doctor or school meeting.
            </p>

            <div className="space-y-8">
              <section>
                <h3 className="font-headline text-xl text-primary mb-4 flex items-center gap-3"><Users className="w-5 h-5"/>Social Interaction & Communication</h3>
                <div className="space-y-4">
                  <ChecklistItem>Reduced or inconsistent eye contact</ChecklistItem>
                  <ChecklistItem>Limited gestures</ChecklistItem>
                  <ChecklistItem>Less sharing of interests</ChecklistItem>
                  <ChecklistItem>Delayed response to name</ChecklistItem>
                  <ChecklistItem>Delayed babbling (9–12 months)</ChecklistItem>
                  <ChecklistItem>Few or no words by 12–18 months</ChecklistItem>
                  <ChecklistItem>Echolalia</ChecklistItem>
                  <ChecklistItem>Difficulty with imaginative play</ChecklistItem>
                </div>
              </section>

              <section>
                <h3 className="font-headline text-xl text-primary mb-4 flex items-center gap-3"><GitBranch className="w-5 h-5"/>Behavior, Routines & Repetitive Patterns</h3>
                <div className="space-y-4">
                    <ChecklistItem>Need for sameness / distress with small changes</ChecklistItem>
                    <ChecklistItem>Repetitive movements</ChecklistItem>
                    <ChecklistItem>Strong, specific interests</ChecklistItem>
                    <ChecklistItem>Regression or loss of skills</ChecklistItem>
                </div>
              </section>
              
              <section>
                <h3 className="font-headline text-xl text-primary mb-4 flex items-center gap-3"><BrainCircuit className="w-5 h-5"/>Sensory Differences</h3>
                <div className="space-y-4">
                    <ChecklistItem>Overreaction to sounds, textures, lights</ChecklistItem>
                    <ChecklistItem>Underreaction to sensory input</ChecklistItem>
                    <ChecklistItem>Seeks sensory stimulation repeatedly</ChecklistItem>
                </div>
              </section>

              <section>
                <h3 className="font-headline text-xl text-primary mb-4 flex items-center gap-3"><ListChecks className="w-5 h-5"/>Rigidity in Play & Imagination</h3>
                 <div className="space-y-4">
                    <ChecklistItem>Reduced pretend play</ChecklistItem>
                    <ChecklistItem>Prefers organizing over imaginative play</ChecklistItem>
                    <ChecklistItem>Difficulty with transitions in play</ChecklistItem>
                 </div>
              </section>

              <Card className="bg-accent p-4 rounded-lg">
                <CardHeader className="p-0 mb-2">
                  <CardTitle className="text-lg font-bold text-foreground">Supporting Notes</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-2 text-foreground/90">
                    <ChecklistItem>Record behaviors (videos, photos, logs)</ChecklistItem>
                    <ChecklistItem>Track patterns over time</ChecklistItem>
                    <ChecklistItem>Note context (home, daycare, school)</ChecklistItem>
                </CardContent>
              </Card>

              <Card className="bg-accent p-4 rounded-lg">
                <CardHeader className="p-0 mb-2">
                  <CardTitle className="text-lg font-bold text-foreground">Action Steps</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-2 text-foreground/90">
                    <ChecklistItem>Share with pediatrician or family doctor</ChecklistItem>
                    <ChecklistItem>Request developmental referrals (autism, speech, OT)</ChecklistItem>
                    <ChecklistItem>Ask for Spanish interpretation</ChecklistItem>
                    <ChecklistItem>Contact HISEN for support</ChecklistItem>
                </CardContent>
              </Card>

              <div className="mt-6 bg-muted border-l-4 border-primary p-4 rounded-lg italic text-foreground/80">
                <p><span className="font-bold text-primary">Family Tip:</span> Early identification helps families access FSCD, school support plans, therapy, and community programs faster.</p>
              </div>

            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
