import React from 'react';
import { Star } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeader } from '../layout/SectionHeader';
import { googleReviews, proof, type GoogleReview } from '../../data/proof';

const CARD_COPY = {
  en: { stars: '5 out of 5 stars', source: 'Google review' },
  es: { stars: '5 de 5 estrellas', source: 'Reseña en Google' },
} as const;

/** One verbatim Google review. Caption/aria in the page's language; the quote keeps its own. */
export const ReviewCard: React.FC<{ review: GoogleReview; locale?: 'en' | 'es' }> = ({
  review,
  locale = 'en',
}) => (
  <figure className="bg-white rounded-2xl border border-gray-200 p-8">
    <div className="flex gap-0.5 mb-4" role="img" aria-label={CARD_COPY[locale].stars}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
      ))}
    </div>
    <blockquote lang={review.lang} className="text-gray-800 leading-relaxed mb-6">
      <p>&ldquo;{review.text}&rdquo;</p>
    </blockquote>
    <figcaption className="text-sm text-gray-600">
      <strong className="text-gray-900">{review.author}</strong> · {CARD_COPY[locale].source}
    </figcaption>
  </figure>
);

/** Real Google reviews, verbatim, linked to the profile so anyone can check them. */
export const ReviewsSection: React.FC = () => (
  <section className="py-20 bg-gray-50" aria-labelledby="reviews-heading">
    <Container>
      <SectionHeader
        id="reviews-heading"
        title="What Clients Say on Google"
        subtitle="Word for word, as they wrote them on our Google Business Profile."
      />
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {googleReviews.map((review) => (
          <ReviewCard key={review.author} review={review} />
        ))}
      </div>
      <p className="text-center mt-10">
        <a
          href={proof.google.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 font-semibold hover:text-blue-800"
        >
          {proof.google.rating}★ on Google ({proof.google.reviewCount} reviews) · Read them on Google →
        </a>
      </p>
    </Container>
  </section>
);
