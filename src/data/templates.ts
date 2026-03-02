import type { EmailRow, GlobalSettings } from '@/types/editor';
import { DEFAULT_GLOBAL_SETTINGS, generateId } from '@/types/editor';

export interface EmailTemplate {
  id: string;
  name: string;
  category: 'branded' | 'yours' | 'inspirational' | 'past';
  previewDescription: string;
  rows: EmailRow[];
  globalSettings: GlobalSettings;
}

export const BRANDED_TEMPLATES: EmailTemplate[] = [
  {
    id: 'announce',
    name: 'Announce',
    category: 'branded',
    previewDescription: 'Announcement template with hero image, heading, and CTA button',
    rows: [
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'logo', content: { src: '', alt: 'Logo', width: 120, align: 'center' } },
        ]],
        settings: { padding: 24, backgroundColor: '#f8f9fa' },
      },
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'image', content: { src: '', alt: 'Hero Image', width: '100%', align: 'center' } },
        ]],
        settings: { padding: 0 },
      },
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'title', content: { text: 'The announcement template', level: 'h1', align: 'center' } },
          { id: generateId(), type: 'text', content: { html: '<p>We have exciting news to share with you! This template is perfect for making important announcements to your audience.</p>', align: 'center' } },
          { id: generateId(), type: 'button', content: { text: 'Learn More', url: '#', bgColor: '#5B2C8E', textColor: '#FFFFFF', borderRadius: 4, align: 'center', width: 'auto', padding: '14px 32px' } },
        ]],
        settings: { padding: 32 },
      },
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'divider', content: { color: '#E0E0E0', thickness: 1, width: '100%', style: 'solid' } },
          { id: generateId(), type: 'social', content: { platforms: ['facebook', 'twitter', 'linkedin', 'instagram'], align: 'center' } },
        ]],
        settings: { padding: 16 },
      },
    ],
    globalSettings: {
      ...DEFAULT_GLOBAL_SETTINGS,
      contentWidth: 600,
      headerBgColor: '#f8f9fa',
    },
  },
  {
    id: 'welcome',
    name: 'Welcome',
    category: 'branded',
    previewDescription: 'Welcome aboard template with featured sections and icons',
    rows: [
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'logo', content: { src: '', alt: 'Logo', width: 120, align: 'center' } },
        ]],
        settings: { padding: 24 },
      },
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'image', content: { src: '', alt: 'Welcome Image', width: '100%', align: 'center' } },
          { id: generateId(), type: 'title', content: { text: 'Welcome aboard', level: 'h1', align: 'center' } },
          { id: generateId(), type: 'text', content: { html: "<p>We're thrilled to have you join our community. Here's why you're in the right place.</p>", align: 'center' } },
        ]],
        settings: { padding: 24 },
      },
      {
        id: generateId(),
        layout: '3-col',
        columns: [
          [
            { id: generateId(), type: 'image', content: { src: '', alt: 'Feature 1', width: '100%', align: 'center' } },
            { id: generateId(), type: 'text', content: { html: '<p><strong>Easy to use</strong><br/>Get started in minutes with our intuitive interface.</p>', align: 'center' } },
          ],
          [
            { id: generateId(), type: 'image', content: { src: '', alt: 'Feature 2', width: '100%', align: 'center' } },
            { id: generateId(), type: 'text', content: { html: '<p><strong>Powerful tools</strong><br/>Everything you need to grow your business.</p>', align: 'center' } },
          ],
          [
            { id: generateId(), type: 'image', content: { src: '', alt: 'Feature 3', width: '100%', align: 'center' } },
            { id: generateId(), type: 'text', content: { html: '<p><strong>Great support</strong><br/>Our team is here to help you every step of the way.</p>', align: 'center' } },
          ],
        ],
        settings: { padding: 16, columnGap: 16 },
      },
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'button', content: { text: 'Get Started', url: '#', bgColor: '#5B2C8E', textColor: '#FFFFFF', borderRadius: 4, align: 'center', width: 'auto', padding: '14px 32px' } },
        ]],
        settings: { padding: 24 },
      },
      {
        id: generateId(),
        layout: '1-col',
        columns: [[
          { id: generateId(), type: 'divider', content: { color: '#E0E0E0', thickness: 1, width: '100%', style: 'solid' } },
          { id: generateId(), type: 'social', content: { platforms: ['facebook', 'twitter', 'linkedin', 'instagram'], align: 'center' } },
        ]],
        settings: { padding: 16 },
      },
    ],
    globalSettings: {
      ...DEFAULT_GLOBAL_SETTINGS,
      contentWidth: 600,
    },
  },
];
