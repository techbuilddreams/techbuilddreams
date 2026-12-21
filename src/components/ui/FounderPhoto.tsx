import React from 'react';
import Image from 'next/image';
import { business } from '../../data/business';

const ALT = {
  en: 'Shender Ramos, founder of Tech Build Dreams, at his desk',
  es: 'Shender Ramos, fundador de Tech Build Dreams, en su escritorio',
} as const;

/**
 * 10×10 copy of the photo, inlined (~1 KB) so the card shows a blurred preview instead
 * of a blank square. Regenerate if the photo changes:
 * sips -z 10 10 -s format jpeg -s formatOptions 40 <photo> --out blur.jpg && base64 -i blur.jpg
 */
const BLUR = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAACqADAAQAAAABAAAACgAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgACgAKAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMACQkJCQkJEAkJEBYQEBAWHhYWFhYeJh4eHh4eJi4mJiYmJiYuLi4uLi4uLjc3Nzc3N0BAQEBASEhISEhISEhISP/bAEMBCwwMEhESHxERH0szKjNLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS//dAAQAAf/aAAwDAQACEQMRAD8Aq3WsKLshbpHXeoZnUbMYOG44JGetbUOsRCFB/aEA+UdUbPT/AHq8cf8A4+JB7t/Ku6t3YW8YBP3R/KocS7n/2Q==';

interface Props {
  locale?: 'en' | 'es';
  /** Set where the photo is above the fold, so it loads first instead of lazily. */
  preload?: boolean;
  /** 'card' = thumbnail in the founder card; 'profile' = the larger one on /about. */
  size?: 'card' | 'profile';
}

const SIZE = {
  card: { sizes: '112px', className: 'w-28 h-28 rounded-2xl object-cover mb-6' },
  profile: { sizes: '160px', className: 'block w-40 h-40 rounded-3xl object-cover mx-auto mb-6 shadow-sm' },
} as const;

/** The founder's real photo, shared by every page that shows it so they can't drift. */
export const FounderPhoto: React.FC<Props> = ({
  locale = 'en',
  preload = false,
  size = 'card',
}) => (
  <Image
    src={business.founder.photo}
    alt={ALT[locale]}
    width={480}
    height={480}
    sizes={SIZE[size].sizes}
    preload={preload}
    fetchPriority={preload ? 'high' : undefined}
    loading={preload ? 'eager' : 'lazy'}
    placeholder="blur"
    blurDataURL={BLUR}
    className={SIZE[size].className}
  />
);
