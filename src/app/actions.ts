'use server';

import { generateInitialFAQ } from '@/ai/flows/generate-initial-faq';

export async function getFaqs() {
  const faqData = await generateInitialFAQ({
    organizationName: 'HISEN – Hispanic Inclusion & Support Network Society',
    organizationDescription:
      'HISEN is a nonprofit organization that accompanies, guides, and strengthens Hispanic families in Alberta, providing culturally and linguistically accessible support so they can navigate with dignity through the systems of health, education, community services, and family development support.',
    services: [
      'Support Line',
      'Comprehensive Family Support',
      'Neurodiversity & Child Development',
      'Education & School Support',
      'Family Health & Well-being',
      'Community Integration',
    ],
  });
  return faqData.faqItems;
}
