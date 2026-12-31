'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, Eye, EyeOff, Image as ImageIcon, Monitor, Plus, Save, Smartphone, Tablet, Trash2, Upload, X } from 'lucide-react';
import type {
  CmsEvent,
  EventCredibilityConfig,
  EventCredibilityStatItem,
  EventCtaBannerConfig,
  EventHeroConfig,
  EventHighlightCardConfig,
  EventHighlightsConfig,
  EventIntroConfig,
  EventIntroCtaConfig,
  EventIntroHeadingConfig,
  EventIntroImageConfig,
  EventIntroLayoutConfig,
  EventIntroParagraphItem,
  EventMeetUsConfig,
  EventRecognitionItem,
  EventRecognitionsConfig,
  EventShowcasingConfig,
  EventShowcasingServiceImageConfig,
  EventShowcasingServiceItem,
  EventStatus,
  HeroImageConfig,
} from '@/lib/cms/types';
import { EventPageView } from '@/components/cms/EventPageView';

const TIMEZONES = [
  'UTC',
  'Europe/Madrid',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Kolkata',
  'Asia/Dubai',
  'Asia/Singapore',
];

export function EventSplitEditor({ initial }: { initial: CmsEvent }) {
  const [event, setEvent] = useState<CmsEvent>(initial);
  const [tab, setTab] = useState<'hero' | 'intro' | 'about' | 'highlights' | 'showcasing' | 'cta_banner' | 'meet_us' | 'credibility' | 'recognitions' | 'details' | 'sections' | 'media' | 'seo'>('hero');
  const [introPanel, setIntroPanel] = useState<'image' | 'heading' | 'description' | 'cta' | 'layout'>('image');
  const [aboutPanel, setAboutPanel] = useState<'image' | 'heading' | 'description' | 'cta' | 'layout'>('image');
  const [highlightsPanel, setHighlightsPanel] = useState<'header' | 'cards' | 'layout'>('header');
  const [showcasingPanel, setShowcasingPanel] = useState<'header' | 'services' | 'layout'>('services');
  const [ctaBannerPanel, setCtaBannerPanel] = useState<'content' | 'illustration' | 'background'>('content');
  const [credPanel, setCredPanel] = useState<'intro' | 'stats' | 'layout'>('stats');
  const [recPanel, setRecPanel] = useState<'header' | 'items' | 'layout'>('items');
  const [selectedIntroTarget, setSelectedIntroTarget] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [mediaLibraryTarget, setMediaLibraryTarget] = useState<'leftImage' | 'rightImage' | 'introImage' | 'aboutImage' | 'ctaBannerImage' | 'credIcon' | `showcasing:${string}` | `recItem:${string}` | null>(null);
  const [mediaItems, setMediaItems] = useState<Array<{ filename: string; url: string }>>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);

  function notify(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice((c) => (c === msg ? null : c)), 3000);
  }

  async function save(nextStatus?: EventStatus) {
    setSaving(true);
    try {
      const payload = nextStatus ? { ...event, status: nextStatus } : event;
      const res = await fetch(`/api/cms/events/${event.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok && json.item) {
        setEvent(json.item);
        notify(nextStatus === 'PUBLISHED' ? 'Event published!' : `Saved (${json.item.status})`);
      } else {
        notify(json?.error || 'Save failed');
      }
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(file: File, onUrl: (url: string) => void) {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/cms/media', { method: 'POST', body: fd });
    const json = await res.json();
    if (res.ok && json.url) {
      onUrl(json.url);
      notify('Image uploaded');
    } else {
      notify(json?.error || 'Upload failed');
    }
  }

  async function openMediaLibrary(target: 'leftImage' | 'rightImage' | 'introImage' | 'aboutImage' | 'ctaBannerImage' | 'credIcon' | `showcasing:${string}` | `recItem:${string}`) {
    setMediaLibraryTarget(target);
    setLoadingMedia(true);
    try {
      const res = await fetch('/api/cms/media');
      const json = await res.json();
      if (res.ok && Array.isArray(json.items)) {
        setMediaItems(json.items);
      }
    } finally {
      setLoadingMedia(false);
    }
  }

  function updateHero(patch: Partial<EventHeroConfig>) {
    setEvent((prev) => ({ ...prev, heroConfig: { ...prev.heroConfig, ...patch } }));
  }

  function updateHeroImage(side: 'leftImage' | 'rightImage', patch: Partial<HeroImageConfig>) {
    setEvent((prev) => ({
      ...prev,
      heroConfig: {
        ...prev.heroConfig,
        [side]: { ...prev.heroConfig[side], ...patch },
      },
    }));
  }

  function updateCountdown(patch: Partial<EventHeroConfig['countdown']>) {
    setEvent((prev) => ({
      ...prev,
      heroConfig: {
        ...prev.heroConfig,
        countdown: { ...prev.heroConfig.countdown, ...patch },
      },
    }));
  }

  function updateSplit(key: 'introConfig' | 'aboutConfig', patch: Partial<EventIntroConfig>) {
    setEvent((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  }

  function updateSplitImage(key: 'introConfig' | 'aboutConfig', patch: Partial<EventIntroImageConfig>) {
    setEvent((prev) => ({
      ...prev,
      [key]: { ...prev[key], image: { ...prev[key].image, ...patch } },
    }));
  }

  function updateSplitHeading(key: 'introConfig' | 'aboutConfig', patch: Partial<EventIntroHeadingConfig>) {
    setEvent((prev) => ({
      ...prev,
      [key]: { ...prev[key], heading: { ...prev[key].heading, ...patch } },
    }));
  }

  function updateSplitParagraph(key: 'introConfig' | 'aboutConfig', id: string, patch: Partial<EventIntroParagraphItem>) {
    setEvent((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        paragraphs: prev[key].paragraphs.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      },
    }));
  }

  function moveSplitParagraph(key: 'introConfig' | 'aboutConfig', idx: number, dir: -1 | 1) {
    const target = idx + dir;
    const list = event[key].paragraphs;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateSplit(key, { paragraphs: next });
  }

  function updateSplitCta(key: 'introConfig' | 'aboutConfig', patch: Partial<EventIntroCtaConfig>) {
    setEvent((prev) => ({
      ...prev,
      [key]: { ...prev[key], cta: { ...prev[key].cta, ...patch } },
    }));
  }

  function updateSplitLayout(key: 'introConfig' | 'aboutConfig', patch: Partial<EventIntroLayoutConfig>) {
    setEvent((prev) => ({
      ...prev,
      [key]: { ...prev[key], layout: { ...prev[key].layout, ...patch } },
    }));
  }

  function handleSelectIntroTarget(target: string) {
    setSelectedIntroTarget(target);
    const [prefix, ...rest] = target.split(':');
    const sub = rest.join(':');
    if (prefix === 'highlights') {
      setTab('highlights');
      if (sub === 'header' || sub === 'subtitle') setHighlightsPanel('header');
      else if (sub.startsWith('card:')) setHighlightsPanel('cards');
      else if (sub === 'layout') setHighlightsPanel('layout');
      return;
    }
    if (prefix === 'showcasing') {
      setTab('showcasing');
      if (sub === 'header' || sub === 'subtitle') setShowcasingPanel('header');
      else if (sub.startsWith('item:')) setShowcasingPanel('services');
      else if (sub === 'layout') setShowcasingPanel('layout');
      return;
    }
    if (prefix === 'cta_banner') {
      setTab('cta_banner');
      if (sub === 'heading' || sub === 'description' || sub === 'cta') setCtaBannerPanel('content');
      else if (sub === 'image') setCtaBannerPanel('illustration');
      else if (sub === 'layout') setCtaBannerPanel('background');
      return;
    }
    if (prefix === 'meet_us') {
      setTab('meet_us');
      return;
    }
    if (prefix === 'credibility') {
      setTab('credibility');
      if (sub === 'intro') setCredPanel('intro');
      else if (sub.startsWith('stat:')) setCredPanel('stats');
      return;
    }
    if (prefix === 'recognitions') {
      setTab('recognitions');
      if (sub === 'header') setRecPanel('header');
      else if (sub.startsWith('item:')) setRecPanel('items');
      return;
    }
    const setPanel = prefix === 'about' ? setAboutPanel : setIntroPanel;
    setTab(prefix === 'about' ? 'about' : 'intro');
    if (sub === 'image') setPanel('image');
    else if (sub === 'heading') setPanel('heading');
    else if (sub.startsWith('para:')) setPanel('description');
    else if (sub === 'cta') setPanel('cta');
    else if (sub === 'layout') setPanel('layout');
  }

  function updateHighlights(patch: Partial<EventHighlightsConfig>) {
    setEvent((prev) => ({ ...prev, highlightsConfig: { ...prev.highlightsConfig, ...patch } }));
  }

  function updateHighlightsHeader(patch: Partial<EventHighlightsConfig['header']>) {
    setEvent((prev) => ({
      ...prev,
      highlightsConfig: { ...prev.highlightsConfig, header: { ...prev.highlightsConfig.header, ...patch } },
    }));
  }

  function updateHighlightsLayout(patch: Partial<EventHighlightsConfig['layout']>) {
    setEvent((prev) => ({
      ...prev,
      highlightsConfig: { ...prev.highlightsConfig, layout: { ...prev.highlightsConfig.layout, ...patch } },
    }));
  }

  function updateHighlightCard(id: string, patch: Partial<EventHighlightCardConfig>) {
    setEvent((prev) => ({
      ...prev,
      highlightsConfig: {
        ...prev.highlightsConfig,
        cards: prev.highlightsConfig.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      },
    }));
  }

  function moveHighlightCard(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    const list = event.highlightsConfig.cards;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateHighlights({ cards: next });
  }

  function duplicateHighlightCard(card: EventHighlightCardConfig) {
    updateHighlights({
      cards: [
        ...event.highlightsConfig.cards,
        { ...card, id: `hl_${Date.now()}`, title: `${card.title} (Copy)` },
      ],
    });
  }

  function updateShowcasing(patch: Partial<EventShowcasingConfig>) {
    setEvent((prev) => ({ ...prev, showcasingConfig: { ...prev.showcasingConfig, ...patch } }));
  }

  function updateShowcasingHeader(patch: Partial<EventShowcasingConfig['header']>) {
    setEvent((prev) => ({
      ...prev,
      showcasingConfig: { ...prev.showcasingConfig, header: { ...prev.showcasingConfig.header, ...patch } },
    }));
  }

  function updateShowcasingList(patch: Partial<EventShowcasingConfig['list']>) {
    setEvent((prev) => ({
      ...prev,
      showcasingConfig: { ...prev.showcasingConfig, list: { ...prev.showcasingConfig.list, ...patch } },
    }));
  }

  function updateShowcasingLayout(patch: Partial<EventShowcasingConfig['layout']>) {
    setEvent((prev) => ({
      ...prev,
      showcasingConfig: { ...prev.showcasingConfig, layout: { ...prev.showcasingConfig.layout, ...patch } },
    }));
  }

  function updateShowcasingItem(id: string, patch: Partial<EventShowcasingServiceItem>) {
    setEvent((prev) => ({
      ...prev,
      showcasingConfig: {
        ...prev.showcasingConfig,
        items: prev.showcasingConfig.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      },
    }));
  }

  function updateShowcasingItemImage(id: string, patch: Partial<EventShowcasingServiceImageConfig>) {
    setEvent((prev) => ({
      ...prev,
      showcasingConfig: {
        ...prev.showcasingConfig,
        items: prev.showcasingConfig.items.map((item) =>
          item.id === id ? { ...item, image: { ...item.image, ...patch } } : item
        ),
      },
    }));
  }

  function moveShowcasingItem(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    const list = event.showcasingConfig.items;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateShowcasing({ items: next });
  }

  function duplicateShowcasingItem(item: EventShowcasingServiceItem) {
    updateShowcasing({
      items: [
        ...event.showcasingConfig.items,
        { ...item, id: `sc_${Date.now()}`, title: `${item.title} (Copy)`, image: { ...item.image } },
      ],
    });
  }

  function updateCtaBanner(patch: Partial<EventCtaBannerConfig>) {
    setEvent((prev) => ({ ...prev, ctaBannerConfig: { ...prev.ctaBannerConfig, ...patch } }));
  }

  function updateCtaBannerCta(patch: Partial<EventCtaBannerConfig['cta']>) {
    setEvent((prev) => ({
      ...prev,
      ctaBannerConfig: { ...prev.ctaBannerConfig, cta: { ...prev.ctaBannerConfig.cta, ...patch } },
    }));
  }

  function updateCtaBannerImage(patch: Partial<EventCtaBannerConfig['image']>) {
    setEvent((prev) => ({
      ...prev,
      ctaBannerConfig: { ...prev.ctaBannerConfig, image: { ...prev.ctaBannerConfig.image, ...patch } },
    }));
  }

  function updateCtaBannerBg(patch: Partial<EventCtaBannerConfig['background']>) {
    setEvent((prev) => ({
      ...prev,
      ctaBannerConfig: { ...prev.ctaBannerConfig, background: { ...prev.ctaBannerConfig.background, ...patch } },
    }));
  }

  function updateCtaBannerLayout(patch: Partial<EventCtaBannerConfig['layout']>) {
    setEvent((prev) => ({
      ...prev,
      ctaBannerConfig: { ...prev.ctaBannerConfig, layout: { ...prev.ctaBannerConfig.layout, ...patch } },
    }));
  }

  function updateMeetUs(patch: Partial<EventMeetUsConfig>) {
    setEvent((prev) => ({ ...prev, meetUsConfig: { ...prev.meetUsConfig, ...patch } }));
  }

  function updateMeetUsCta(patch: Partial<EventIntroCtaConfig>) {
    setEvent((prev) => ({
      ...prev,
      meetUsConfig: { ...prev.meetUsConfig, cta: { ...prev.meetUsConfig.cta, ...patch } },
    }));
  }

  function updateCredibility(patch: Partial<EventCredibilityConfig>) {
    setEvent((prev) => ({ ...prev, credibilityConfig: { ...prev.credibilityConfig, ...patch } }));
  }

  function updateCredStat(id: string, patch: Partial<EventCredibilityStatItem>) {
    setEvent((prev) => ({
      ...prev,
      credibilityConfig: {
        ...prev.credibilityConfig,
        stats: prev.credibilityConfig.stats.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      },
    }));
  }

  function moveCredStat(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    const list = event.credibilityConfig.stats;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateCredibility({ stats: next });
  }

  function updateRecognitions(patch: Partial<EventRecognitionsConfig>) {
    setEvent((prev) => ({ ...prev, recognitionsConfig: { ...prev.recognitionsConfig, ...patch } }));
  }

  function updateRecognitionItem(id: string, patch: Partial<EventRecognitionItem>) {
    setEvent((prev) => ({
      ...prev,
      recognitionsConfig: {
        ...prev.recognitionsConfig,
        items: prev.recognitionsConfig.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      },
    }));
  }

  function moveRecognitionItem(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    const list = event.recognitionsConfig.items;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateRecognitions({ items: next });
  }

  function renderHeroImageControls(side: 'leftImage' | 'rightImage', title: string) {
    const img = event.heroConfig[side];

    return (
      <div style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '12px', background: '#F8FAFC', display: 'grid', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '12px', color: '#0F172A' }}>{title}</strong>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
            <input type="checkbox" checked={img.visible} onChange={(e) => updateHeroImage(side, { visible: e.target.checked })} />
            Visible
          </label>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {img.url ? (
            <img src={img.url} alt={img.alt || title} style={{ width: '56px', height: '56px', objectFit: img.fit, borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
          ) : (
            <div style={{ width: '56px', height: '56px', borderRadius: '8px', border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8', fontSize: '10px', background: '#FFFFFF' }}>
              Empty
            </div>
          )}
          <label style={{ padding: '6px 10px', borderRadius: '7px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Upload size={12} /> {img.url ? 'Replace' : 'Upload'}
            <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateHeroImage(side, { url }))} />
          </label>
          <button type="button" onClick={() => openMediaLibrary(side)} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#334155', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <ImageIcon size={12} /> Library
          </button>
          {img.url && (
            <button type="button" onClick={() => updateHeroImage(side, { url: '' })} style={{ padding: '6px 9px', borderRadius: '7px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
              <Trash2 size={12} /> Remove
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Width (px)</label>
            <input type="number" min={60} max={360} value={img.width} onChange={(e) => updateHeroImage(side, { width: Number(e.target.value) || 180 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Height (px)</label>
            <input type="number" min={60} max={360} value={img.height} onChange={(e) => updateHeroImage(side, { height: Number(e.target.value) || 180 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Pos X (px)</label>
            <input type="number" min={-200} max={200} value={img.posX} onChange={(e) => updateHeroImage(side, { posX: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Pos Y (px)</label>
            <input type="number" min={-200} max={200} value={img.posY} onChange={(e) => updateHeroImage(side, { posY: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Rotation (deg)</label>
            <input type="number" min={-45} max={45} value={img.rotate} onChange={(e) => updateHeroImage(side, { rotate: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Radius (px)</label>
            <input type="number" min={0} max={100} value={img.borderRadius} onChange={(e) => updateHeroImage(side, { borderRadius: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Object Fit</label>
            <select value={img.fit} onChange={(e) => updateHeroImage(side, { fit: e.target.value as HeroImageConfig['fit'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
              <option value="cover">Cover</option>
              <option value="contain">Contain</option>
              <option value="fill">Fill</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Crop Zoom ({img.cropZoom}x)</label>
            <input type="range" min={1} max={2.5} step={0.05} value={img.cropZoom} onChange={(e) => updateHeroImage(side, { cropZoom: Number(e.target.value) })} style={{ width: '100%', marginTop: '8px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Crop X ({img.cropX}%)</label>
            <input type="range" min={0} max={100} value={img.cropX} onChange={(e) => updateHeroImage(side, { cropX: Number(e.target.value) })} style={{ width: '100%', marginTop: '8px' }} />
          </div>
          <div>
            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Crop Y ({img.cropY}%)</label>
            <input type="range" min={0} max={100} value={img.cropY} onChange={(e) => updateHeroImage(side, { cropY: Number(e.target.value) })} style={{ width: '100%', marginTop: '8px' }} />
          </div>
        </div>
      </div>
    );
  }

  function moveSection(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= event.sections.length) return;
    const next = [...event.sections];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setEvent({ ...event, sections: next });
  }

  function renderSplitShowcasePanel(
    configKey: 'introConfig' | 'aboutConfig',
    activePanel: 'image' | 'heading' | 'description' | 'cta' | 'layout',
    setActivePanel: (p: 'image' | 'heading' | 'description' | 'cta' | 'layout') => void,
    prefix: 'intro' | 'about',
    title: string,
    mediaTarget: 'introImage' | 'aboutImage'
  ) {
    const cfg = event[configKey];
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>{title}</strong>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
            <input type="checkbox" checked={cfg.visible} onChange={(e) => updateSplit(configKey, { visible: e.target.checked })} />
            Visible
          </label>
        </div>

        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
          {([
            ['image', 'Image'],
            ['heading', 'Heading'],
            ['description', 'Description'],
            ['cta', 'CTA'],
            ['layout', 'Layout'],
          ] as const).map(([pk, plabel]) => (
            <button
              key={pk}
              type="button"
              onClick={() => {
                setActivePanel(pk);
                setSelectedIntroTarget(pk === 'description' ? null : `${prefix}:${pk}`);
              }}
              style={{
                flex: 1,
                padding: '6px 8px',
                borderRadius: '6px',
                border: 'none',
                background: activePanel === pk ? '#1582C6' : 'transparent',
                color: activePanel === pk ? '#FFFFFF' : '#475569',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {plabel}
            </button>
          ))}
        </div>

        {activePanel === 'image' && (
          <div style={{ display: 'grid', gap: '10px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {cfg.image.url ? (
                <img src={cfg.image.url} alt={cfg.image.alt || event.name} style={{ width: '64px', height: '48px', objectFit: cfg.image.fit, borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
              ) : (
                <div style={{ width: '64px', height: '48px', borderRadius: '6px', border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#94A3B8', background: '#FFFFFF' }}>No Image</div>
              )}
              <label style={{ padding: '6px 10px', borderRadius: '7px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Upload size={12} /> {cfg.image.url ? 'Replace' : 'Upload'}
                <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateSplitImage(configKey, { url }))} />
              </label>
              <button type="button" onClick={() => openMediaLibrary(mediaTarget)} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#334155', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <ImageIcon size={12} /> Library
              </button>
              {cfg.image.url && (
                <button type="button" onClick={() => updateSplitImage(configKey, { url: '' })} style={{ padding: '6px 9px', borderRadius: '7px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                  <Trash2 size={12} /> Remove
                </button>
              )}
            </div>
            <div>
              <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alt Text</label>
              <input value={cfg.image.alt} onChange={(e) => updateSplitImage(configKey, { alt: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Width (%)</label>
                <input type="number" min={30} max={70} value={cfg.image.widthPercent} onChange={(e) => updateSplitImage(configKey, { widthPercent: Number(e.target.value) || 52 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Height (px)</label>
                <input type="number" min={220} max={800} value={cfg.image.heightPx} onChange={(e) => updateSplitImage(configKey, { heightPx: Number(e.target.value) || 540 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Aspect Ratio</label>
                <select value={cfg.image.aspectRatio} onChange={(e) => updateSplitImage(configKey, { aspectRatio: e.target.value as EventIntroImageConfig['aspectRatio'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="auto">Auto (Height px)</option>
                  <option value="4/3">4:3</option>
                  <option value="16/9">16:9</option>
                  <option value="1/1">1:1</option>
                  <option value="3/4">3:4</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Object Fit</label>
                <select value={cfg.image.fit} onChange={(e) => updateSplitImage(configKey, { fit: e.target.value as EventIntroImageConfig['fit'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="cover">Cover</option>
                  <option value="contain">Contain</option>
                  <option value="fill">Fill</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Radius (px)</label>
                <input type="number" min={0} max={48} value={cfg.image.borderRadius} onChange={(e) => updateSplitImage(configKey, { borderRadius: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alignment</label>
                <select value={cfg.image.align} onChange={(e) => updateSplitImage(configKey, { align: e.target.value as EventIntroImageConfig['align'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Zoom ({cfg.image.cropZoom}x)</label>
                <input type="range" min={1} max={2.5} step={0.05} value={cfg.image.cropZoom} onChange={(e) => updateSplitImage(configKey, { cropZoom: Number(e.target.value) })} style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Focal X ({cfg.image.cropX}%)</label>
                <input type="range" min={0} max={100} value={cfg.image.cropX} onChange={(e) => updateSplitImage(configKey, { cropX: Number(e.target.value) })} style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Focal Y ({cfg.image.cropY}%)</label>
                <input type="range" min={0} max={100} value={cfg.image.cropY} onChange={(e) => updateSplitImage(configKey, { cropY: Number(e.target.value) })} style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        )}

        {activePanel === 'heading' && (
          <div style={{ display: 'grid', gap: '10px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
            <div>
              <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Text</label>
              <textarea rows={2} value={cfg.heading.text} onChange={(e) => updateSplitHeading(configKey, { text: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '13px', fontWeight: 600 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Family</label>
                <select value={cfg.heading.fontFamily} onChange={(e) => updateSplitHeading(configKey, { fontFamily: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="inherit">Site Default (Inter)</option>
                  <option value="var(--font-inter, Inter, sans-serif)">Inter</option>
                  <option value="Georgia, serif">Serif (Georgia)</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Size (px)</label>
                <input type="number" min={20} max={64} value={cfg.heading.fontSize} onChange={(e) => updateSplitHeading(configKey, { fontSize: Number(e.target.value) || 38 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Weight</label>
                <select value={cfg.heading.fontWeight} onChange={(e) => updateSplitHeading(configKey, { fontWeight: e.target.value as EventIntroHeadingConfig['fontWeight'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="500">500</option>
                  <option value="600">600</option>
                  <option value="700">700</option>
                  <option value="800">800</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Line Height</label>
                <input type="number" min={0.9} max={2} step={0.05} value={cfg.heading.lineHeight} onChange={(e) => updateSplitHeading(configKey, { lineHeight: Number(e.target.value) || 1.2 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Letter Spacing (px)</label>
                <input type="number" min={-3} max={6} step={0.1} value={cfg.heading.letterSpacing} onChange={(e) => updateSplitHeading(configKey, { letterSpacing: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Max Width (px)</label>
                <input type="number" min={260} max={900} value={cfg.heading.maxWidthPx} onChange={(e) => updateSplitHeading(configKey, { maxWidthPx: Number(e.target.value) || 560 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alignment</label>
                <select value={cfg.heading.align} onChange={(e) => updateSplitHeading(configKey, { align: e.target.value as EventIntroHeadingConfig['align'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Text Color</label>
                <input type="color" value={cfg.heading.color} onChange={(e) => updateSplitHeading(configKey, { color: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
              </div>
            </div>
          </div>
        )}

        {activePanel === 'description' && (
          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#64748B' }}>Supports **bold**, *italic*, [link](url)</span>
              <button
                type="button"
                onClick={() =>
                  updateSplit(configKey, {
                    paragraphs: [
                      ...cfg.paragraphs,
                      {
                        id: `${prefix}_p_${Date.now()}`,
                        text: 'Add event details here.',
                        fontSize: 17,
                        fontWeight: '400',
                        lineHeight: 1.65,
                        color: '#475569',
                        align: 'left',
                      },
                    ],
                  })
                }
                style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Plus size={12} /> Add Paragraph
              </button>
            </div>
            {cfg.paragraphs.map((p, idx) => (
              <div key={p.id} style={{ border: selectedIntroTarget === `${prefix}:para:${p.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '8px', padding: '10px', background: '#F8FAFC', display: 'grid', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '11px', color: '#334155' }}>Paragraph {idx + 1}</strong>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button type="button" onClick={() => moveSplitParagraph(configKey, idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={13} /></button>
                    <button type="button" onClick={() => moveSplitParagraph(configKey, idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={13} /></button>
                    {cfg.paragraphs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => updateSplit(configKey, { paragraphs: cfg.paragraphs.filter((item) => item.id !== p.id) })}
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
                <textarea rows={3} value={p.text} onChange={(e) => updateSplitParagraph(configKey, p.id, { text: e.target.value })} style={{ width: '100%', padding: '7px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Size (px)</label>
                    <input type="number" min={12} max={28} value={p.fontSize} onChange={(e) => updateSplitParagraph(configKey, p.id, { fontSize: Number(e.target.value) || 17 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Weight</label>
                    <select value={p.fontWeight} onChange={(e) => updateSplitParagraph(configKey, p.id, { fontWeight: e.target.value as EventIntroParagraphItem['fontWeight'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                      <option value="400">400</option>
                      <option value="500">500</option>
                      <option value="600">600</option>
                      <option value="700">700</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Line Height</label>
                    <input type="number" min={1} max={2.4} step={0.05} value={p.lineHeight} onChange={(e) => updateSplitParagraph(configKey, p.id, { lineHeight: Number(e.target.value) || 1.65 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Alignment</label>
                    <select value={p.align} onChange={(e) => updateSplitParagraph(configKey, p.id, { align: e.target.value as EventIntroParagraphItem['align'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Color</label>
                    <input type="color" value={p.color} onChange={(e) => updateSplitParagraph(configKey, p.id, { color: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activePanel === 'cta' && (
          <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
            <div>
              <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Button Label</label>
              <input value={cfg.cta.label} onChange={(e) => updateSplitCta(configKey, { label: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
            </div>
            <div>
              <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Destination URL</label>
              <input value={cfg.cta.url} onChange={(e) => updateSplitCta(configKey, { url: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Link Type</label>
                <select value={cfg.cta.linkType} onChange={(e) => updateSplitCta(configKey, { linkType: e.target.value as 'internal' | 'external' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="internal">Internal</option>
                  <option value="external">External</option>
                </select>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, paddingTop: '18px', cursor: 'pointer' }}>
                <input type="checkbox" checked={cfg.cta.openInNewTab} onChange={(e) => updateSplitCta(configKey, { openInNewTab: e.target.checked })} />
                Open in New Tab
              </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Background Color</label>
                <input type="color" value={cfg.cta.bgColor} onChange={(e) => updateSplitCta(configKey, { bgColor: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Text Color</label>
                <input type="color" value={cfg.cta.textColor} onChange={(e) => updateSplitCta(configKey, { textColor: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Size (px)</label>
                <input type="number" min={12} max={24} value={cfg.cta.fontSize} onChange={(e) => updateSplitCta(configKey, { fontSize: Number(e.target.value) || 15 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Weight</label>
                <select value={cfg.cta.fontWeight} onChange={(e) => updateSplitCta(configKey, { fontWeight: e.target.value as EventIntroCtaConfig['fontWeight'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="500">500</option>
                  <option value="600">600</option>
                  <option value="700">700</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Padding X (px)</label>
                <input type="number" min={10} max={48} value={cfg.cta.paddingX} onChange={(e) => updateSplitCta(configKey, { paddingX: Number(e.target.value) || 24 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Padding Y (px)</label>
                <input type="number" min={6} max={28} value={cfg.cta.paddingY} onChange={(e) => updateSplitCta(configKey, { paddingY: Number(e.target.value) || 13 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Radius (px)</label>
                <input type="number" min={0} max={9999} value={cfg.cta.borderRadius} onChange={(e) => updateSplitCta(configKey, { borderRadius: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Width</label>
                <select value={cfg.cta.width} onChange={(e) => updateSplitCta(configKey, { width: e.target.value as 'auto' | 'full' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="auto">Auto</option>
                  <option value="full">Full Width</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alignment</label>
                <select value={cfg.cta.align} onChange={(e) => updateSplitCta(configKey, { align: e.target.value as EventIntroCtaConfig['align'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, paddingTop: '18px', cursor: 'pointer' }}>
                <input type="checkbox" checked={cfg.cta.showIcon} onChange={(e) => updateSplitCta(configKey, { showIcon: e.target.checked })} />
                Show Icon
              </label>
            </div>
            {cfg.cta.showIcon && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>
                  <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Icon</label>
                  <select value={cfg.cta.icon} onChange={(e) => updateSplitCta(configKey, { icon: e.target.value as EventIntroCtaConfig['icon'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                    <option value="arrow-up-right">Arrow Up-Right</option>
                    <option value="arrow-right">Arrow Right</option>
                    <option value="calendar">Calendar</option>
                    <option value="external-link">External Link</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Icon Position</label>
                  <select value={cfg.cta.iconPosition} onChange={(e) => updateSplitCta(configKey, { iconPosition: e.target.value as 'left' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                    <option value="right">Right</option>
                    <option value="left">Left</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}

        {activePanel === 'layout' && (
          <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Image Position</label>
                <select value={cfg.layout.imagePosition} onChange={(e) => updateSplitLayout(configKey, { imagePosition: e.target.value as 'left' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Panel Background</label>
                <input type="color" value={cfg.layout.panelBackground} onChange={(e) => updateSplitLayout(configKey, { panelBackground: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Overlap (px)</label>
                <input type="number" min={0} max={220} value={cfg.layout.overlapPx} onChange={(e) => updateSplitLayout(configKey, { overlapPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Panel Padding (px)</label>
                <input type="number" min={16} max={96} value={cfg.layout.panelPaddingPx} onChange={(e) => updateSplitLayout(configKey, { panelPaddingPx: Number(e.target.value) || 52 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Content Width (%)</label>
                <input type="number" min={35} max={80} value={cfg.layout.contentWidthPercent} onChange={(e) => updateSplitLayout(configKey, { contentWidthPercent: Number(e.target.value) || 56 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Vertical Align</label>
                <select value={cfg.layout.verticalAlign} onChange={(e) => updateSplitLayout(configKey, { verticalAlign: e.target.value as EventIntroLayoutConfig['verticalAlign'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                  <option value="start">Top</option>
                  <option value="center">Center</option>
                  <option value="end">Bottom</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Top Spacing (px)</label>
                <input type="number" min={0} max={180} value={cfg.layout.paddingTopPx} onChange={(e) => updateSplitLayout(configKey, { paddingTopPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Bottom Spacing (px)</label>
                <input type="number" min={0} max={180} value={cfg.layout.paddingBottomPx} onChange={(e) => updateSplitLayout(configKey, { paddingBottomPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#F1F5F9', fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
      <header style={{ height: '56px', background: '#0F172A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/admin/events" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={15} /> Events
          </Link>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>{event.name}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '9999px', background: event.status === 'PUBLISHED' ? '#059669' : event.status === 'CANCELLED' ? '#DC2626' : '#334155' }}>
            {event.status}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" onClick={() => setPreviewMode('desktop')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'desktop' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }} title="Desktop Preview">
            <Monitor size={14} />
          </button>
          <button type="button" onClick={() => setPreviewMode('tablet')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'tablet' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }} title="Tablet Preview">
            <Tablet size={14} />
          </button>
          <button type="button" onClick={() => setPreviewMode('mobile')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'mobile' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }} title="Mobile Preview">
            <Smartphone size={14} />
          </button>
          {(event.status === 'PUBLISHED' || event.status === 'CANCELLED') && (
            <Link href={`/events/${event.slug}`} target="_blank" style={{ padding: '7px 12px', borderRadius: '7px', border: '1px solid #334155', color: '#7DD3FC', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ExternalLink size={13} /> View Live
            </Link>
          )}
          <button type="button" onClick={() => save()} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={() => save(event.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED')} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: event.status === 'PUBLISHED' ? '#475569' : '#059669', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
            {event.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '480px 1fr', flex: 1, minHeight: 0 }}>
        <aside style={{ background: '#FFFFFF', borderRight: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
            {([
              ['hero', 'Hero'],
              ['intro', 'Intro'],
              ['about', 'About'],
              ['highlights', 'Highlights'],
              ['showcasing', 'Showcasing'],
              ['cta_banner', 'CTA Banner'],
              ['meet_us', 'Meet Us'],
              ['credibility', 'Credibility'],
              ['recognitions', 'Recognitions'],
              ['details', 'Details'],
              ['sections', 'Sections'],
              ['media', 'Media'],
              ['seo', 'SEO'],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                style={{ flex: 1, padding: '10px 6px', border: 'none', borderBottom: tab === k ? '2px solid #1582C6' : '2px solid transparent', background: tab === k ? '#FFFFFF' : 'transparent', color: tab === k ? '#1582C6' : '#64748B', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tab === 'hero' && (
              <>
                <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Hero Content</strong>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Hero Label</label>
                  <input value={event.heroConfig.heroLabel} onChange={(e) => updateHero({ heroLabel: e.target.value })} placeholder="Upcoming Event" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Heading Prefix</label>
                    <input value={event.heroConfig.headingPrefix} onChange={(e) => updateHero({ headingPrefix: e.target.value })} placeholder="Webkorps at" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Highlighted Text</label>
                    <input value={event.heroConfig.highlightedText} onChange={(e) => updateHero({ highlightedText: e.target.value })} placeholder="MWC Barcelona 2027" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Subtitle</label>
                  <textarea rows={2} value={event.subtitle} onChange={(e) => setEvent({ ...event, subtitle: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Event Information</strong>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Start Date</label>
                    <input type="date" value={event.startDate} onChange={(e) => setEvent({ ...event, startDate: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Start Time</label>
                    <input type="time" value={event.startTime || '09:00'} onChange={(e) => setEvent({ ...event, startTime: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>End Date</label>
                    <input type="date" value={event.endDate} onChange={(e) => setEvent({ ...event, endDate: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>End Time</label>
                    <input type="time" value={event.endTime || '18:00'} onChange={(e) => setEvent({ ...event, endTime: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Time Zone</label>
                    <select value={event.timezone || 'UTC'} onChange={(e) => setEvent({ ...event, timezone: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}>
                      {TIMEZONES.map((tz) => (
                        <option key={tz} value={tz}>{tz}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Location Display</label>
                    <input value={event.location} onChange={(e) => setEvent({ ...event, location: e.target.value })} placeholder="Barcelona, Spain" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Visibility Toggles</strong>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.heroConfig.showDate} onChange={(e) => updateHero({ showDate: e.target.checked })} />
                    Show Date
                  </label>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.heroConfig.showLocation} onChange={(e) => updateHero({ showLocation: e.target.checked })} />
                    Show Location
                  </label>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.heroConfig.showCountdown} onChange={(e) => updateHero({ showCountdown: e.target.checked })} />
                    Show Countdown
                  </label>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Countdown Display Mode</strong>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => updateCountdown({ mode: 'AUTO' })}
                    style={{
                      padding: '9px',
                      borderRadius: '8px',
                      border: event.heroConfig.countdown.mode === 'AUTO' ? '2px solid #1582C6' : '1px solid #CBD5E1',
                      background: event.heroConfig.countdown.mode === 'AUTO' ? '#EFF8FF' : '#FFFFFF',
                      color: event.heroConfig.countdown.mode === 'AUTO' ? '#1582C6' : '#475569',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Automatic Countdown
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCountdown({ mode: 'CUSTOM' })}
                    style={{
                      padding: '9px',
                      borderRadius: '8px',
                      border: event.heroConfig.countdown.mode === 'CUSTOM' ? '2px solid #1582C6' : '1px solid #CBD5E1',
                      background: event.heroConfig.countdown.mode === 'CUSTOM' ? '#EFF8FF' : '#FFFFFF',
                      color: event.heroConfig.countdown.mode === 'CUSTOM' ? '#1582C6' : '#475569',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Custom Text
                  </button>
                </div>

                {event.heroConfig.countdown.mode === 'AUTO' ? (
                  <div style={{ display: 'grid', gap: '8px', padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>After Countdown Ends</label>
                      <select
                        value={event.heroConfig.countdown.afterMode}
                        onChange={(e) => updateCountdown({ afterMode: e.target.value as EventHeroConfig['countdown']['afterMode'] })}
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}
                      >
                        <option value="EVENT_STARTED">Show &ldquo;Event Started&rdquo;</option>
                        <option value="EVENT_LIVE">Show &ldquo;Event Live&rdquo;</option>
                        <option value="CUSTOM">Show Custom Text</option>
                        <option value="HIDE">Hide Countdown</option>
                      </select>
                    </div>
                    {event.heroConfig.countdown.afterMode === 'CUSTOM' && (
                      <div>
                        <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Post-Countdown Custom Text</label>
                        <input
                          value={event.heroConfig.countdown.afterCustomText}
                          onChange={(e) => updateCountdown({ afterCustomText: e.target.value })}
                          placeholder="Event In Progress"
                          style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '8px', padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Custom Status Text</label>
                      <input
                        value={event.heroConfig.countdown.customText}
                        onChange={(e) => updateCountdown({ customText: e.target.value })}
                        placeholder="Registration Open"
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Size (px)</label>
                        <input type="number" min={14} max={48} value={event.heroConfig.countdown.fontSize} onChange={(e) => updateCountdown({ fontSize: Number(e.target.value) || 26 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Weight</label>
                        <select value={event.heroConfig.countdown.fontWeight} onChange={(e) => updateCountdown({ fontWeight: e.target.value as EventHeroConfig['countdown']['fontWeight'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value={500}>500</option>
                          <option value={600}>600</option>
                          <option value={700}>700</option>
                          <option value={800}>800</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Align</label>
                        <select value={event.heroConfig.countdown.textAlign} onChange={(e) => updateCountdown({ textAlign: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="left">Left</option>
                          <option value="center">Center</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Text Color</label>
                        <input type="color" value={event.heroConfig.countdown.textColor} onChange={(e) => updateCountdown({ textColor: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Background Color</label>
                        <input type="color" value={event.heroConfig.countdown.backgroundColor} onChange={(e) => updateCountdown({ backgroundColor: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                  </div>
                )}

                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                {renderHeroImageControls('leftImage', 'Left Hero Image')}
                {renderHeroImageControls('rightImage', 'Right Hero Image')}
              </>
            )}

            {tab === 'intro' && renderSplitShowcasePanel('introConfig', introPanel, setIntroPanel, 'intro', 'Featured Event Intro', 'introImage')}

            {tab === 'about' && renderSplitShowcasePanel('aboutConfig', aboutPanel, setAboutPanel, 'about', 'About the Event', 'aboutImage')}

            {tab === 'highlights' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Feature Highlights</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.highlightsConfig.visible} onChange={(e) => updateHighlights({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['header', 'Header'],
                    ['cards', `Cards (${event.highlightsConfig.cards.length})`],
                    ['layout', 'Grid Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setHighlightsPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: highlightsPanel === pk ? '#1582C6' : 'transparent',
                        color: highlightsPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {highlightsPanel === 'header' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Prefix</label>
                        <input value={event.highlightsConfig.header.headingPrefix} onChange={(e) => updateHighlightsHeader({ headingPrefix: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Event/Year</label>
                        <input value={event.highlightsConfig.header.highlightedText} onChange={(e) => updateHighlightsHeader({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Suffix</label>
                        <input value={event.highlightsConfig.header.headingSuffix} onChange={(e) => updateHighlightsHeader({ headingSuffix: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight Color</label>
                        <input type="color" value={event.highlightsConfig.header.highlightColor} onChange={(e) => updateHighlightsHeader({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Size (px)</label>
                        <input type="number" min={22} max={64} value={event.highlightsConfig.header.fontSize} onChange={(e) => updateHighlightsHeader({ fontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Weight</label>
                        <select value={event.highlightsConfig.header.fontWeight} onChange={(e) => updateHighlightsHeader({ fontWeight: e.target.value as EventHighlightsConfig['header']['fontWeight'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="500">500</option>
                          <option value="600">600</option>
                          <option value="700">700</option>
                          <option value="800">800</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Align</label>
                        <select value={event.highlightsConfig.header.align} onChange={(e) => updateHighlightsHeader({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="center">Center</option>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Bottom Gap (px)</label>
                        <input type="number" min={12} max={96} value={event.highlightsConfig.header.bottomSpacingPx} onChange={(e) => updateHighlightsHeader({ bottomSpacingPx: Number(e.target.value) || 44 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                      <input value={event.highlightsConfig.header.subtitle} onChange={(e) => updateHighlightsHeader({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Sub Size (px)</label>
                        <input type="number" min={12} max={28} value={event.highlightsConfig.header.subtitleFontSize} onChange={(e) => updateHighlightsHeader({ subtitleFontSize: Number(e.target.value) || 16 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Sub Weight</label>
                        <select value={event.highlightsConfig.header.subtitleFontWeight} onChange={(e) => updateHighlightsHeader({ subtitleFontWeight: e.target.value as EventHighlightsConfig['header']['subtitleFontWeight'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="400">400</option>
                          <option value="500">500</option>
                          <option value="600">600</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Sub Color</label>
                        <input type="color" value={event.highlightsConfig.header.subtitleColor} onChange={(e) => updateHighlightsHeader({ subtitleColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                  </div>
                )}

                {highlightsPanel === 'cards' && (
                  <div style={{ display: 'grid', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>Click any card on canvas to highlight</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateHighlights({
                            cards: [
                              ...event.highlightsConfig.cards,
                              {
                                id: `hl_${Date.now()}`,
                                title: 'New Highlight',
                                description: 'Describe how Webkorps creates value at this event.',
                                visible: true,
                                titleFontSize: 22,
                                titleFontWeight: '700',
                                titleColor: '#0F172A',
                                descFontSize: 15,
                                descFontWeight: '400',
                                descColor: '#475569',
                                lineHeight: 1.55,
                                widthPx: 0,
                                minHeightPx: 196,
                                bgColor: '#FFFFFF',
                                paddingPx: 28,
                                borderRadius: 16,
                                borderColor: '#1887C9',
                                leftBorderWidth: 4,
                                shadow: 'md',
                                textAlign: 'left',
                              },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={12} /> Add Card
                      </button>
                    </div>
                    {event.highlightsConfig.cards.map((card, idx) => (
                      <div key={card.id} style={{ border: selectedIntroTarget === `highlights:card:${card.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '10px', padding: '10px', background: '#F8FAFC', display: 'grid', gap: '7px', opacity: card.visible ? 1 : 0.6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '11px', color: '#0F172A' }}>Card {idx + 1}: {card.title || 'Untitled'}</strong>
                          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                            <button type="button" onClick={() => moveHighlightCard(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }} title="Move Up"><ArrowUp size={13} /></button>
                            <button type="button" onClick={() => moveHighlightCard(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }} title="Move Down"><ArrowDown size={13} /></button>
                            <button type="button" onClick={() => updateHighlightCard(card.id, { visible: !card.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: card.visible ? '#1582C6' : '#94A3B8' }} title="Toggle Visibility">{card.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                            <button type="button" onClick={() => duplicateHighlightCard(card)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#0F172A', fontSize: '10px', fontWeight: 700 }} title="Duplicate">Dup</button>
                            <button type="button" onClick={() => updateHighlights({ cards: event.highlightsConfig.cards.filter((c) => c.id !== card.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }} title="Delete"><Trash2 size={13} /></button>
                          </div>
                        </div>
                        <input value={card.title} onChange={(e) => updateHighlightCard(card.id, { title: e.target.value })} placeholder="Card Title" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                        <textarea rows={2} value={card.description} onChange={(e) => updateHighlightCard(card.id, { description: e.target.value })} placeholder="Card Description" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Title px</label>
                            <input type="number" min={14} max={36} value={card.titleFontSize} onChange={(e) => updateHighlightCard(card.id, { titleFontSize: Number(e.target.value) || 22 })} style={{ width: '100%', padding: '4px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Desc px</label>
                            <input type="number" min={12} max={24} value={card.descFontSize} onChange={(e) => updateHighlightCard(card.id, { descFontSize: Number(e.target.value) || 15 })} style={{ width: '100%', padding: '4px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Min H px</label>
                            <input type="number" min={80} max={420} value={card.minHeightPx} onChange={(e) => updateHighlightCard(card.id, { minHeightPx: Number(e.target.value) || 196 })} style={{ width: '100%', padding: '4px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Padding px</label>
                            <input type="number" min={12} max={60} value={card.paddingPx} onChange={(e) => updateHighlightCard(card.id, { paddingPx: Number(e.target.value) || 28 })} style={{ width: '100%', padding: '4px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Radius px</label>
                            <input type="number" min={0} max={36} value={card.borderRadius} onChange={(e) => updateHighlightCard(card.id, { borderRadius: Number(e.target.value) || 16 })} style={{ width: '100%', padding: '4px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Left Border</label>
                            <input type="number" min={0} max={12} value={card.leftBorderWidth} onChange={(e) => updateHighlightCard(card.id, { leftBorderWidth: Number(e.target.value) })} style={{ width: '100%', padding: '4px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Accent Color</label>
                            <input type="color" value={card.borderColor} onChange={(e) => updateHighlightCard(card.id, { borderColor: e.target.value })} style={{ width: '100%', height: '26px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Card Bg</label>
                            <input type="color" value={card.bgColor} onChange={(e) => updateHighlightCard(card.id, { bgColor: e.target.value })} style={{ width: '100%', height: '26px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>Shadow</label>
                            <select value={card.shadow} onChange={(e) => updateHighlightCard(card.id, { shadow: e.target.value as EventHighlightCardConfig['shadow'] })} style={{ width: '100%', padding: '4px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                              <option value="none">None</option>
                              <option value="sm">SM</option>
                              <option value="md">MD</option>
                              <option value="lg">LG</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {highlightsPanel === 'layout' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Layout Preset</label>
                      <select
                        value={event.highlightsConfig.layout.preset}
                        onChange={(e) => {
                          const preset = e.target.value as EventHighlightsConfig['layout']['preset'];
                          const cols = preset === '1-col' ? 1 : preset === '2-col' ? 2 : preset === '4-col' ? 4 : 3;
                          updateHighlightsLayout({ preset, columns: cols, justifyContent: preset === '3-2-centered' ? 'center' : event.highlightsConfig.layout.justifyContent });
                        }}
                        style={{ width: '100%', padding: '7px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}
                      >
                        <option value="3-2-centered">3 + 2 Centered (Reference Default)</option>
                        <option value="3-col">3-Column Grid</option>
                        <option value="2-col">2-Column Grid</option>
                        <option value="4-col">4-Column Grid</option>
                        <option value="1-col">Single-Column List</option>
                      </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Columns</label>
                        <input type="number" min={1} max={4} value={event.highlightsConfig.layout.columns} onChange={(e) => updateHighlightsLayout({ columns: Number(e.target.value) || 3 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Container Width (px)</label>
                        <input type="number" min={680} max={1440} value={event.highlightsConfig.layout.containerMaxWidthPx} onChange={(e) => updateHighlightsLayout({ containerMaxWidthPx: Number(e.target.value) || 1140 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Card Gap (px)</label>
                        <input type="number" min={8} max={64} value={event.highlightsConfig.layout.cardGapPx} onChange={(e) => updateHighlightsLayout({ cardGapPx: Number(e.target.value) || 24 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Row Gap (px)</label>
                        <input type="number" min={8} max={64} value={event.highlightsConfig.layout.rowGapPx} onChange={(e) => updateHighlightsLayout({ rowGapPx: Number(e.target.value) || 24 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Top Padding (px)</label>
                        <input type="number" min={0} max={160} value={event.highlightsConfig.layout.paddingTopPx} onChange={(e) => updateHighlightsLayout({ paddingTopPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Bottom Padding (px)</label>
                        <input type="number" min={0} max={160} value={event.highlightsConfig.layout.paddingBottomPx} onChange={(e) => updateHighlightsLayout({ paddingBottomPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'showcasing' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>What We&apos;re Showcasing</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.showcasingConfig.visible} onChange={(e) => updateShowcasing({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['services', `Services (${event.showcasingConfig.items.length})`],
                    ['header', 'Header'],
                    ['layout', 'List & Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setShowcasingPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: showcasingPanel === pk ? '#1582C6' : 'transparent',
                        color: showcasingPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {showcasingPanel === 'header' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Prefix</label>
                        <input value={event.showcasingConfig.header.headingPrefix} onChange={(e) => updateShowcasingHeader({ headingPrefix: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                        <input value={event.showcasingConfig.header.highlightedText} onChange={(e) => updateShowcasingHeader({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight</label>
                        <input type="color" value={event.showcasingConfig.header.highlightColor} onChange={(e) => updateShowcasingHeader({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Size (px)</label>
                        <input type="number" min={22} max={64} value={event.showcasingConfig.header.fontSize} onChange={(e) => updateShowcasingHeader({ fontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Align</label>
                        <select value={event.showcasingConfig.header.align} onChange={(e) => updateShowcasingHeader({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="left">Left</option>
                          <option value="center">Center</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                      <textarea rows={2} value={event.showcasingConfig.header.subtitle} onChange={(e) => updateShowcasingHeader({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Sub Size</label>
                        <input type="number" min={12} max={24} value={event.showcasingConfig.header.subtitleFontSize} onChange={(e) => updateShowcasingHeader({ subtitleFontSize: Number(e.target.value) || 16 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Sub Color</label>
                        <input type="color" value={event.showcasingConfig.header.subtitleColor} onChange={(e) => updateShowcasingHeader({ subtitleColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Bottom Gap</label>
                        <input type="number" min={12} max={96} value={event.showcasingConfig.header.bottomSpacingPx} onChange={(e) => updateShowcasingHeader({ bottomSpacingPx: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                  </div>
                )}

                {showcasingPanel === 'services' && (
                  <div style={{ display: 'grid', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>Each service has its own image</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateShowcasing({
                            items: [
                              ...event.showcasingConfig.items,
                              {
                                id: `sc_${Date.now()}`,
                                title: 'New Solution',
                                description: '',
                                url: '',
                                visible: true,
                                image: {
                                  url: '',
                                  alt: 'New Solution',
                                  widthPercent: 100,
                                  heightPx: 620,
                                  aspectRatio: 'auto',
                                  fit: 'cover',
                                  cropZoom: 1,
                                  cropX: 50,
                                  cropY: 50,
                                  borderRadius: 4,
                                },
                              },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={12} /> Add Service
                      </button>
                    </div>
                    {event.showcasingConfig.items.map((item, idx) => (
                      <div key={item.id} style={{ border: selectedIntroTarget === `showcasing:item:${item.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '10px', padding: '10px', background: '#F8FAFC', display: 'grid', gap: '8px', opacity: item.visible ? 1 : 0.6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '11px', color: '#0F172A' }}>{idx + 1}. {item.title || 'Service'}</strong>
                          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                            <button type="button" onClick={() => moveShowcasingItem(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }} title="Move Up"><ArrowUp size={13} /></button>
                            <button type="button" onClick={() => moveShowcasingItem(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }} title="Move Down"><ArrowDown size={13} /></button>
                            <button type="button" onClick={() => updateShowcasingItem(item.id, { visible: !item.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: item.visible ? '#1582C6' : '#94A3B8' }} title="Toggle Visibility">{item.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                            <button type="button" onClick={() => duplicateShowcasingItem(item)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#0F172A', fontSize: '10px', fontWeight: 700 }} title="Duplicate">Dup</button>
                            <button type="button" onClick={() => updateShowcasing({ items: event.showcasingConfig.items.filter((i) => i.id !== item.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }} title="Delete"><Trash2 size={13} /></button>
                          </div>
                        </div>
                        <input value={item.title} onChange={(e) => updateShowcasingItem(item.id, { title: e.target.value })} placeholder="Service Title" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                          <input value={item.description} onChange={(e) => updateShowcasingItem(item.id, { description: e.target.value })} placeholder="Short description (optional)" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          <input value={item.url} onChange={(e) => updateShowcasingItem(item.id, { url: e.target.value })} placeholder="/services/..." style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '4px', borderTop: '1px solid #E2E8F0' }}>
                          {item.image.url ? (
                            <img src={item.image.url} alt={item.image.alt || item.title} style={{ width: '44px', height: '44px', objectFit: item.image.fit, borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF' }} />
                          ) : (
                            <div style={{ width: '44px', height: '44px', borderRadius: '6px', border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: '#94A3B8', background: '#FFFFFF' }}>None</div>
                          )}
                          <label style={{ padding: '5px 8px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '10px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                            <Upload size={11} /> {item.image.url ? 'Replace' : 'Upload'}
                            <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateShowcasingItemImage(item.id, { url }))} />
                          </label>
                          <button type="button" onClick={() => openMediaLibrary(`showcasing:${item.id}`)} style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#334155', fontSize: '10px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                            <ImageIcon size={11} /> Library
                          </button>
                          {item.image.url && (
                            <button type="button" onClick={() => updateShowcasingItemImage(item.id, { url: '' })} style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '10px', fontWeight: 600, cursor: 'pointer' }}>
                              Remove
                            </button>
                          )}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Height px</label>
                            <input type="number" min={240} max={900} value={item.image.heightPx} onChange={(e) => updateShowcasingItemImage(item.id, { heightPx: Number(e.target.value) || 620 })} style={{ width: '100%', padding: '4px 6px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Fit</label>
                            <select value={item.image.fit} onChange={(e) => updateShowcasingItemImage(item.id, { fit: e.target.value as EventShowcasingServiceImageConfig['fit'] })} style={{ width: '100%', padding: '4px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                              <option value="cover">Cover</option>
                              <option value="contain">Contain</option>
                              <option value="fill">Fill</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Aspect</label>
                            <select value={item.image.aspectRatio} onChange={(e) => updateShowcasingItemImage(item.id, { aspectRatio: e.target.value as EventShowcasingServiceImageConfig['aspectRatio'] })} style={{ width: '100%', padding: '4px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                              <option value="auto">Auto</option>
                              <option value="4/3">4:3</option>
                              <option value="16/9">16:9</option>
                              <option value="1/1">1:1</option>
                              <option value="3/4">3:4</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Zoom ({item.image.cropZoom}x)</label>
                            <input type="range" min={1} max={2.5} step={0.05} value={item.image.cropZoom} onChange={(e) => updateShowcasingItemImage(item.id, { cropZoom: Number(e.target.value) })} style={{ width: '100%' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Focal X ({item.image.cropX}%)</label>
                            <input type="range" min={0} max={100} value={item.image.cropX} onChange={(e) => updateShowcasingItemImage(item.id, { cropX: Number(e.target.value) })} style={{ width: '100%' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Focal Y ({item.image.cropY}%)</label>
                            <input type="range" min={0} max={100} value={item.image.cropY} onChange={(e) => updateShowcasingItemImage(item.id, { cropY: Number(e.target.value) })} style={{ width: '100%' }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {showcasingPanel === 'layout' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Interaction Mode</label>
                      <select value={event.showcasingConfig.layout.interactionMode} onChange={(e) => updateShowcasingLayout({ interactionMode: e.target.value as 'click' | 'hover' | 'both' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                        <option value="both">Click and Hover (Default)</option>
                        <option value="click">Click Only</option>
                        <option value="hover">Hover Only</option>
                      </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>List Width (%)</label>
                        <input type="number" min={25} max={65} value={event.showcasingConfig.layout.leftColumnPercent} onChange={(e) => updateShowcasingLayout({ leftColumnPercent: Number(e.target.value) || 46 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Column Gap (px)</label>
                        <input type="number" min={12} max={96} value={event.showcasingConfig.layout.columnGapPx} onChange={(e) => updateShowcasingLayout({ columnGapPx: Number(e.target.value) || 44 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>List Size (px)</label>
                        <input type="number" min={14} max={32} value={event.showcasingConfig.list.fontSize} onChange={(e) => updateShowcasingList({ fontSize: Number(e.target.value) || 20 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Item Padding Y</label>
                        <input type="number" min={8} max={36} value={event.showcasingConfig.list.itemPaddingY} onChange={(e) => updateShowcasingList({ itemPaddingY: Number(e.target.value) || 18 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Active Color</label>
                        <input type="color" value={event.showcasingConfig.list.activeColor} onChange={(e) => updateShowcasingList({ activeColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Divider Color</label>
                        <input type="color" value={event.showcasingConfig.list.dividerColor} onChange={(e) => updateShowcasingList({ dividerColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Top Padding (px)</label>
                        <input type="number" min={0} max={160} value={event.showcasingConfig.layout.paddingTopPx} onChange={(e) => updateShowcasingLayout({ paddingTopPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Bottom Padding (px)</label>
                        <input type="number" min={0} max={160} value={event.showcasingConfig.layout.paddingBottomPx} onChange={(e) => updateShowcasingLayout({ paddingBottomPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'cta_banner' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Let&apos;s Connect CTA Banner</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.ctaBannerConfig.visible} onChange={(e) => updateCtaBanner({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['content', 'Content & CTA'],
                    ['illustration', 'Illustration'],
                    ['background', 'Bg & Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setCtaBannerPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: ctaBannerPanel === pk ? '#1582C6' : 'transparent',
                        color: ctaBannerPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {ctaBannerPanel === 'content' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Prefix</label>
                        <input value={event.ctaBannerConfig.headingPrefix} onChange={(e) => updateCtaBanner({ headingPrefix: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Event</label>
                        <input value={event.ctaBannerConfig.highlightedText} onChange={(e) => updateCtaBanner({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Size</label>
                        <input type="number" min={22} max={72} value={event.ctaBannerConfig.headingFontSize} onChange={(e) => updateCtaBanner({ headingFontSize: Number(e.target.value) || 48 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Color</label>
                        <input type="color" value={event.ctaBannerConfig.headingColor} onChange={(e) => updateCtaBanner({ headingColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight</label>
                        <input type="color" value={event.ctaBannerConfig.highlightColor} onChange={(e) => updateCtaBanner({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Description</label>
                      <textarea rows={2} value={event.ctaBannerConfig.description} onChange={(e) => updateCtaBanner({ description: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Desc Size</label>
                        <input type="number" min={12} max={28} value={event.ctaBannerConfig.descFontSize} onChange={(e) => updateCtaBanner({ descFontSize: Number(e.target.value) || 18 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Desc Color</label>
                        <input type="color" value={event.ctaBannerConfig.descColor} onChange={(e) => updateCtaBanner({ descColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA Label</label>
                      <input value={event.ctaBannerConfig.cta.label} onChange={(e) => updateCtaBannerCta({ label: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA URL</label>
                      <input value={event.ctaBannerConfig.cta.url} onChange={(e) => updateCtaBannerCta({ url: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Btn Bg</label>
                        <input type="color" value={event.ctaBannerConfig.cta.bgColor} onChange={(e) => updateCtaBannerCta({ bgColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Btn Text</label>
                        <input type="color" value={event.ctaBannerConfig.cta.textColor} onChange={(e) => updateCtaBannerCta({ textColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Radius</label>
                        <input type="number" min={0} max={9999} value={event.ctaBannerConfig.cta.borderRadius} onChange={(e) => updateCtaBannerCta({ borderRadius: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '12px', fontWeight: 600 }}>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={event.ctaBannerConfig.cta.openInNewTab} onChange={(e) => updateCtaBannerCta({ openInNewTab: e.target.checked })} />
                        New Tab
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={event.ctaBannerConfig.cta.showIcon} onChange={(e) => updateCtaBannerCta({ showIcon: e.target.checked })} />
                        Show Icon
                      </label>
                    </div>
                  </div>
                )}

                {ctaBannerPanel === 'illustration' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      {event.ctaBannerConfig.image.url ? (
                        <img src={event.ctaBannerConfig.image.url} alt={event.ctaBannerConfig.image.alt} style={{ width: '64px', height: '48px', objectFit: event.ctaBannerConfig.image.fit, borderRadius: '6px', border: '1px solid #CBD5E1', background: '#0D6EB8' }} />
                      ) : (
                        <div style={{ width: '64px', height: '48px', borderRadius: '6px', border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#94A3B8' }}>Empty</div>
                      )}
                      <label style={{ padding: '6px 10px', borderRadius: '7px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Upload size={12} /> {event.ctaBannerConfig.image.url ? 'Replace' : 'Upload'}
                        <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateCtaBannerImage({ url }))} />
                      </label>
                      <button type="button" onClick={() => openMediaLibrary('ctaBannerImage')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #CBD5E1', background: '#FFFFFF', color: '#334155', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <ImageIcon size={12} /> Library
                      </button>
                      {event.ctaBannerConfig.image.url && (
                        <button type="button" onClick={() => updateCtaBannerImage({ url: '' })} style={{ padding: '6px 9px', borderRadius: '7px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                          Remove
                        </button>
                      )}
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alt Text</label>
                      <input value={event.ctaBannerConfig.image.alt} onChange={(e) => updateCtaBannerImage({ alt: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Width (px)</label>
                        <input type="number" min={120} max={640} value={event.ctaBannerConfig.image.widthPx} onChange={(e) => updateCtaBannerImage({ widthPx: Number(e.target.value) || 380 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Height (px)</label>
                        <input type="number" min={120} max={500} value={event.ctaBannerConfig.image.heightPx} onChange={(e) => updateCtaBannerImage({ heightPx: Number(e.target.value) || 280 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Pos X (px)</label>
                        <input type="number" min={-150} max={150} value={event.ctaBannerConfig.image.posX} onChange={(e) => updateCtaBannerImage({ posX: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Pos Y (px)</label>
                        <input type="number" min={-150} max={150} value={event.ctaBannerConfig.image.posY} onChange={(e) => updateCtaBannerImage({ posY: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Object Fit</label>
                        <select value={event.ctaBannerConfig.image.fit} onChange={(e) => updateCtaBannerImage({ fit: e.target.value as 'contain' | 'cover' | 'fill' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="contain">Contain</option>
                          <option value="cover">Cover</option>
                          <option value="fill">Fill</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alignment</label>
                        <select value={event.ctaBannerConfig.image.align} onChange={(e) => updateCtaBannerImage({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="right">Right</option>
                          <option value="center">Center</option>
                          <option value="left">Left</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {ctaBannerPanel === 'background' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Background Type</label>
                      <select value={event.ctaBannerConfig.background.type} onChange={(e) => updateCtaBannerBg({ type: e.target.value as 'gradient' | 'solid' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                        <option value="gradient">Gradient</option>
                        <option value="solid">Solid Color</option>
                      </select>
                    </div>
                    {event.ctaBannerConfig.background.type === 'solid' ? (
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Solid Color</label>
                        <input type="color" value={event.ctaBannerConfig.background.solidColor} onChange={(e) => updateCtaBannerBg({ solidColor: e.target.value })} style={{ width: '100%', height: '32px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '6px' }}>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Start</label>
                          <input type="color" value={event.ctaBannerConfig.background.gradientStart} onChange={(e) => updateCtaBannerBg({ gradientStart: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Mid</label>
                          <input type="color" value={event.ctaBannerConfig.background.gradientMid} onChange={(e) => updateCtaBannerBg({ gradientMid: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>End</label>
                          <input type="color" value={event.ctaBannerConfig.background.gradientEnd} onChange={(e) => updateCtaBannerBg({ gradientEnd: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Angle</label>
                          <input type="number" min={0} max={360} value={event.ctaBannerConfig.background.gradientAngle} onChange={(e) => updateCtaBannerBg({ gradientAngle: Number(e.target.value) })} style={{ width: '100%', padding: '4px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                      </div>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Min Height (px)</label>
                        <input type="number" min={200} max={640} value={event.ctaBannerConfig.layout.minHeightPx} onChange={(e) => updateCtaBannerLayout({ minHeightPx: Number(e.target.value) || 360 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Content Width (%)</label>
                        <input type="number" min={35} max={75} value={event.ctaBannerConfig.layout.contentWidthPercent} onChange={(e) => updateCtaBannerLayout({ contentWidthPercent: Number(e.target.value) || 56 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Padding Y (px)</label>
                        <input type="number" min={16} max={140} value={event.ctaBannerConfig.layout.paddingY} onChange={(e) => updateCtaBannerLayout({ paddingY: Number(e.target.value) || 56 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Border Radius</label>
                        <input type="number" min={0} max={48} value={event.ctaBannerConfig.layout.borderRadius} onChange={(e) => updateCtaBannerLayout({ borderRadius: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'meet_us' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Meet Us at Event</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.meetUsConfig.visible} onChange={(e) => updateMeetUs({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>
                <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Prefix</label>
                      <input value={event.meetUsConfig.headingPrefix} onChange={(e) => updateMeetUs({ headingPrefix: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Event</label>
                      <input value={event.meetUsConfig.highlightedText} onChange={(e) => updateMeetUs({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Size</label>
                      <input type="number" min={22} max={64} value={event.meetUsConfig.headingFontSize} onChange={(e) => updateMeetUs({ headingFontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Color</label>
                      <input type="color" value={event.meetUsConfig.headingColor} onChange={(e) => updateMeetUs({ headingColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight</label>
                      <input type="color" value={event.meetUsConfig.highlightColor} onChange={(e) => updateMeetUs({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Description</label>
                    <textarea rows={2} value={event.meetUsConfig.description} onChange={(e) => updateMeetUs({ description: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                  </div>
                  <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.meetUsConfig.showCta} onChange={(e) => updateMeetUs({ showCta: e.target.checked })} />
                    Show Meeting CTA
                  </label>
                  {event.meetUsConfig.showCta && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA Label</label>
                        <input value={event.meetUsConfig.cta.label} onChange={(e) => updateMeetUsCta({ label: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA URL</label>
                        <input value={event.meetUsConfig.cta.url} onChange={(e) => updateMeetUsCta({ url: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Btn Bg</label>
                        <input type="color" value={event.meetUsConfig.cta.bgColor} onChange={(e) => updateMeetUsCta({ bgColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Btn Text</label>
                        <input type="color" value={event.meetUsConfig.cta.textColor} onChange={(e) => updateMeetUsCta({ textColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {tab === 'credibility' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Company Credibility</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.credibilityConfig.visible} onChange={(e) => updateCredibility({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['stats', `Stats (${event.credibilityConfig.stats.length})`],
                    ['intro', 'Intro & Icon'],
                    ['layout', 'Container'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setCredPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: credPanel === pk ? '#1582C6' : 'transparent',
                        color: credPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {credPanel === 'intro' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Icon Mode</label>
                      <select value={event.credibilityConfig.iconType} onChange={(e) => updateCredibility({ iconType: e.target.value as EventCredibilityConfig['iconType'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                        <option value="brand">Webkorps Wave Icon</option>
                        <option value="custom">Custom Image Icon</option>
                        <option value="none">Hidden</option>
                      </select>
                    </div>
                    {event.credibilityConfig.iconType === 'custom' && (
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <label style={{ padding: '5px 8px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <Upload size={11} /> Upload
                          <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateCredibility({ iconUrl: url }))} />
                        </label>
                        <button type="button" onClick={() => openMediaLibrary('credIcon')} style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                          Library
                        </button>
                      </div>
                    )}
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading</label>
                      <input value={event.credibilityConfig.heading} onChange={(e) => updateCredibility({ heading: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Description</label>
                      <textarea rows={2} value={event.credibilityConfig.description} onChange={(e) => updateCredibility({ description: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Number px</label>
                        <input type="number" min={20} max={64} value={event.credibilityConfig.numberFontSize} onChange={(e) => updateCredibility({ numberFontSize: Number(e.target.value) || 36 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Number Color</label>
                        <input type="color" value={event.credibilityConfig.numberColor} onChange={(e) => updateCredibility({ numberColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Label Color</label>
                        <input type="color" value={event.credibilityConfig.labelColor} onChange={(e) => updateCredibility({ labelColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                    </div>
                  </div>
                )}

                {credPanel === 'stats' && (
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>Approved company statistics</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCredibility({
                            stats: [
                              ...event.credibilityConfig.stats,
                              { id: `st_${Date.now()}`, value: '100', prefix: '', suffix: '+', label: 'New Metric', description: '', icon: '', visible: true },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={12} /> Add Stat
                      </button>
                    </div>
                    {event.credibilityConfig.stats.map((st, idx) => (
                      <div key={st.id} style={{ border: selectedIntroTarget === `credibility:stat:${st.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '8px', padding: '10px', background: '#F8FAFC', display: 'grid', gap: '6px', opacity: st.visible ? 1 : 0.6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '11px', color: '#0F172A' }}>{st.prefix}{st.value}{st.suffix} — {st.label}</strong>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button type="button" onClick={() => moveCredStat(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={13} /></button>
                            <button type="button" onClick={() => moveCredStat(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={13} /></button>
                            <button type="button" onClick={() => updateCredStat(st.id, { visible: !st.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: st.visible ? '#1582C6' : '#94A3B8' }}>{st.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                            <button type="button" onClick={() => updateCredibility({ stats: event.credibilityConfig.stats.filter((s) => s.id !== st.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}><Trash2 size={13} /></button>
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 60px', gap: '6px' }}>
                          <input value={st.prefix} onChange={(e) => updateCredStat(st.id, { prefix: e.target.value })} placeholder="Pre" style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          <input value={st.value} onChange={(e) => updateCredStat(st.id, { value: e.target.value })} placeholder="Value" style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 700 }} />
                          <input value={st.suffix} onChange={(e) => updateCredStat(st.id, { suffix: e.target.value })} placeholder="Suf" style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                        <input value={st.label} onChange={(e) => updateCredStat(st.id, { label: e.target.value })} placeholder="Label" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                      </div>
                    ))}
                  </div>
                )}

                {credPanel === 'layout' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Columns</label>
                      <input type="number" min={1} max={6} value={event.credibilityConfig.columns} onChange={(e) => updateCredibility({ columns: Number(e.target.value) || 4 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Container Bg</label>
                      <input type="color" value={event.credibilityConfig.containerBg} onChange={(e) => updateCredibility({ containerBg: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Padding (px)</label>
                      <input type="number" min={16} max={80} value={event.credibilityConfig.containerPaddingPx} onChange={(e) => updateCredibility({ containerPaddingPx: Number(e.target.value) || 44 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Radius (px)</label>
                      <input type="number" min={0} max={48} value={event.credibilityConfig.borderRadius} onChange={(e) => updateCredibility({ borderRadius: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Divider Color</label>
                      <input type="color" value={event.credibilityConfig.dividerColor} onChange={(e) => updateCredibility({ dividerColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Shadow</label>
                      <select value={event.credibilityConfig.shadow} onChange={(e) => updateCredibility({ shadow: e.target.value as EventCredibilityConfig['shadow'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                        <option value="none">None</option>
                        <option value="sm">SM</option>
                        <option value="md">MD</option>
                        <option value="lg">LG</option>
                      </select>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'recognitions' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Recognised By Top Organizations</strong>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                    <input type="checkbox" checked={event.recognitionsConfig.visible} onChange={(e) => updateRecognitions({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['items', `Cards (${event.recognitionsConfig.items.length})`],
                    ['header', 'Header'],
                    ['layout', 'Grid & Style'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setRecPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: recPanel === pk ? '#1582C6' : 'transparent',
                        color: recPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {recPanel === 'header' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Prefix</label>
                        <input value={event.recognitionsConfig.headingPrefix} onChange={(e) => updateRecognitions({ headingPrefix: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                        <input value={event.recognitionsConfig.highlightedText} onChange={(e) => updateRecognitions({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                      <input value={event.recognitionsConfig.subtitle} onChange={(e) => updateRecognitions({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Size</label>
                        <input type="number" min={22} max={56} value={event.recognitionsConfig.headingFontSize} onChange={(e) => updateRecognitions({ headingFontSize: Number(e.target.value) || 38 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight</label>
                        <input type="color" value={event.recognitionsConfig.highlightColor} onChange={(e) => updateRecognitions({ highlightColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Align</label>
                        <select value={event.recognitionsConfig.align} onChange={(e) => updateRecognitions({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                          <option value="left">Left</option>
                          <option value="center">Center</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {recPanel === 'items' && (
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>Verify claims before publishing</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateRecognitions({
                            items: [
                              ...event.recognitionsConfig.items,
                              { id: `rec_${Date.now()}`, text: 'New Recognition', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={12} /> Add Card
                      </button>
                    </div>
                    {event.recognitionsConfig.items.map((item, idx) => (
                      <div key={item.id} style={{ border: selectedIntroTarget === `recognitions:item:${item.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '8px', padding: '10px', background: '#F8FAFC', display: 'grid', gap: '6px', opacity: item.visible ? 1 : 0.6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '11px', color: '#0F172A' }}>Item {idx + 1}</strong>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button type="button" onClick={() => moveRecognitionItem(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={13} /></button>
                            <button type="button" onClick={() => moveRecognitionItem(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={13} /></button>
                            <button type="button" onClick={() => updateRecognitionItem(item.id, { visible: !item.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: item.visible ? '#1582C6' : '#94A3B8' }}>{item.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                            <button type="button" onClick={() => updateRecognitions({ items: [...event.recognitionsConfig.items, { ...item, id: `rec_${Date.now()}`, text: `${item.text} (Copy)` }] })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#0F172A', fontSize: '10px', fontWeight: 700 }}>Dup</button>
                            <button type="button" onClick={() => updateRecognitions({ items: event.recognitionsConfig.items.filter((r) => r.id !== item.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}><Trash2 size={13} /></button>
                          </div>
                        </div>
                        <input value={item.text} onChange={(e) => updateRecognitionItem(item.id, { text: e.target.value })} placeholder="Recognition text" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                          <select value={item.icon} onChange={(e) => updateRecognitionItem(item.id, { icon: e.target.value as EventRecognitionItem['icon'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                            <option value="check">Check Badge</option>
                            <option value="award">Award Icon</option>
                            <option value="shield">Shield Icon</option>
                            <option value="star">Star Icon</option>
                            <option value="none">No Icon</option>
                          </select>
                          <input value={item.url} onChange={(e) => updateRecognitionItem(item.id, { url: e.target.value })} placeholder="Link URL (optional)" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <button type="button" onClick={() => openMediaLibrary(`recItem:${item.id}`)} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '10px', fontWeight: 600, cursor: 'pointer' }}>
                            {item.imageUrl ? 'Change Logo' : 'Add Logo'}
                          </button>
                          {item.imageUrl && (
                            <button type="button" onClick={() => updateRecognitionItem(item.id, { imageUrl: '' })} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '10px', fontWeight: 600, cursor: 'pointer' }}>
                              Clear Logo
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {recPanel === 'layout' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Grid Columns Preset</label>
                      <select
                        value={event.recognitionsConfig.preset}
                        onChange={(e) => {
                          const preset = e.target.value as EventRecognitionsConfig['preset'];
                          const cols = preset === '1-col' ? 1 : preset === '3-col' ? 3 : preset === '4-col' ? 4 : 2;
                          updateRecognitions({ preset, columns: cols });
                        }}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}
                      >
                        <option value="2-col">Two-Column Layout (Default)</option>
                        <option value="1-col">One-Column Layout</option>
                        <option value="3-col">Three-Column Layout</option>
                        <option value="4-col">Four-Column Layout</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Bottom Border px</label>
                      <input type="number" min={0} max={8} value={event.recognitionsConfig.bottomBorderThickness} onChange={(e) => updateRecognitions({ bottomBorderThickness: Number(e.target.value) })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Border Color</label>
                      <input type="color" value={event.recognitionsConfig.borderColor} onChange={(e) => updateRecognitions({ borderColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Icon Bg</label>
                      <input type="color" value={event.recognitionsConfig.iconBg} onChange={(e) => updateRecognitions({ iconBg: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Card Bg</label>
                      <input type="color" value={event.recognitionsConfig.cardBg} onChange={(e) => updateRecognitions({ cardBg: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'details' && (
              <>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Event Name</label>
                  <input value={event.name} onChange={(e) => setEvent({ ...event, name: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px', fontWeight: 600 }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Slug</label>
                    <input value={event.slug} onChange={(e) => setEvent({ ...event, slug: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Event Type</label>
                    <select value={event.eventType} onChange={(e) => setEvent({ ...event, eventType: e.target.value as any })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}>
                      {['Conference', 'Exhibition', 'Trade Show', 'Webinar', 'Workshop', 'Summit', 'Networking Event', 'Other'].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Subtitle</label>
                  <input value={event.subtitle} onChange={(e) => setEvent({ ...event, subtitle: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>City</label>
                    <input value={event.city} onChange={(e) => setEvent({ ...event, city: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Country</label>
                    <input value={event.country} onChange={(e) => setEvent({ ...event, country: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Venue & Location Display</label>
                  <input value={event.location} onChange={(e) => setEvent({ ...event, location: e.target.value })} placeholder="Barcelona, Spain" style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Start Date</label>
                    <input type="date" value={event.startDate} onChange={(e) => setEvent({ ...event, startDate: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>End Date</label>
                    <input type="date" value={event.endDate} onChange={(e) => setEvent({ ...event, endDate: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Short Intro Description</label>
                  <textarea rows={3} value={event.shortDescription} onChange={(e) => setEvent({ ...event, shortDescription: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Full About Description</label>
                  <textarea rows={4} value={event.fullDescription} onChange={(e) => setEvent({ ...event, fullDescription: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
              </>
            )}

            {tab === 'sections' && (
              <>
                <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Page Sections Order & Visibility</strong>
                {event.sections.map((sec, idx) => (
                  <div key={sec.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: '8px', border: '1px solid #E2E8F0', background: sec.visible ? '#FFFFFF' : '#F8FAFC', opacity: sec.visible ? 1 : 0.6 }}>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{sec.label}</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button type="button" onClick={() => moveSection(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><ArrowUp size={13} /></button>
                      <button type="button" onClick={() => moveSection(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><ArrowDown size={13} /></button>
                      <button
                        type="button"
                        onClick={() => setEvent({ ...event, sections: event.sections.map((s) => (s.key === sec.key ? { ...s, visible: !s.visible } : s)) })}
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: sec.visible ? '#1582C6' : '#94A3B8' }}
                      >
                        {sec.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                    </div>
                  </div>
                ))}

                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Why Participating Highlights</strong>
                  <button
                    type="button"
                    onClick={() => setEvent({ ...event, highlights: [...event.highlights, { id: `h_${Date.now()}`, title: 'New Highlight', description: 'Describe the value.' }] })}
                    style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                  >
                    <Plus size={12} /> Add
                  </button>
                </div>
                {event.highlights.map((h) => (
                  <div key={h.id} style={{ border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px', display: 'grid', gap: '6px' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <input value={h.title} onChange={(e) => setEvent({ ...event, highlights: event.highlights.map((x) => (x.id === h.id ? { ...x, title: e.target.value } : x)) })} style={{ flex: 1, padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: 600 }} />
                      <button type="button" onClick={() => setEvent({ ...event, highlights: event.highlights.filter((x) => x.id !== h.id) })} style={{ border: 'none', background: 'transparent', color: '#DC2626', cursor: 'pointer' }}><Trash2 size={13} /></button>
                    </div>
                    <input value={h.description} onChange={(e) => setEvent({ ...event, highlights: event.highlights.map((x) => (x.id === h.id ? { ...x, description: e.target.value } : x)) })} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                  </div>
                ))}

                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>What We’re Showcasing</strong>
                  <button
                    type="button"
                    onClick={() => setEvent({ ...event, showcasing: [...event.showcasing, { id: `s_${Date.now()}`, title: 'New Solution', description: '', href: '/services' }] })}
                    style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                  >
                    <Plus size={12} /> Add
                  </button>
                </div>
                {event.showcasing.map((s) => (
                  <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 26px', gap: '6px', alignItems: 'center' }}>
                    <input value={s.title} onChange={(e) => setEvent({ ...event, showcasing: event.showcasing.map((x) => (x.id === s.id ? { ...x, title: e.target.value } : x)) })} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                    <input value={s.href} onChange={(e) => setEvent({ ...event, showcasing: event.showcasing.map((x) => (x.id === s.id ? { ...x, href: e.target.value } : x)) })} style={{ padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                    <button type="button" onClick={() => setEvent({ ...event, showcasing: event.showcasing.filter((x) => x.id !== s.id) })} style={{ border: 'none', background: 'transparent', color: '#DC2626', cursor: 'pointer' }}><Trash2 size={13} /></button>
                  </div>
                ))}
              </>
            )}

            {tab === 'media' && (
              <>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Hero Banner Image</label>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <input value={event.heroImage} onChange={(e) => setEvent({ ...event, heroImage: e.target.value })} style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                    <label style={{ padding: '8px 12px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 700, fontSize: '12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Upload size={13} /> Upload
                      <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => setEvent({ ...event, heroImage: url }))} />
                    </label>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Featured / Booth Image</label>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <input value={event.featuredImage} onChange={(e) => setEvent({ ...event, featuredImage: e.target.value })} style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }} />
                    <label style={{ padding: '8px 12px', borderRadius: '8px', background: '#EFF8FF', color: '#1582C6', fontWeight: 700, fontSize: '12px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Upload size={13} /> Upload
                      <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => setEvent({ ...event, featuredImage: url }))} />
                    </label>
                  </div>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>CTA Type</label>
                  <select value={event.ctaType} onChange={(e) => setEvent({ ...event, ctaType: e.target.value as any, ctaLabel: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}>
                    {['Register Now', 'Schedule a Meeting', 'Book a Meeting', 'Contact Us', 'Learn More', 'External Event Website'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>CTA Label</label>
                    <input value={event.ctaLabel} onChange={(e) => setEvent({ ...event, ctaLabel: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>CTA Destination URL</label>
                    <input value={event.ctaUrl} onChange={(e) => setEvent({ ...event, ctaUrl: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <input type="checkbox" checked={event.ctaNewTab} onChange={(e) => setEvent({ ...event, ctaNewTab: e.target.checked })} />
                  Open CTA in new tab
                </label>
              </>
            )}

            {tab === 'seo' && (
              <>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Status</label>
                  <select value={event.status} onChange={(e) => setEvent({ ...event, status: e.target.value as EventStatus })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}>
                    <option value="DRAFT">DRAFT</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="CANCELLED">CANCELLED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
                {event.status === 'SCHEDULED' && (
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Scheduled Publish At</label>
                    <input type="datetime-local" value={event.scheduledAt || ''} onChange={(e) => setEvent({ ...event, scheduledAt: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                )}
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <input type="checkbox" checked={event.isFeatured} onChange={(e) => setEvent({ ...event, isFeatured: e.target.checked })} />
                  Primary Featured Upcoming Event (on /events)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <input type="checkbox" checked={event.showOnLanding} onChange={(e) => setEvent({ ...event, showOnLanding: e.target.checked })} />
                  Show on Events Landing Page
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <input type="checkbox" checked={event.showInFooter} onChange={(e) => setEvent({ ...event, showInFooter: e.target.checked })} />
                  Show in Website Footer
                </label>
                <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>SEO Title</label>
                  <input value={event.seoTitle} onChange={(e) => setEvent({ ...event, seoTitle: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Meta Description</label>
                  <textarea rows={2} value={event.seoDescription} onChange={(e) => setEvent({ ...event, seoDescription: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Canonical URL</label>
                  <input value={event.canonicalUrl} onChange={(e) => setEvent({ ...event, canonicalUrl: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
              </>
            )}
          </div>
        </aside>

        <section style={{ overflowY: 'auto', padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div style={{ width: previewMode === 'desktop' ? '100%' : previewMode === 'tablet' ? '768px' : '390px', maxWidth: '1120px', background: '#FFFFFF', borderRadius: '14px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.1)', overflow: 'hidden', transition: 'width 0.2s ease' }}>
            <EventPageView
              event={event}
              isPreview
              editableIntro
              selectedIntroTarget={selectedIntroTarget}
              onSelectIntroTarget={handleSelectIntroTarget}
            />
          </div>
        </section>
      </div>

      {mediaLibraryTarget && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60, padding: '20px' }}>
          <div style={{ width: '100%', maxWidth: '640px', maxHeight: '80vh', background: '#FFFFFF', borderRadius: '14px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 24px 60px rgba(15, 23, 42, 0.28)' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ fontSize: '15px', color: '#0F172A' }}>
                Select{' '}
                {mediaLibraryTarget === 'leftImage'
                  ? 'Left Hero'
                  : mediaLibraryTarget === 'rightImage'
                    ? 'Right Hero'
                    : mediaLibraryTarget === 'aboutImage'
                      ? 'About Event'
                      : mediaLibraryTarget === 'ctaBannerImage'
                        ? 'CTA Banner'
                        : mediaLibraryTarget === 'credIcon'
                          ? 'Credibility Icon'
                          : mediaLibraryTarget.startsWith('recItem:')
                            ? 'Recognition Logo'
                            : mediaLibraryTarget.startsWith('showcasing:')
                              ? 'Showcasing Service'
                              : 'Intro'}{' '}
                Image
              </strong>
              <button type="button" onClick={() => setMediaLibraryTarget(null)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}>
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '16px', overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '12px' }}>
              {loadingMedia ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '24px', color: '#64748B', fontSize: '13px' }}>Loading media library...</div>
              ) : mediaItems.length === 0 ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '24px', color: '#64748B', fontSize: '13px' }}>No uploaded images yet. Upload an image first.</div>
              ) : (
                mediaItems.map((item) => (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => {
                      if (mediaLibraryTarget === 'introImage') {
                        updateSplitImage('introConfig', { url: item.url });
                      } else if (mediaLibraryTarget === 'aboutImage') {
                        updateSplitImage('aboutConfig', { url: item.url });
                      } else if (mediaLibraryTarget === 'ctaBannerImage') {
                        updateCtaBannerImage({ url: item.url });
                      } else if (mediaLibraryTarget === 'credIcon') {
                        updateCredibility({ iconType: 'custom', iconUrl: item.url });
                      } else if (mediaLibraryTarget.startsWith('recItem:')) {
                        const recId = mediaLibraryTarget.slice('recItem:'.length);
                        updateRecognitionItem(recId, { imageUrl: item.url });
                      } else if (mediaLibraryTarget.startsWith('showcasing:')) {
                        const scId = mediaLibraryTarget.slice('showcasing:'.length);
                        updateShowcasingItemImage(scId, { url: item.url });
                      } else if (mediaLibraryTarget === 'leftImage' || mediaLibraryTarget === 'rightImage') {
                        updateHeroImage(mediaLibraryTarget, { url: item.url });
                      }
                      setMediaLibraryTarget(null);
                      notify('Image selected from library');
                    }}
                    style={{ border: '1px solid #E2E8F0', borderRadius: '10px', padding: '6px', background: '#F8FAFC', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'center' }}
                  >
                    <img src={item.url} alt={item.filename} style={{ width: '100%', height: '84px', objectFit: 'cover', borderRadius: '6px' }} />
                    <span style={{ fontSize: '10px', color: '#475569', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.filename}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {notice && (
        <div style={{ position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', background: '#0F172A', color: '#FFFFFF', padding: '9px 18px', borderRadius: '9999px', fontSize: '13px', fontWeight: 600, zIndex: 50 }}>
          {notice}
        </div>
      )}
    </div>
  );
}
