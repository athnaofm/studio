import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const blogPosts = [
  {
    slug: 'first-signs-of-autism',
    title: 'First Signs of Autism',
    preview: 'Early developmental clues parents can look for and when to seek assessment.',
    imageId: 'guide-autism-signs',
    content: 'Full content for "First Signs of Autism" will go here. This page is a placeholder.'
  },
  {
    slug: 'autism-in-teenage-years',
    title: 'Autism in Teenage Years',
    preview: 'Understanding communication, emotional changes, and school transitions during adolescence.',
    imageId: 'guide-autism-teen',
    content: 'Full content for "Autism in Teenage Years" will go here. This page is a placeholder.'
  },
  {
    slug: 'newcomer-navigate-services',
    title: 'Newly Arrived in Canada: How to Navigate Services',
    preview: 'Step-by-step support for accessing health, education, and community services as a newcomer family.',
    imageId: 'guide-newcomer',
    content: 'Full content for "Newly Arrived in Canada" will go here. This page is a placeholder.'
  },
  {
    slug: 'advocate-for-your-child',
    title: 'How to Advocate for Your Child in School',
    preview: 'Learn how to communicate with teachers, request supports, and understand your child’s rights.',
    imageId: 'guide-advocacy',
    content: 'Full content for "How to Advocate for Your Child in School" will go here. This page is a placeholder.'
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
          <Alert variant="destructive" className="mb-8 bg-yellow-100 border-yellow-300 text-yellow-800 [&>svg]:text-yellow-800">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Disclaimer</AlertTitle>
            <AlertDescription>
              This content is for informational purposes only and does not replace professional or legal advice.
            </AlertDescription>
          </Alert>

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
          
          <div className="prose lg:prose-xl max-w-none mx-auto text-foreground/90">
            <p>{post.content}</p>
            {/* More content will be added here later */}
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
