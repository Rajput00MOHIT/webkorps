'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Monitor,
  Plus,
  Save,
  Smartphone,
  Tablet,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  CmsTechnology,
  EventIntroParagraphItem,
  TechnologyBenefitImageConfig,
  TechnologyBenefitItemConfig,
  TechnologyBenefitLayoutPreset,
  TechnologyBenefitsConfig,
  TechnologyDeliveryProcessConfig,
  TechnologyDeliveryProcessStepConfig,
  TechnologyFutureReadyConfig,
  TechnologyStackCategoryConfig,
  TechnologyStackLogoItem,
  TechnologyHeroConfig,
  TechnologyOverviewConfig,
  TechnologySectionItem,
  TechnologySectionType,
  TechnologyServiceAccordionItem,
  TechnologyServicesConfig,
  TechnologyStatus,
  TechnologyWhyChooseCardConfig,
  TechnologyWhyChooseConfig,
} from '@/lib/cms/types';
import { TechnologyPageView } from '@/components/cms/TechnologyPageView';

const SECTION_PRESETS: Array<{ type: TechnologySectionType; label: string }> = [
  { type: 'overview', label: 'Technology Overview' },
  { type: 'why_choose', label: 'Why Choose This Technology' },
  { type: 'services', label: 'Our Development Services' },
  { type: 'features', label: 'Key Features & Capabilities' },
  { type: 'advantages', label: 'Technology Advantages' },
  { type: 'process', label: 'Development Process' },
  { type: 'tools', label: 'Tools & Ecosystem' },
  { type: 'use_cases', label: 'Use Cases' },
  { type: 'industries', label: 'Industry Applications' },
  { type: 'case_studies', label: 'Case Studies' },
  { type: 'faqs', label: 'FAQs' },
  { type: 'related_technologies', label: 'Related Technologies' },
  { type: 'final_cta', label: 'Final CTA' },
];

export function TechnologySplitEditor({ initial }: { initial: CmsTechnology }) {
  const [tech, setTech] = useState<CmsTechnology>(initial);
  const [tab, setTab] = useState<'hero' | 'overview' | 'why_choose' | 'services' | 'future_ready' | 'delivery_process' | 'benefits' | 'sections' | 'details' | 'seo'>('hero');
  const [heroPanel, setHeroPanel] = useState<'badge_icon' | 'heading_desc' | 'cta_layout'>('badge_icon');
  const [overviewPanel, setOverviewPanel] = useState<'image_bg' | 'heading_copy' | 'cta_layout'>('image_bg');
  const [whyPanel, setWhyPanel] = useState<'header' | 'cards' | 'layout'>('cards');
  const [srvPanel, setSrvPanel] = useState<'items' | 'header' | 'style'>('items');
  const [benefitsPanel, setBenefitsPanel] = useState<'items' | 'header' | 'layout'>('items');
  const [activeBenefitId, setActiveBenefitId] = useState<string | null>(initial.benefitsConfig?.items?.[0]?.id ?? null);
  const [activeFrCatId, setActiveFrCatId] = useState<string | null>(initial.futureReadyConfig?.categories?.[0]?.id ?? null);
  const [dragCardIdx, setDragCardIdx] = useState<number | null>(null);
  const [dragSrvIdx, setDragSrvIdx] = useState<number | null>(null);
  const [dragBenIdx, setDragBenIdx] = useState<number | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [newSectionType, setNewSectionType] = useState<TechnologySectionType>('overview');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [mediaTarget, setMediaTarget] = useState<'heroIcon' | 'logo' | 'overviewImg' | 'overviewBg' | `sec:${string}` | `benImg:${string}` | `frLogo:${string}:${string}` | null>(null);
  const [mediaItems, setMediaItems] = useState<Array<{ filename: string; url: string }>>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);

  function notify(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice((c) => (c === msg ? null : c)), 3000);
  }

  async function save(nextStatus?: TechnologyStatus) {
    setSaving(true);
    try {
      const payload = nextStatus ? { ...tech, status: nextStatus } : tech;
      const res = await fetch(`/api/cms/technologies/${tech.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok && json.item) {
        setTech(json.item);
        notify(nextStatus === 'PUBLISHED' ? 'Technology published!' : `Saved (${json.item.status})`);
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

  async function openMediaLibrary(target: 'heroIcon' | 'logo' | 'overviewImg' | 'overviewBg' | `sec:${string}` | `benImg:${string}` | `frLogo:${string}:${string}`) {
    setMediaTarget(target);
    setLoadingMedia(true);
    try {
      const res = await fetch('/api/cms/media');
      const json = await res.json();
      if (res.ok && Array.isArray(json.items)) setMediaItems(json.items);
    } finally {
      setLoadingMedia(false);
    }
  }

  function updateHero(patch: Partial<TechnologyHeroConfig>) {
    setTech((prev) => ({ ...prev, heroConfig: { ...prev.heroConfig, ...patch } }));
  }

  function updateOverview(patch: Partial<TechnologyOverviewConfig>) {
    setTech((prev) => ({ ...prev, overviewConfig: { ...prev.overviewConfig, ...patch } }));
  }

  function updateOverviewImg(patch: Partial<TechnologyOverviewConfig['image']>) {
    setTech((prev) => ({
      ...prev,
      overviewConfig: { ...prev.overviewConfig, image: { ...prev.overviewConfig.image, ...patch } },
    }));
  }

  function updateOverviewBg(patch: Partial<TechnologyOverviewConfig['background']>) {
    setTech((prev) => ({
      ...prev,
      overviewConfig: { ...prev.overviewConfig, background: { ...prev.overviewConfig.background, ...patch } },
    }));
  }

  function updateOverviewHead(patch: Partial<TechnologyOverviewConfig['heading']>) {
    setTech((prev) => ({
      ...prev,
      overviewConfig: { ...prev.overviewConfig, heading: { ...prev.overviewConfig.heading, ...patch } },
    }));
  }

  function updateOverviewPara(id: string, patch: Partial<EventIntroParagraphItem>) {
    setTech((prev) => ({
      ...prev,
      overviewConfig: {
        ...prev.overviewConfig,
        paragraphs: prev.overviewConfig.paragraphs.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      },
    }));
  }

  function moveOverviewPara(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    const list = tech.overviewConfig.paragraphs;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    updateOverview({ paragraphs: next });
  }

  function updateOverviewCta(patch: Partial<TechnologyOverviewConfig['cta']>) {
    setTech((prev) => ({
      ...prev,
      overviewConfig: { ...prev.overviewConfig, cta: { ...prev.overviewConfig.cta, ...patch } },
    }));
  }

  function updateOverviewLayout(patch: Partial<TechnologyOverviewConfig['layout']>) {
    setTech((prev) => ({
      ...prev,
      overviewConfig: { ...prev.overviewConfig, layout: { ...prev.overviewConfig.layout, ...patch } },
    }));
  }

  function updateSection(id: string, patch: Partial<TechnologySectionItem>) {
    setTech((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  }

  function moveSection(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= tech.sections.length) return;
    const next = [...tech.sections];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setTech((prev) => ({ ...prev, sections: next }));
  }

  function addPresetSection(type: TechnologySectionType) {
    const label = SECTION_PRESETS.find((p) => p.type === type)?.label || 'Section';
    const newSec: TechnologySectionItem = {
      id: `tsec_${Date.now()}`,
      type,
      label,
      visible: true,
      heading: `${tech.name} ${label}`,
      highlightedText: tech.name,
      subheading: `Explore how Webkorps delivers ${label.toLowerCase()} with ${tech.name}.`,
      body: `Our engineering team builds scalable, secure ${tech.name} systems tailored to enterprise requirements.`,
      layout: type === 'final_cta' ? 'banner' : type === 'overview' ? 'split-right' : 'grid-3',
      backgroundColor: type === 'final_cta' ? '#0F172A' : '#FFFFFF',
      headingColor: type === 'final_cta' ? '#FFFFFF' : '#0F172A',
      textColor: type === 'final_cta' ? '#CBD5E1' : '#475569',
      paddingTopPx: 56,
      paddingBottomPx: 56,
      imageUrl: '',
      imageAlt: tech.name,
      imageWidthPercent: 46,
      imageHeightPx: 340,
      imageFit: 'cover',
      ctaLabel: type === 'final_cta' ? 'Discuss Your Project' : '',
      ctaUrl: '/contact-us',
      items: [
        { id: `ti_${Date.now()}_1`, title: 'Key Capability 1', description: 'Describe the engineering capability.' },
        { id: `ti_${Date.now()}_2`, title: 'Key Capability 2', description: 'Describe the engineering capability.' },
      ],
    };
    setTech((prev) => ({ ...prev, sections: [...prev.sections, newSec] }));
    setSelectedTarget(`section:${newSec.id}`);
    setTab('sections');
  }

  function handleSelectTarget(target: string) {
    setSelectedTarget(target);
    if (target.startsWith('hero:')) {
      setTab('hero');
      if (target === 'hero:badge' || target === 'hero:icon') setHeroPanel('badge_icon');
      else if (target === 'hero:heading' || target === 'hero:desc') setHeroPanel('heading_desc');
      else setHeroPanel('cta_layout');
    } else if (target.startsWith('overview:')) {
      setTab('overview');
      if (target === 'overview:image') setOverviewPanel('image_bg');
      else if (target === 'overview:heading' || target.startsWith('overview:para:')) setOverviewPanel('heading_copy');
      else setOverviewPanel('cta_layout');
    } else if (target.startsWith('why_choose:')) {
      setTab('why_choose');
      if (target === 'why_choose:header' || target === 'why_choose:subtitle') setWhyPanel('header');
      else if (target.startsWith('why_choose:card:')) setWhyPanel('cards');
      else setWhyPanel('layout');
    } else if (target.startsWith('services:')) {
      setTab('services');
      if (target === 'services:header' || target === 'services:subtitle') setSrvPanel('header');
      else setSrvPanel('items');
    } else if (target === 'future_ready' || target.startsWith('future_ready:')) {
      setTab('future_ready');
    } else if (target === 'delivery_process' || target.startsWith('delivery_process:')) {
      setTab('delivery_process');
    } else if (target.startsWith('benefits:')) {
      setTab('benefits');
      if (target === 'benefits:header' || target === 'benefits:subtitle') {
        setBenefitsPanel('header');
      } else if (target.startsWith('benefits:item:') || target.startsWith('benefits:image:')) {
        setBenefitsPanel('items');
        const id = target.split(':')[2];
        if (id) setActiveBenefitId(id);
      } else {
        setBenefitsPanel('layout');
      }
    } else if (target.startsWith('section:')) {
      setTab('sections');
    }
  }

  function updateWhy(patch: Partial<TechnologyWhyChooseConfig>) {
    setTech((prev) => ({ ...prev, whyChooseConfig: { ...prev.whyChooseConfig, ...patch } }));
  }

  function updateWhyHeader(patch: Partial<TechnologyWhyChooseConfig['header']>) {
    setTech((prev) => ({
      ...prev,
      whyChooseConfig: { ...prev.whyChooseConfig, header: { ...prev.whyChooseConfig.header, ...patch } },
    }));
  }

  function updateWhyLayout(patch: Partial<TechnologyWhyChooseConfig['layout']>) {
    setTech((prev) => ({
      ...prev,
      whyChooseConfig: { ...prev.whyChooseConfig, layout: { ...prev.whyChooseConfig.layout, ...patch } },
    }));
  }

  function updateWhyCard(id: string, patch: Partial<TechnologyWhyChooseCardConfig>) {
    setTech((prev) => ({
      ...prev,
      whyChooseConfig: {
        ...prev.whyChooseConfig,
        cards: prev.whyChooseConfig.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      },
    }));
  }

  function moveWhyCard(fromIdx: number, toIdx: number) {
    const list = tech.whyChooseConfig.cards;
    if (toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
    const next = [...list];
    const [item] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, item);
    updateWhy({ cards: next });
  }

  function updateServices(patch: Partial<TechnologyServicesConfig>) {
    setTech((prev) => ({ ...prev, servicesConfig: { ...prev.servicesConfig, ...patch } }));
  }

  function updateServicesHeader(patch: Partial<TechnologyServicesConfig['header']>) {
    setTech((prev) => ({
      ...prev,
      servicesConfig: { ...prev.servicesConfig, header: { ...prev.servicesConfig.header, ...patch } },
    }));
  }

  function updateServicesStyle(patch: Partial<TechnologyServicesConfig['style']>) {
    setTech((prev) => ({
      ...prev,
      servicesConfig: { ...prev.servicesConfig, style: { ...prev.servicesConfig.style, ...patch } },
    }));
  }

  function updateServicesLayout(patch: Partial<TechnologyServicesConfig['layout']>) {
    setTech((prev) => ({
      ...prev,
      servicesConfig: { ...prev.servicesConfig, layout: { ...prev.servicesConfig.layout, ...patch } },
    }));
  }

  function updateServiceItem(id: string, patch: Partial<TechnologyServiceAccordionItem>) {
    setTech((prev) => ({
      ...prev,
      servicesConfig: {
        ...prev.servicesConfig,
        items: prev.servicesConfig.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      },
    }));
  }

  function moveServiceItem(fromIdx: number, toIdx: number) {
    const list = tech.servicesConfig.items;
    if (toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
    const next = [...list];
    const [item] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, item);
    updateServices({ items: next });
  }

  function updateDeliveryProcess(patch: Partial<TechnologyDeliveryProcessConfig>) {
    setTech((prev) => ({
      ...prev,
      deliveryProcessConfig: {
        ...prev.deliveryProcessConfig,
        ...patch,
      },
    }));
  }

  function updateDeliveryStep(stepId: string, patch: Partial<TechnologyDeliveryProcessStepConfig>) {
    updateDeliveryProcess({
      steps: tech.deliveryProcessConfig.steps.map((s) => (s.id === stepId ? { ...s, ...patch } : s)),
    });
  }

  function moveDeliveryStep(index: number, dir: -1 | 1) {
    const next = [...tech.deliveryProcessConfig.steps];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    updateDeliveryProcess({ steps: next });
  }

  function updateBenefits(patch: Partial<TechnologyBenefitsConfig>) {
    setTech((prev) => ({
      ...prev,
      benefitsConfig: { ...prev.benefitsConfig, ...patch },
    }));
  }

  function updateBenefitsHeader(patch: Partial<TechnologyBenefitsConfig['header']>) {
    setTech((prev) => ({
      ...prev,
      benefitsConfig: {
        ...prev.benefitsConfig,
        header: { ...prev.benefitsConfig.header, ...patch },
      },
    }));
  }

  function updateBenefitsTypo(patch: Partial<TechnologyBenefitsConfig['typography']>) {
    setTech((prev) => ({
      ...prev,
      benefitsConfig: {
        ...prev.benefitsConfig,
        typography: { ...prev.benefitsConfig.typography, ...patch },
      },
    }));
  }

  function updateBenefitsLayout(patch: Partial<TechnologyBenefitsConfig['layout']>) {
    setTech((prev) => ({
      ...prev,
      benefitsConfig: {
        ...prev.benefitsConfig,
        layout: { ...prev.benefitsConfig.layout, ...patch },
      },
    }));
  }

  function updateBenefitItem(id: string, patch: Partial<TechnologyBenefitItemConfig>) {
    setTech((prev) => ({
      ...prev,
      benefitsConfig: {
        ...prev.benefitsConfig,
        items: prev.benefitsConfig.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      },
    }));
  }

  function updateBenefitImg(id: string, patch: Partial<TechnologyBenefitImageConfig>) {
    setTech((prev) => ({
      ...prev,
      benefitsConfig: {
        ...prev.benefitsConfig,
        items: prev.benefitsConfig.items.map((item) =>
          item.id === id ? { ...item, image: { ...item.image, ...patch } } : item
        ),
      },
    }));
  }

  function addBenefitItem() {
    const newId = `ben_${Date.now()}`;
    const newItem: TechnologyBenefitItemConfig = {
      id: newId,
      title: 'New Benefit',
      description: 'Describe how this capability helps your business.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: {
        url: '',
        alt: 'New benefit visual',
        widthPercent: 100,
        heightPx: 270,
        aspectRatio: 'auto',
        fit: 'contain',
        cropZoom: 1,
        cropX: 50,
        cropY: 50,
        borderRadius: 12,
        align: 'center',
      },
    };
    updateBenefits({ items: [...tech.benefitsConfig.items, newItem] });
    setActiveBenefitId(newId);
  }

  function duplicateBenefitItem(item: TechnologyBenefitItemConfig) {
    const newId = `ben_${Date.now()}`;
    const copy: TechnologyBenefitItemConfig = {
      ...item,
      id: newId,
      title: `${item.title} (Copy)`,
      image: { ...item.image },
    };
    const idx = tech.benefitsConfig.items.findIndex((x) => x.id === item.id);
    const next = [...tech.benefitsConfig.items];
    next.splice(idx + 1, 0, copy);
    updateBenefits({ items: next });
    setActiveBenefitId(newId);
  }

  function moveBenefitItem(fromIdx: number, toIdx: number) {
    const list = tech.benefitsConfig.items;
    if (toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
    const next = [...list];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    updateBenefits({ items: next });
  }

  function updateFutureReady(patch: Partial<TechnologyFutureReadyConfig>) {
    setTech((prev) => ({
      ...prev,
      futureReadyConfig: { ...prev.futureReadyConfig, ...patch },
    }));
  }

  function updateFrCategory(catId: string, patch: Partial<TechnologyStackCategoryConfig>) {
    updateFutureReady({
      categories: tech.futureReadyConfig.categories.map((c) => (c.id === catId ? { ...c, ...patch } : c)),
    });
  }

  function addFrCategory() {
    const id = `cat_${Date.now()}`;
    const nextCat: TechnologyStackCategoryConfig = {
      id,
      name: 'New Category',
      panelTitle: 'New Category',
      description: 'Describe this technology category.',
      visible: true,
      technologies: [],
    };
    updateFutureReady({ categories: [...tech.futureReadyConfig.categories, nextCat] });
    setActiveFrCatId(id);
  }

  function duplicateFrCategory(cat: TechnologyStackCategoryConfig) {
    const id = `cat_${Date.now()}`;
    const copy: TechnologyStackCategoryConfig = {
      ...cat,
      id,
      name: `${cat.name} (Copy)`,
      panelTitle: `${cat.panelTitle} (Copy)`,
      technologies: cat.technologies.map((t, i) => ({ ...t, id: `${t.id}_${Date.now()}_${i}` })),
    };
    const idx = tech.futureReadyConfig.categories.findIndex((c) => c.id === cat.id);
    const next = [...tech.futureReadyConfig.categories];
    next.splice(idx + 1, 0, copy);
    updateFutureReady({ categories: next });
    setActiveFrCatId(id);
  }

  function moveFrCategory(fromIdx: number, toIdx: number) {
    const list = tech.futureReadyConfig.categories;
    if (toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
    const next = [...list];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    updateFutureReady({ categories: next });
  }

  function addFrTech(catId: string) {
    const cat = tech.futureReadyConfig.categories.find((c) => c.id === catId);
    if (!cat) return;
    const newItem: TechnologyStackLogoItem = {
      id: `stk_${Date.now()}`,
      name: 'New Technology',
      label: 'NEW',
      builtinIconId: '',
      logoUrl: '',
      alt: 'New Technology',
      description: '',
      visible: true,
    };
    updateFrCategory(catId, { technologies: [...cat.technologies, newItem] });
  }

  function updateFrTech(catId: string, techItemId: string, patch: Partial<TechnologyStackLogoItem>) {
    const cat = tech.futureReadyConfig.categories.find((c) => c.id === catId);
    if (!cat) return;
    updateFrCategory(catId, {
      technologies: cat.technologies.map((t) => (t.id === techItemId ? { ...t, ...patch } : t)),
    });
  }

  function moveFrTech(catId: string, fromIdx: number, toIdx: number) {
    const cat = tech.futureReadyConfig.categories.find((c) => c.id === catId);
    if (!cat) return;
    const list = cat.technologies;
    if (toIdx < 0 || toIdx >= list.length || fromIdx === toIdx) return;
    const next = [...list];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    updateFrCategory(catId, { technologies: next });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#F1F5F9', fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
      <header style={{ height: '56px', background: '#0F172A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/admin/technologies" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={15} /> Technologies
          </Link>
          <span style={{ fontWeight: 700, fontSize: '14px' }}>{tech.name}</span>
          <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '9999px', background: tech.status === 'PUBLISHED' ? '#059669' : '#334155' }}>
            {tech.status}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" onClick={() => setPreviewMode('desktop')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'desktop' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }} title="Desktop"><Monitor size={14} /></button>
          <button type="button" onClick={() => setPreviewMode('tablet')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'tablet' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }} title="Tablet"><Tablet size={14} /></button>
          <button type="button" onClick={() => setPreviewMode('mobile')} style={{ padding: '6px 10px', borderRadius: '7px', border: '1px solid #334155', background: previewMode === 'mobile' ? '#1582C6' : '#1E293B', color: '#FFFFFF', cursor: 'pointer' }} title="Mobile"><Smartphone size={14} /></button>
          {tech.status === 'PUBLISHED' && (
            <Link href={`/technologies/${tech.slug}`} target="_blank" style={{ padding: '7px 12px', borderRadius: '7px', border: '1px solid #334155', color: '#7DD3FC', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ExternalLink size={13} /> View Live
            </Link>
          )}
          <button type="button" onClick={() => save()} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={() => save(tech.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED')} disabled={saving} style={{ padding: '7px 14px', borderRadius: '7px', border: 'none', background: tech.status === 'PUBLISHED' ? '#475569' : '#059669', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
            {tech.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '480px 1fr', flex: 1, minHeight: 0 }}>
        <aside style={{ background: '#FFFFFF', borderRight: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ display: 'flex', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
            {([
              ['hero', 'Hero'],
              ['overview', 'Overview'],
              ['why_choose', 'Why Choose'],
              ['services', 'Services'],
              ['future_ready', 'Tech Stack'],
              ['delivery_process', 'Process'],
              ['benefits', 'Benefits'],
              ['sections', `Sections (${tech.sections.length})`],
              ['details', 'Details'],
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

          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tab === 'hero' && (
              <>
                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['badge_icon', 'Badge & Icon'],
                    ['heading_desc', 'Heading & Desc'],
                    ['cta_layout', 'CTA & Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setHeroPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: heroPanel === pk ? '#1582C6' : 'transparent',
                        color: heroPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {heroPanel === 'badge_icon' && (
                  <div style={{ display: 'grid', gap: '10px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '11px', textTransform: 'uppercase', color: '#475569' }}>Badge Settings</strong>
                      <label style={{ fontSize: '11px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={tech.heroConfig.showBadge} onChange={(e) => updateHero({ showBadge: e.target.checked })} /> Show Badge
                      </label>
                    </div>
                    <input value={tech.heroConfig.badgeText} onChange={(e) => updateHero({ badgeText: e.target.value })} placeholder="Badge text (e.g. Ruby on Rails)" style={{ width: '100%', padding: '7px 9px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Bg Color</label>
                        <input type="color" value={tech.heroConfig.badgeBg} onChange={(e) => updateHero({ badgeBg: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Text Color</label>
                        <input type="color" value={tech.heroConfig.badgeColor} onChange={(e) => updateHero({ badgeColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Font Size</label>
                        <input type="number" min={11} max={24} value={tech.heroConfig.badgeFontSize} onChange={(e) => updateHero({ badgeFontSize: Number(e.target.value) || 15 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                    </div>

                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '11px', textTransform: 'uppercase', color: '#475569' }}>Technology Icon</strong>
                      <label style={{ fontSize: '11px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={tech.heroConfig.showIcon} onChange={(e) => updateHero({ showIcon: e.target.checked })} /> Show Icon
                      </label>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      {tech.heroConfig.iconUrl ? (
                        <img src={tech.heroConfig.iconUrl} alt="Hero icon" style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '8px', border: '1px solid #CBD5E1', background: '#FFFFFF', padding: '4px' }} />
                      ) : (
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: '#94A3B8' }}>None</div>
                      )}
                      <label style={{ padding: '6px 10px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Upload size={11} /> Upload
                        <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateHero({ iconUrl: url }))} />
                      </label>
                      <button type="button" onClick={() => openMediaLibrary('heroIcon')} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <ImageIcon size={11} /> Library
                      </button>
                      {tech.heroConfig.iconUrl && (
                        <button type="button" onClick={() => updateHero({ iconUrl: '' })} style={{ padding: '6px 9px', borderRadius: '6px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                          Remove
                        </button>
                      )}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Width px</label>
                        <input type="number" min={20} max={96} value={tech.heroConfig.iconWidth} onChange={(e) => updateHero({ iconWidth: Number(e.target.value) || 42 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Height px</label>
                        <input type="number" min={20} max={96} value={tech.heroConfig.iconHeight} onChange={(e) => updateHero({ iconHeight: Number(e.target.value) || 42 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Position</label>
                        <select value={tech.heroConfig.iconPosition} onChange={(e) => updateHero({ iconPosition: e.target.value as TechnologyHeroConfig['iconPosition'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                          <option value="inline-left">Inline Left</option>
                          <option value="above-heading">Above Heading</option>
                          <option value="inline-right">Inline Right</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {heroPanel === 'heading_desc' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Text</label>
                      <textarea rows={2} value={tech.heroConfig.headingText} onChange={(e) => updateHero({ headingText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px', fontWeight: 600 }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight Substring</label>
                        <input value={tech.heroConfig.highlightedText} onChange={(e) => updateHero({ highlightedText: e.target.value })} placeholder="Optional highlight" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight Color</label>
                        <input type="color" value={tech.heroConfig.highlightColor} onChange={(e) => updateHero({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Size (px)</label>
                        <input type="number" min={26} max={84} value={tech.heroConfig.headingFontSize} onChange={(e) => updateHero({ headingFontSize: Number(e.target.value) || 56 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Head Color</label>
                        <input type="color" value={tech.heroConfig.headingColor} onChange={(e) => updateHero({ headingColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                    <label style={{ fontSize: '11px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                      <input type="checkbox" checked={tech.heroConfig.showCursor} onChange={(e) => updateHero({ showCursor: e.target.checked })} />
                      Show Pointer Cursor Accent
                    </label>
                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Description</label>
                      <textarea rows={3} value={tech.heroConfig.descriptionText} onChange={(e) => updateHero({ descriptionText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Desc Size (px)</label>
                        <input type="number" min={13} max={28} value={tech.heroConfig.descFontSize} onChange={(e) => updateHero({ descFontSize: Number(e.target.value) || 18 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Desc Color</label>
                        <input type="color" value={tech.heroConfig.descColor} onChange={(e) => updateHero({ descColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                  </div>
                )}

                {heroPanel === 'cta_layout' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA Label</label>
                        <input value={tech.heroConfig.ctaLabel} onChange={(e) => updateHero({ ctaLabel: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA URL</label>
                        <input value={tech.heroConfig.ctaUrl} onChange={(e) => updateHero({ ctaUrl: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Btn Bg</label>
                        <input type="color" value={tech.heroConfig.ctaBgColor} onChange={(e) => updateHero({ ctaBgColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Btn Text</label>
                        <input type="color" value={tech.heroConfig.ctaTextColor} onChange={(e) => updateHero({ ctaTextColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '11px', fontWeight: 600 }}>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={tech.heroConfig.ctaOpenInNewTab} onChange={(e) => updateHero({ ctaOpenInNewTab: e.target.checked })} /> New Tab
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={tech.heroConfig.ctaShowIcon} onChange={(e) => updateHero({ ctaShowIcon: e.target.checked })} /> Arrow Icon
                      </label>
                    </div>
                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Background</label>
                        <select value={tech.heroConfig.bgMode} onChange={(e) => updateHero({ bgMode: e.target.value as TechnologyHeroConfig['bgMode'] })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="shared">Webkorps Shared Hero</option>
                          <option value="solid">Solid Color</option>
                          <option value="gradient">Subtle Gradient</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Alignment</label>
                        <select value={tech.heroConfig.contentAlign} onChange={(e) => {
                          const align = e.target.value as 'left' | 'center' | 'right';
                          updateHero({ contentAlign: align, headingAlign: align, descAlign: align });
                        }} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="center">Center</option>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Min Height px</label>
                        <input type="number" min={240} max={760} value={tech.heroConfig.minHeightPx} onChange={(e) => updateHero({ minHeightPx: Number(e.target.value) || 440 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Element Gap px</label>
                        <input type="number" min={8} max={48} value={tech.heroConfig.elementGapPx} onChange={(e) => updateHero({ elementGapPx: Number(e.target.value) || 20 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'overview' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Technology Overview</strong>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={tech.overviewConfig.visible} onChange={(e) => updateOverview({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['image_bg', 'Image & Bg'],
                    ['heading_copy', 'Heading & Copy'],
                    ['cta_layout', 'CTA & Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setOverviewPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: overviewPanel === pk ? '#1582C6' : 'transparent',
                        color: overviewPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {overviewPanel === 'image_bg' && (
                  <div style={{ display: 'grid', gap: '10px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      {tech.overviewConfig.image.url ? (
                        <img src={tech.overviewConfig.image.url} alt={tech.overviewConfig.image.alt} style={{ width: '56px', height: '42px', objectFit: tech.overviewConfig.image.fit, borderRadius: '6px', border: '1px solid #CBD5E1', background: '#0369A1' }} />
                      ) : (
                        <div style={{ width: '56px', height: '42px', borderRadius: '6px', border: '1px dashed #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: '#94A3B8' }}>Empty</div>
                      )}
                      <label style={{ padding: '6px 10px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Upload size={11} /> {tech.overviewConfig.image.url ? 'Replace' : 'Upload'}
                        <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateOverviewImg({ url }))} />
                      </label>
                      <button type="button" onClick={() => openMediaLibrary('overviewImg')} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <ImageIcon size={11} /> Library
                      </button>
                      {tech.overviewConfig.image.url && (
                        <button type="button" onClick={() => updateOverviewImg({ url: '' })} style={{ padding: '6px 9px', borderRadius: '6px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                          Remove
                        </button>
                      )}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Width %</label>
                        <input type="number" min={30} max={70} value={tech.overviewConfig.image.widthPercent} onChange={(e) => updateOverviewImg({ widthPercent: Number(e.target.value) || 52 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Height px</label>
                        <input type="number" min={240} max={800} value={tech.overviewConfig.image.heightPx} onChange={(e) => updateOverviewImg({ heightPx: Number(e.target.value) || 540 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Fit</label>
                        <select value={tech.overviewConfig.image.fit} onChange={(e) => updateOverviewImg({ fit: e.target.value as TechnologyOverviewConfig['image']['fit'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                          <option value="cover">Cover</option>
                          <option value="contain">Contain</option>
                          <option value="fill">Fill</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Zoom ({tech.overviewConfig.image.cropZoom}x)</label>
                        <input type="range" min={1} max={2.5} step={0.05} value={tech.overviewConfig.image.cropZoom} onChange={(e) => updateOverviewImg({ cropZoom: Number(e.target.value) })} style={{ width: '100%' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Focal X ({tech.overviewConfig.image.cropX}%)</label>
                        <input type="range" min={0} max={100} value={tech.overviewConfig.image.cropX} onChange={(e) => updateOverviewImg({ cropX: Number(e.target.value) })} style={{ width: '100%' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Focal Y ({tech.overviewConfig.image.cropY}%)</label>
                        <input type="range" min={0} max={100} value={tech.overviewConfig.image.cropY} onChange={(e) => updateOverviewImg({ cropY: Number(e.target.value) })} style={{ width: '100%' }} />
                      </div>
                    </div>
                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <strong style={{ fontSize: '10px', textTransform: 'uppercase', color: '#475569' }}>Left Visual Background</strong>
                    <select value={tech.overviewConfig.background.type} onChange={(e) => updateOverviewBg({ type: e.target.value as 'gradient' | 'solid' | 'image' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }}>
                      <option value="gradient">Blue Gradient</option>
                      <option value="solid">Solid Color</option>
                      <option value="image">Background Image</option>
                    </select>
                    {tech.overviewConfig.background.type === 'gradient' && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                        <input type="color" value={tech.overviewConfig.background.gradientStart} onChange={(e) => updateOverviewBg({ gradientStart: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        <input type="color" value={tech.overviewConfig.background.gradientEnd} onChange={(e) => updateOverviewBg({ gradientEnd: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        <input type="number" min={0} max={360} value={tech.overviewConfig.background.gradientAngle} onChange={(e) => updateOverviewBg({ gradientAngle: Number(e.target.value) })} style={{ width: '100%', padding: '4px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                    )}
                    {tech.overviewConfig.background.type === 'solid' && (
                      <input type="color" value={tech.overviewConfig.background.solidColor} onChange={(e) => updateOverviewBg({ solidColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    )}
                    {tech.overviewConfig.background.type === 'image' && (
                      <button type="button" onClick={() => openMediaLibrary('overviewBg')} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                        Select Background Image
                      </button>
                    )}
                  </div>
                )}

                {overviewPanel === 'heading_copy' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Text</label>
                      <textarea rows={2} value={tech.overviewConfig.heading.text} onChange={(e) => updateOverviewHead({ text: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px', fontWeight: 600 }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Size px</label>
                        <input type="number" min={20} max={64} value={tech.overviewConfig.heading.fontSize} onChange={(e) => updateOverviewHead({ fontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Color</label>
                        <input type="color" value={tech.overviewConfig.heading.color} onChange={(e) => updateOverviewHead({ color: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Align</label>
                        <select value={tech.overviewConfig.heading.align} onChange={(e) => updateOverviewHead({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                          <option value="left">Left</option>
                          <option value="center">Center</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>PARAGRAPHS ({tech.overviewConfig.paragraphs.length})</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateOverview({
                            paragraphs: [
                              ...tech.overviewConfig.paragraphs,
                              { id: `tov_p_${Date.now()}`, text: 'Add paragraph text here.', fontSize: 17, fontWeight: '400', lineHeight: 1.65, color: '#475569', align: 'left' },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '5px', padding: '4px 8px', fontSize: '10px', fontWeight: 700, cursor: 'pointer' }}
                      >
                        + Add Paragraph
                      </button>
                    </div>
                    {tech.overviewConfig.paragraphs.map((p, idx) => (
                      <div key={p.id} style={{ border: '1px solid #E2E8F0', borderRadius: '8px', padding: '8px', background: '#FFFFFF', display: 'grid', gap: '6px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '10px' }}>Paragraph {idx + 1}</strong>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button type="button" onClick={() => moveOverviewPara(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={12} /></button>
                            <button type="button" onClick={() => moveOverviewPara(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={12} /></button>
                            {tech.overviewConfig.paragraphs.length > 1 && (
                              <button type="button" onClick={() => updateOverview({ paragraphs: tech.overviewConfig.paragraphs.filter((x) => x.id !== p.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}><Trash2 size={12} /></button>
                            )}
                          </div>
                        </div>
                        <textarea rows={3} value={p.text} onChange={(e) => updateOverviewPara(p.id, { text: e.target.value })} style={{ width: '100%', padding: '6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                    ))}
                  </div>
                )}

                {overviewPanel === 'cta_layout' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA Label</label>
                        <input value={tech.overviewConfig.cta.label} onChange={(e) => updateOverviewCta({ label: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>CTA URL</label>
                        <input value={tech.overviewConfig.cta.url} onChange={(e) => updateOverviewCta({ url: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Image Position</label>
                        <select value={tech.overviewConfig.layout.imagePosition} onChange={(e) => updateOverviewLayout({ imagePosition: e.target.value as 'left' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Overlap (px)</label>
                        <input type="number" min={0} max={220} value={tech.overviewConfig.layout.overlapPx} onChange={(e) => updateOverviewLayout({ overlapPx: Number(e.target.value) })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Panel Bg</label>
                        <input type="color" value={tech.overviewConfig.layout.panelBackground} onChange={(e) => updateOverviewLayout({ panelBackground: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Panel Padding</label>
                        <input type="number" min={16} max={96} value={tech.overviewConfig.layout.panelPaddingPx} onChange={(e) => updateOverviewLayout({ panelPaddingPx: Number(e.target.value) || 52 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'why_choose' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Why Choose Webkorps</strong>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={tech.whyChooseConfig.visible} onChange={(e) => updateWhy({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['cards', `Cards (${tech.whyChooseConfig.cards.length})`],
                    ['header', 'Header'],
                    ['layout', 'Grid Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setWhyPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: whyPanel === pk ? '#1582C6' : 'transparent',
                        color: whyPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {whyPanel === 'header' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Text</label>
                      <textarea rows={2} value={tech.whyChooseConfig.header.headingText} onChange={(e) => updateWhyHeader({ headingText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px', fontWeight: 600 }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                        <input value={tech.whyChooseConfig.header.highlightedText} onChange={(e) => updateWhyHeader({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight Color</label>
                        <input type="color" value={tech.whyChooseConfig.header.highlightColor} onChange={(e) => updateWhyHeader({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Size (px)</label>
                        <input type="number" min={22} max={64} value={tech.whyChooseConfig.header.fontSize} onChange={(e) => updateWhyHeader({ fontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Align</label>
                        <select value={tech.whyChooseConfig.header.align} onChange={(e) => updateWhyHeader({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}>
                          <option value="center">Center</option>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                      <input value={tech.whyChooseConfig.header.subtitle} onChange={(e) => updateWhyHeader({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                  </div>
                )}

                {whyPanel === 'cards' && (
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>Drag cards to reorder</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateWhy({
                            cards: [
                              ...tech.whyChooseConfig.cards,
                              {
                                id: `wc_${Date.now()}`,
                                title: 'New Advantage',
                                description: 'Describe why clients choose Webkorps.',
                                icon: '',
                                url: '',
                                visible: true,
                                titleFontFamily: 'inherit',
                                titleFontSize: 21,
                                titleFontWeight: '700',
                                titleColor: '#0F172A',
                                descFontFamily: 'inherit',
                                descFontSize: 15,
                                descFontWeight: '400',
                                descColor: '#475569',
                                lineHeight: 1.55,
                                textAlign: 'left',
                                bgColor: '#FFFFFF',
                                widthPx: 0,
                                minHeightPx: 184,
                                paddingPx: 28,
                                borderColor: '#1887C9',
                                leftBorderWidth: 4,
                                borderRadius: 16,
                                shadow: 'md',
                                contentAlign: 'center',
                              },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={12} /> Add Card
                      </button>
                    </div>
                    {tech.whyChooseConfig.cards.map((card, idx) => (
                      <div
                        key={card.id}
                        draggable
                        onDragStart={() => setDragCardIdx(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragCardIdx !== null) moveWhyCard(dragCardIdx, idx);
                          setDragCardIdx(null);
                        }}
                        style={{
                          border: selectedTarget === `why_choose:card:${card.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0',
                          borderRadius: '10px',
                          padding: '10px',
                          background: '#F8FAFC',
                          display: 'grid',
                          gap: '6px',
                          opacity: card.visible ? 1 : 0.6,
                          cursor: 'grab',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '11px', color: '#0F172A' }}>{idx + 1}. {card.title || 'Card'}</strong>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button type="button" onClick={() => moveWhyCard(idx, idx - 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={12} /></button>
                            <button type="button" onClick={() => moveWhyCard(idx, idx + 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={12} /></button>
                            <button type="button" onClick={() => updateWhyCard(card.id, { visible: !card.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: card.visible ? '#1582C6' : '#94A3B8' }}>{card.visible ? <Eye size={12} /> : <EyeOff size={12} />}</button>
                            <button type="button" onClick={() => updateWhy({ cards: [...tech.whyChooseConfig.cards, { ...card, id: `wc_${Date.now()}`, title: `${card.title} (Copy)` }] })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#0F172A' }} title="Duplicate"><Copy size={12} /></button>
                            <button type="button" onClick={() => updateWhy({ cards: tech.whyChooseConfig.cards.filter((c) => c.id !== card.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}><Trash2 size={12} /></button>
                          </div>
                        </div>
                        <input value={card.title} onChange={(e) => updateWhyCard(card.id, { title: e.target.value })} placeholder="Card title" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                        <textarea rows={2} value={card.description} onChange={(e) => updateWhyCard(card.id, { description: e.target.value })} placeholder="Description" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '5px' }}>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Title px</label>
                            <input type="number" min={14} max={34} value={card.titleFontSize} onChange={(e) => updateWhyCard(card.id, { titleFontSize: Number(e.target.value) || 21 })} style={{ width: '100%', padding: '4px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Min H</label>
                            <input type="number" min={90} max={360} value={card.minHeightPx} onChange={(e) => updateWhyCard(card.id, { minHeightPx: Number(e.target.value) || 184 })} style={{ width: '100%', padding: '4px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Border</label>
                            <input type="color" value={card.borderColor} onChange={(e) => updateWhyCard(card.id, { borderColor: e.target.value })} style={{ width: '100%', height: '26px', borderRadius: '5px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Bg</label>
                            <input type="color" value={card.bgColor} onChange={(e) => updateWhyCard(card.id, { bgColor: e.target.value })} style={{ width: '100%', height: '26px', borderRadius: '5px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {whyPanel === 'layout' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Grid Preset</label>
                      <select
                        value={tech.whyChooseConfig.layout.preset}
                        onChange={(e) => {
                          const preset = e.target.value as TechnologyWhyChooseConfig['layout']['preset'];
                          const cols = preset === '1-col' ? 1 : preset === '2-col' ? 2 : preset === '4-col' ? 4 : 3;
                          updateWhyLayout({ preset, columns: cols });
                        }}
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }}
                      >
                        <option value="3-col">3-Column Grid (Default)</option>
                        <option value="2-col">2-Column Grid</option>
                        <option value="4-col">4-Column Grid</option>
                        <option value="1-col">Single-Column List</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Card Gap (px)</label>
                      <input type="number" min={8} max={64} value={tech.whyChooseConfig.layout.cardGapPx} onChange={(e) => updateWhyLayout({ cardGapPx: Number(e.target.value) || 24 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Row Gap (px)</label>
                      <input type="number" min={8} max={64} value={tech.whyChooseConfig.layout.rowGapPx} onChange={(e) => updateWhyLayout({ rowGapPx: Number(e.target.value) || 24 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Header Gap (px)</label>
                      <input type="number" min={12} max={96} value={tech.whyChooseConfig.layout.headerToCardsGapPx} onChange={(e) => updateWhyLayout({ headerToCardsGapPx: Number(e.target.value) || 44 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Section Bg</label>
                      <input type="color" value={tech.whyChooseConfig.layout.bgColor} onChange={(e) => updateWhyLayout({ bgColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'services' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', textTransform: 'uppercase', color: '#475569' }}>Development Services</strong>
                  <label style={{ fontSize: '12px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={tech.servicesConfig.visible} onChange={(e) => updateServices({ visible: e.target.checked })} />
                    Visible
                  </label>
                </div>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['items', `Services (${tech.servicesConfig.items.length})`],
                    ['header', 'Header'],
                    ['style', 'Style & Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setSrvPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: 'none',
                        background: srvPanel === pk ? '#1582C6' : 'transparent',
                        color: srvPanel === pk ? '#FFFFFF' : '#475569',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {srvPanel === 'header' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading Text</label>
                      <input value={tech.servicesConfig.header.headingText} onChange={(e) => updateServicesHeader({ headingText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px', fontWeight: 600 }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                        <input value={tech.servicesConfig.header.highlightedText} onChange={(e) => updateServicesHeader({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlight Color</label>
                        <input type="color" value={tech.servicesConfig.header.highlightColor} onChange={(e) => updateServicesHeader({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Font Size (px)</label>
                        <input type="number" min={22} max={64} value={tech.servicesConfig.header.fontSize} onChange={(e) => updateServicesHeader({ fontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Header Bg</label>
                        <input type="color" value={tech.servicesConfig.header.headerBg} onChange={(e) => updateServicesHeader({ headerBg: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', cursor: 'pointer' }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                      <input value={tech.servicesConfig.header.subtitle} onChange={(e) => updateServicesHeader({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', marginTop: '2px', fontSize: '12px' }} />
                    </div>
                  </div>
                )}

                {srvPanel === 'items' && (
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '8px 10px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Default Expanded</label>
                        <select value={tech.servicesConfig.defaultOpenId} onChange={(e) => updateServices({ defaultOpenId: e.target.value })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px', marginTop: '2px' }}>
                          {tech.servicesConfig.items.map((it) => (
                            <option key={it.id} value={it.id}>{it.title}</option>
                          ))}
                        </select>
                      </div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 600, paddingTop: '14px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={tech.servicesConfig.allowMultipleOpen} onChange={(e) => updateServices({ allowMultipleOpen: e.target.checked })} />
                        Allow Multiple Open
                      </label>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>Drag items to reorder</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateServices({
                            items: [
                              ...tech.servicesConfig.items,
                              { id: `srv_${Date.now()}`, title: 'New Service', description: 'Describe this service.', visible: true },
                            ],
                          })
                        }
                        style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={12} /> Add Service
                      </button>
                    </div>

                    {tech.servicesConfig.items.map((item, idx) => (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={() => setDragSrvIdx(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragSrvIdx !== null) moveServiceItem(dragSrvIdx, idx);
                          setDragSrvIdx(null);
                        }}
                        style={{
                          border: selectedTarget === `services:item:${item.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0',
                          borderRadius: '8px',
                          padding: '9px',
                          background: '#F8FAFC',
                          display: 'grid',
                          gap: '6px',
                          opacity: item.visible ? 1 : 0.6,
                          cursor: 'grab',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '11px', color: '#0F172A' }}>{idx + 1}. {item.title || 'Service'}</strong>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button type="button" onClick={() => moveServiceItem(idx, idx - 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={12} /></button>
                            <button type="button" onClick={() => moveServiceItem(idx, idx + 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={12} /></button>
                            <button type="button" onClick={() => updateServiceItem(item.id, { visible: !item.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: item.visible ? '#1582C6' : '#94A3B8' }}>{item.visible ? <Eye size={12} /> : <EyeOff size={12} />}</button>
                            <button type="button" onClick={() => updateServices({ items: [...tech.servicesConfig.items, { ...item, id: `srv_${Date.now()}`, title: `${item.title} (Copy)` }] })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#0F172A' }} title="Duplicate"><Copy size={12} /></button>
                            <button type="button" onClick={() => updateServices({ items: tech.servicesConfig.items.filter((x) => x.id !== item.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}><Trash2 size={12} /></button>
                          </div>
                        </div>
                        <input value={item.title} onChange={(e) => updateServiceItem(item.id, { title: e.target.value })} placeholder="Service title" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                        <textarea rows={2} value={item.description} onChange={(e) => updateServiceItem(item.id, { description: e.target.value })} placeholder="Short description" style={{ width: '100%', padding: '5px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                    ))}
                  </div>
                )}

                {srvPanel === 'style' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Title Size (px)</label>
                      <input type="number" min={14} max={32} value={tech.servicesConfig.style.titleFontSize} onChange={(e) => updateServicesStyle({ titleFontSize: Number(e.target.value) || 21 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Desc Size (px)</label>
                      <input type="number" min={12} max={22} value={tech.servicesConfig.style.descFontSize} onChange={(e) => updateServicesStyle({ descFontSize: Number(e.target.value) || 15 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Item Padding Y</label>
                      <input type="number" min={10} max={44} value={tech.servicesConfig.style.itemPaddingY} onChange={(e) => updateServicesStyle({ itemPaddingY: Number(e.target.value) || 22 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Divider px</label>
                      <input type="number" min={1} max={4} value={tech.servicesConfig.style.dividerThickness} onChange={(e) => updateServicesStyle({ dividerThickness: Number(e.target.value) || 1 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Divider Color</label>
                      <input type="color" value={tech.servicesConfig.style.dividerColor} onChange={(e) => updateServicesStyle({ dividerColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Icon Box Bg</label>
                      <input type="color" value={tech.servicesConfig.style.iconBg} onChange={(e) => updateServicesStyle({ iconBg: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Container Max W</label>
                      <input type="number" min={720} max={1440} value={tech.servicesConfig.layout.containerMaxWidthPx} onChange={(e) => updateServicesLayout({ containerMaxWidthPx: Number(e.target.value) || 1160 })} style={{ width: '100%', padding: '5px 6px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Section Bg</label>
                      <input type="color" value={tech.servicesConfig.layout.bgColor} onChange={(e) => updateServicesLayout({ bgColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'future_ready' && (
              <>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 700, color: '#0F172A', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={tech.futureReadyConfig.visible}
                    onChange={(e) => updateFutureReady({ visible: e.target.checked })}
                  />
                  Show &ldquo;Future-Ready Technology&rdquo; Section
                </label>

                <div style={{ display: 'grid', gap: '8px', padding: '10px', borderRadius: '8px', background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading</label>
                    <input value={tech.futureReadyConfig.headingText} onChange={(e) => updateFutureReady({ headingText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                    <input value={tech.futureReadyConfig.highlightedText} onChange={(e) => updateFutureReady({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                    <textarea rows={2} value={tech.futureReadyConfig.subtitle} onChange={(e) => updateFutureReady({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Default Active Category</label>
                    <select value={tech.futureReadyConfig.defaultActiveCategoryId} onChange={(e) => updateFutureReady({ defaultActiveCategoryId: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }}>
                      {tech.futureReadyConfig.categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={addFrCategory}
                  style={{ padding: '8px 12px', borderRadius: '8px', border: '1px dashed #1582C6', background: '#EFF8FF', color: '#1582C6', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Plus size={14} /> Add Category
                </button>

                {tech.futureReadyConfig.categories.map((cat, cIdx) => {
                  const isExpanded = activeFrCatId === cat.id;
                  return (
                    <div key={cat.id} style={{ border: isExpanded ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '10px', background: cat.visible ? '#FFFFFF' : '#F8FAFC', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setActiveFrCatId(isExpanded ? null : cat.id)}
                          style={{ border: 'none', background: 'transparent', padding: 0, textAlign: 'left', fontSize: '12px', fontWeight: 700, color: '#0F172A', cursor: 'pointer', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                        >
                          {cIdx + 1}. {cat.name} ({cat.technologies.length})
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <button type="button" onClick={() => updateFrCategory(cat.id, { visible: !cat.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: cat.visible ? '#1582C6' : '#94A3B8' }}>
                            {cat.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                          </button>
                          <button type="button" onClick={() => duplicateFrCategory(cat)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}>
                            <Copy size={13} />
                          </button>
                          <button type="button" disabled={cIdx === 0} onClick={() => moveFrCategory(cIdx, cIdx - 1)} style={{ border: 'none', background: 'transparent', cursor: cIdx === 0 ? 'not-allowed' : 'pointer', color: '#64748B', opacity: cIdx === 0 ? 0.4 : 1 }}>
                            <ArrowUp size={13} />
                          </button>
                          <button type="button" disabled={cIdx === tech.futureReadyConfig.categories.length - 1} onClick={() => moveFrCategory(cIdx, cIdx + 1)} style={{ border: 'none', background: 'transparent', cursor: cIdx === tech.futureReadyConfig.categories.length - 1 ? 'not-allowed' : 'pointer', color: '#64748B', opacity: cIdx === tech.futureReadyConfig.categories.length - 1 ? 0.4 : 1 }}>
                            <ArrowDown size={13} />
                          </button>
                          <button type="button" onClick={() => updateFutureReady({ categories: tech.futureReadyConfig.categories.filter((x) => x.id !== cat.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div style={{ display: 'grid', gap: '8px', paddingTop: '6px', borderTop: '1px solid #E2E8F0' }}>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Category Tab Name</label>
                            <input value={cat.name} onChange={(e) => updateFrCategory(cat.id, { name: e.target.value })} style={{ width: '100%', padding: '5px 7px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Right Panel Title</label>
                            <input value={cat.panelTitle} onChange={(e) => updateFrCategory(cat.id, { panelTitle: e.target.value })} style={{ width: '100%', padding: '5px 7px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                          </div>
                          <div>
                            <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Category Description</label>
                            <textarea rows={2} value={cat.description} onChange={(e) => updateFrCategory(cat.id, { description: e.target.value })} style={{ width: '100%', padding: '5px 7px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                            <strong style={{ fontSize: '10px', color: '#475569', textTransform: 'uppercase' }}>Technology Logos</strong>
                            <button type="button" onClick={() => addFrTech(cat.id)} style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '5px', padding: '4px 8px', fontSize: '10px', fontWeight: 700, cursor: 'pointer' }}>
                              + Add Logo
                            </button>
                          </div>

                          {cat.technologies.map((item, tIdx) => (
                            <div key={item.id} style={{ border: '1px solid #E2E8F0', borderRadius: '8px', padding: '8px', background: '#F8FAFC', display: 'grid', gap: '6px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '4px' }}>
                                <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F172A' }}>{item.name}</span>
                                <div style={{ display: 'flex', gap: '3px' }}>
                                  <button type="button" onClick={() => updateFrTech(cat.id, item.id, { visible: !item.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: item.visible ? '#1582C6' : '#94A3B8' }}>
                                    {item.visible ? <Eye size={12} /> : <EyeOff size={12} />}
                                  </button>
                                  <button type="button" disabled={tIdx === 0} onClick={() => moveFrTech(cat.id, tIdx, tIdx - 1)} style={{ border: 'none', background: 'transparent', cursor: tIdx === 0 ? 'not-allowed' : 'pointer', color: '#64748B', opacity: tIdx === 0 ? 0.4 : 1 }}>
                                    <ArrowUp size={12} />
                                  </button>
                                  <button type="button" disabled={tIdx === cat.technologies.length - 1} onClick={() => moveFrTech(cat.id, tIdx, tIdx + 1)} style={{ border: 'none', background: 'transparent', cursor: tIdx === cat.technologies.length - 1 ? 'not-allowed' : 'pointer', color: '#64748B', opacity: tIdx === cat.technologies.length - 1 ? 0.4 : 1 }}>
                                    <ArrowDown size={12} />
                                  </button>
                                  <button type="button" onClick={() => updateFrCategory(cat.id, { technologies: cat.technologies.filter((x) => x.id !== item.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}>
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                                <input value={item.name} onChange={(e) => updateFrTech(cat.id, item.id, { name: e.target.value })} placeholder="Name" style={{ padding: '4px 6px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                                <input value={item.label} onChange={(e) => updateFrTech(cat.id, item.id, { label: e.target.value })} placeholder="Tile Label" style={{ padding: '4px 6px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                                <label style={{ padding: '4px 8px', borderRadius: '5px', background: '#1582C6', color: '#FFFFFF', fontSize: '10px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                  <Upload size={10} /> Upload Logo
                                  <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateFrTech(cat.id, item.id, { logoUrl: url }))} />
                                </label>
                                <button type="button" onClick={() => openMediaLibrary(`frLogo:${cat.id}:${item.id}`)} style={{ padding: '4px 8px', borderRadius: '5px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '10px', fontWeight: 600, cursor: 'pointer' }}>
                                  Library
                                </button>
                                {item.logoUrl && (
                                  <button type="button" onClick={() => updateFrTech(cat.id, item.id, { logoUrl: '' })} style={{ padding: '4px 8px', borderRadius: '5px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '10px', fontWeight: 600, cursor: 'pointer' }}>
                                    Reset Logo
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            )}

            {tab === 'delivery_process' && (
              <>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 700, color: '#0F172A', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={tech.deliveryProcessConfig.visible}
                    onChange={(e) => updateDeliveryProcess({ visible: e.target.checked })}
                  />
                  Show &ldquo;A Proven Delivery Process&rdquo; Section
                </label>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', borderRadius: '8px', background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading</label>
                    <input
                      value={tech.deliveryProcessConfig.headingText}
                      onChange={(e) => updateDeliveryProcess({ headingText: e.target.value })}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                    <input
                      value={tech.deliveryProcessConfig.highlightedText}
                      onChange={(e) => updateDeliveryProcess({ highlightedText: e.target.value })}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                    <textarea
                      rows={2}
                      value={tech.deliveryProcessConfig.subtitle}
                      onChange={(e) => updateDeliveryProcess({ subtitle: e.target.value })}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', resize: 'vertical' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>
                    Process Steps ({tech.deliveryProcessConfig.steps.length})
                  </div>
                  {tech.deliveryProcessConfig.steps.map((step, idx) => (
                    <div key={step.id} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0', background: step.visible ? '#FFFFFF' : '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F172A' }}>Step {idx + 1}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#475569', cursor: 'pointer', marginRight: '4px' }}>
                            <input
                              type="checkbox"
                              checked={step.visible}
                              onChange={(e) => updateDeliveryStep(step.id, { visible: e.target.checked })}
                            />
                            Visible
                          </label>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveDeliveryStep(idx, -1)}
                            style={{ padding: '2px 6px', borderRadius: '4px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', cursor: idx === 0 ? 'not-allowed' : 'pointer', opacity: idx === 0 ? 0.5 : 1 }}
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            disabled={idx === tech.deliveryProcessConfig.steps.length - 1}
                            onClick={() => moveDeliveryStep(idx, 1)}
                            style={{ padding: '2px 6px', borderRadius: '4px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', cursor: idx === tech.deliveryProcessConfig.steps.length - 1 ? 'not-allowed' : 'pointer', opacity: idx === tech.deliveryProcessConfig.steps.length - 1 ? 0.5 : 1 }}
                          >
                            ↓
                          </button>
                        </div>
                      </div>
                      <input
                        value={step.title}
                        onChange={(e) => updateDeliveryStep(step.id, { title: e.target.value })}
                        placeholder="Step title"
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }}
                      />
                      <textarea
                        rows={2}
                        value={step.description}
                        onChange={(e) => updateDeliveryStep(step.id, { description: e.target.value })}
                        placeholder="Step description"
                        style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', resize: 'vertical' }}
                      />
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Icon</label>
                        <select
                          value={step.iconKey}
                          onChange={(e) => updateDeliveryStep(step.id, { iconKey: e.target.value as TechnologyDeliveryProcessStepConfig['iconKey'] })}
                          style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', background: '#FFFFFF' }}
                        >
                          <option value="product-vision">Product Vision (Lightbulb)</option>
                          <option value="discovery-requirements">Discovery & Requirements (Clipboard)</option>
                          <option value="architecture-ux">Architecture & UX (Layers)</option>
                          <option value="agile-development">Agile Development (Branch)</option>
                          <option value="testing-validation">Testing & Validation (Shield)</option>
                          <option value="launch-improvement">Launch & Improvement (Rocket)</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab === 'benefits' && (
              <>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 700, color: '#0F172A', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={tech.benefitsConfig.visible}
                    onChange={(e) => updateBenefits({ visible: e.target.checked })}
                  />
                  Show &ldquo;Benefits of {tech.name}&rdquo; Section
                </label>

                <div style={{ display: 'flex', gap: '4px', background: '#F1F5F9', padding: '4px', borderRadius: '8px' }}>
                  {([
                    ['items', `Benefits (${tech.benefitsConfig.items.length})`],
                    ['header', 'Header'],
                    ['layout', 'Layout'],
                  ] as const).map(([pk, plabel]) => (
                    <button
                      key={pk}
                      type="button"
                      onClick={() => setBenefitsPanel(pk)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        border: 'none',
                        borderRadius: '6px',
                        background: benefitsPanel === pk ? '#FFFFFF' : 'transparent',
                        color: benefitsPanel === pk ? '#0F172A' : '#64748B',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {plabel}
                    </button>
                  ))}
                </div>

                {benefitsPanel === 'header' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Heading</label>
                      <input value={tech.benefitsConfig.header.headingText} onChange={(e) => updateBenefitsHeader({ headingText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 64px', gap: '6px' }}>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Highlighted Text</label>
                        <input value={tech.benefitsConfig.header.highlightedText} onChange={(e) => updateBenefitsHeader({ highlightedText: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Color</label>
                        <input type="color" value={tech.benefitsConfig.header.highlightColor} onChange={(e) => updateBenefitsHeader({ highlightColor: e.target.value })} style={{ width: '100%', height: '30px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Size px</label>
                        <input type="number" min={22} max={64} value={tech.benefitsConfig.header.fontSize} onChange={(e) => updateBenefitsHeader({ fontSize: Number(e.target.value) || 40 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Text Color</label>
                        <input type="color" value={tech.benefitsConfig.header.color} onChange={(e) => updateBenefitsHeader({ color: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Align</label>
                        <select value={tech.benefitsConfig.header.align} onChange={(e) => updateBenefitsHeader({ align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                          <option value="center">Center</option>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                    <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Subtitle</label>
                      <textarea rows={2} value={tech.benefitsConfig.header.subtitle} onChange={(e) => updateBenefitsHeader({ subtitle: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Sub Size</label>
                        <input type="number" min={12} max={28} value={tech.benefitsConfig.header.subtitleFontSize} onChange={(e) => updateBenefitsHeader({ subtitleFontSize: Number(e.target.value) || 16 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Sub Color</label>
                        <input type="color" value={tech.benefitsConfig.header.subtitleColor} onChange={(e) => updateBenefitsHeader({ subtitleColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Sub Align</label>
                        <select value={tech.benefitsConfig.header.subtitleAlign} onChange={(e) => updateBenefitsHeader({ subtitleAlign: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                          <option value="center">Center</option>
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {benefitsPanel === 'items' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={addBenefitItem}
                      style={{ padding: '8px 12px', borderRadius: '8px', border: '1px dashed #1582C6', background: '#EFF8FF', color: '#1582C6', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <Plus size={14} /> Add Benefit
                    </button>

                    {tech.benefitsConfig.items.map((item, idx) => {
                      const isExpanded = activeBenefitId === item.id;
                      return (
                        <div
                          key={item.id}
                          draggable
                          onDragStart={() => setDragBenIdx(idx)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={() => {
                            if (dragBenIdx !== null) moveBenefitItem(dragBenIdx, idx);
                            setDragBenIdx(null);
                          }}
                          style={{
                            border: isExpanded ? '1.5px solid #1582C6' : '1px solid #E2E8F0',
                            borderRadius: '10px',
                            background: item.visible ? '#FFFFFF' : '#F8FAFC',
                            padding: '10px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                            <button
                              type="button"
                              onClick={() => setActiveBenefitId(isExpanded ? null : item.id)}
                              style={{ border: 'none', background: 'transparent', padding: 0, textAlign: 'left', fontSize: '12px', fontWeight: 700, color: '#0F172A', cursor: 'pointer', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                            >
                              {idx + 1}. {item.title || 'Untitled Benefit'}
                            </button>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <button type="button" title={item.visible ? 'Hide' : 'Show'} onClick={() => updateBenefitItem(item.id, { visible: !item.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: item.visible ? '#1582C6' : '#94A3B8' }}>
                                {item.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                              </button>
                              <button type="button" title="Duplicate" onClick={() => duplicateBenefitItem(item)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}>
                                <Copy size={13} />
                              </button>
                              <button type="button" disabled={idx === 0} onClick={() => moveBenefitItem(idx, idx - 1)} style={{ border: 'none', background: 'transparent', cursor: idx === 0 ? 'not-allowed' : 'pointer', color: '#64748B', opacity: idx === 0 ? 0.4 : 1 }}>
                                <ArrowUp size={13} />
                              </button>
                              <button type="button" disabled={idx === tech.benefitsConfig.items.length - 1} onClick={() => moveBenefitItem(idx, idx + 1)} style={{ border: 'none', background: 'transparent', cursor: idx === tech.benefitsConfig.items.length - 1 ? 'not-allowed' : 'pointer', color: '#64748B', opacity: idx === tech.benefitsConfig.items.length - 1 ? 0.4 : 1 }}>
                                <ArrowDown size={13} />
                              </button>
                              <button type="button" title="Delete" onClick={() => updateBenefits({ items: tech.benefitsConfig.items.filter((x) => x.id !== item.id) })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}>
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>

                          {isExpanded && (
                            <div style={{ display: 'grid', gap: '8px', paddingTop: '6px', borderTop: '1px solid #E2E8F0' }}>
                              <div>
                                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Benefit Title</label>
                                <input value={item.title} onChange={(e) => updateBenefitItem(item.id, { title: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                              </div>
                              <div>
                                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Short Description</label>
                                <textarea rows={2} value={item.description} onChange={(e) => updateBenefitItem(item.id, { description: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }} />
                              </div>
                              <div>
                                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Detailed Description (Optional)</label>
                                <textarea rows={2} value={item.detailedDescription || ''} onChange={(e) => updateBenefitItem(item.id, { detailedDescription: e.target.value })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                              </div>
                              <div>
                                <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Row Layout Override</label>
                                <select value={item.layoutOverride} onChange={(e) => updateBenefitItem(item.id, { layoutOverride: e.target.value as 'inherit' | TechnologyBenefitLayoutPreset })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }}>
                                  <option value="inherit">Inherit Section Layout</option>
                                  <option value="text-left">Text Left / Image Right</option>
                                  <option value="image-left">Image Left / Text Right</option>
                                  <option value="text-only">Text Only</option>
                                </select>
                              </div>

                              <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                              <strong style={{ fontSize: '10px', textTransform: 'uppercase', color: '#475569' }}>Benefit Image</strong>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                                {item.image.url && (
                                  <img src={item.image.url} alt={item.image.alt || item.title} style={{ width: '44px', height: '44px', objectFit: 'contain', borderRadius: '6px', background: '#F1F5F9', padding: '4px' }} />
                                )}
                                <label style={{ padding: '6px 10px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                  <Upload size={11} /> {item.image.url ? 'Replace' : 'Upload'}
                                  <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateBenefitImg(item.id, { url }))} />
                                </label>
                                <button type="button" onClick={() => openMediaLibrary(`benImg:${item.id}`)} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                  <ImageIcon size={11} /> Library
                                </button>
                                {item.image.url && (
                                  <button type="button" onClick={() => updateBenefitImg(item.id, { url: '' })} style={{ padding: '6px 9px', borderRadius: '6px', border: '1px solid #FECACA', background: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>
                                    Remove
                                  </button>
                                )}
                              </div>

                              <div>
                                <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Alt Text</label>
                                <input value={item.image.alt} onChange={(e) => updateBenefitImg(item.id, { alt: e.target.value })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                              </div>

                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Width %</label>
                                  <input type="number" min={30} max={100} value={item.image.widthPercent} onChange={(e) => updateBenefitImg(item.id, { widthPercent: Number(e.target.value) || 100 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Height px</label>
                                  <input type="number" min={0} max={600} value={item.image.heightPx} onChange={(e) => updateBenefitImg(item.id, { heightPx: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Aspect</label>
                                  <select value={item.image.aspectRatio} onChange={(e) => updateBenefitImg(item.id, { aspectRatio: e.target.value as TechnologyBenefitImageConfig['aspectRatio'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                                    <option value="auto">Auto</option>
                                    <option value="16/9">16:9</option>
                                    <option value="4/3">4:3</option>
                                    <option value="3/2">3:2</option>
                                    <option value="1/1">1:1</option>
                                  </select>
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Fit</label>
                                  <select value={item.image.fit} onChange={(e) => updateBenefitImg(item.id, { fit: e.target.value as TechnologyBenefitImageConfig['fit'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                                    <option value="contain">Contain</option>
                                    <option value="cover">Cover</option>
                                    <option value="fill">Fill</option>
                                  </select>
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Radius px</label>
                                  <input type="number" min={0} max={48} value={item.image.borderRadius} onChange={(e) => updateBenefitImg(item.id, { borderRadius: Number(e.target.value) || 0 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Align</label>
                                  <select value={item.image.align} onChange={(e) => updateBenefitImg(item.id, { align: e.target.value as 'left' | 'center' | 'right' })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                                    <option value="center">Center</option>
                                    <option value="left">Left</option>
                                    <option value="right">Right</option>
                                  </select>
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Zoom ({item.image.cropZoom}x)</label>
                                  <input type="range" min={1} max={2.5} step={0.05} value={item.image.cropZoom} onChange={(e) => updateBenefitImg(item.id, { cropZoom: Number(e.target.value) })} style={{ width: '100%' }} />
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Focal X ({item.image.cropX}%)</label>
                                  <input type="range" min={0} max={100} value={item.image.cropX} onChange={(e) => updateBenefitImg(item.id, { cropX: Number(e.target.value) })} style={{ width: '100%' }} />
                                </div>
                                <div>
                                  <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Focal Y ({item.image.cropY}%)</label>
                                  <input type="range" min={0} max={100} value={item.image.cropY} onChange={(e) => updateBenefitImg(item.id, { cropY: Number(e.target.value) })} style={{ width: '100%' }} />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div style={{ display: 'grid', gap: '8px', padding: '10px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                      <strong style={{ fontSize: '10px', textTransform: 'uppercase', color: '#475569' }}>Benefit Item Typography</strong>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Title Size</label>
                          <input type="number" min={18} max={48} value={tech.benefitsConfig.typography.titleFontSize} onChange={(e) => updateBenefitsTypo({ titleFontSize: Number(e.target.value) || 32 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Title Color</label>
                          <input type="color" value={tech.benefitsConfig.typography.titleColor} onChange={(e) => updateBenefitsTypo({ titleColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Title MaxW</label>
                          <input type="number" min={200} max={700} value={tech.benefitsConfig.typography.titleMaxWidthPx} onChange={(e) => updateBenefitsTypo({ titleMaxWidthPx: Number(e.target.value) || 360 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Desc Size</label>
                          <input type="number" min={12} max={24} value={tech.benefitsConfig.typography.descFontSize} onChange={(e) => updateBenefitsTypo({ descFontSize: Number(e.target.value) || 15 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Desc Color</label>
                          <input type="color" value={tech.benefitsConfig.typography.descColor} onChange={(e) => updateBenefitsTypo({ descColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Desc MaxW</label>
                          <input type="number" min={200} max={700} value={tech.benefitsConfig.typography.descMaxWidthPx} onChange={(e) => updateBenefitsTypo({ descMaxWidthPx: Number(e.target.value) || 360 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {benefitsPanel === 'layout' && (
                  <div style={{ display: 'grid', gap: '8px', padding: '12px', borderRadius: '10px', border: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>Layout Preset</label>
                      <select value={tech.benefitsConfig.layout.preset} onChange={(e) => updateBenefitsLayout({ preset: e.target.value as TechnologyBenefitLayoutPreset })} style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px' }}>
                        <option value="alternating">Alternating Layout</option>
                        <option value="text-left">Text Left / Image Right</option>
                        <option value="image-left">Image Left / Text Right</option>
                        <option value="text-only">Text Only</option>
                      </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Text Col %</label>
                        <input type="number" min={25} max={75} value={tech.benefitsConfig.layout.textColumnWidthPercent} onChange={(e) => updateBenefitsLayout({ textColumnWidthPercent: Number(e.target.value) || 46 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Image Col %</label>
                        <input type="number" min={25} max={75} value={tech.benefitsConfig.layout.imageColumnWidthPercent} onChange={(e) => updateBenefitsLayout({ imageColumnWidthPercent: Number(e.target.value) || 54 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Column Gap px</label>
                        <input type="number" min={16} max={120} value={tech.benefitsConfig.layout.columnGapPx} onChange={(e) => updateBenefitsLayout({ columnGapPx: Number(e.target.value) || 56 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Row Gap px</label>
                        <input type="number" min={16} max={140} value={tech.benefitsConfig.layout.rowGapPx} onChange={(e) => updateBenefitsLayout({ rowGapPx: Number(e.target.value) || 64 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Padding Top px</label>
                        <input type="number" min={24} max={160} value={tech.benefitsConfig.layout.paddingTopPx} onChange={(e) => updateBenefitsLayout({ paddingTopPx: Number(e.target.value) || 80 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Padding Bottom px</label>
                        <input type="number" min={24} max={160} value={tech.benefitsConfig.layout.paddingBottomPx} onChange={(e) => updateBenefitsLayout({ paddingBottomPx: Number(e.target.value) || 80 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Container MaxW</label>
                        <input type="number" min={800} max={1440} value={tech.benefitsConfig.layout.containerMaxWidthPx} onChange={(e) => updateBenefitsLayout({ containerMaxWidthPx: Number(e.target.value) || 1120 })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '9px', fontWeight: 700, color: '#64748B' }}>Section Bg</label>
                        <input type="color" value={tech.benefitsConfig.layout.bgColor} onChange={(e) => updateBenefitsLayout({ bgColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {tab === 'sections' && (
              <>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <select value={newSectionType} onChange={(e) => setNewSectionType(e.target.value as TechnologySectionType)} style={{ flex: 1, padding: '7px 8px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '12px' }}>
                    {SECTION_PRESETS.map((p) => (
                      <option key={p.type} value={p.type}>{p.label}</option>
                    ))}
                  </select>
                  <button type="button" onClick={() => addPresetSection(newSectionType)} style={{ padding: '7px 12px', borderRadius: '8px', border: 'none', background: '#1582C6', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Plus size={13} /> Add
                  </button>
                </div>

                {tech.sections.map((sec, idx) => (
                  <div key={sec.id} style={{ border: selectedTarget === `section:${sec.id}` ? '1.5px solid #1582C6' : '1px solid #E2E8F0', borderRadius: '10px', padding: '10px', background: '#F8FAFC', display: 'grid', gap: '8px', opacity: sec.visible ? 1 : 0.6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '12px', color: '#0F172A' }}>{idx + 1}. {sec.label}</strong>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button type="button" onClick={() => moveSection(idx, -1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowUp size={13} /></button>
                        <button type="button" onClick={() => moveSection(idx, 1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#64748B' }}><ArrowDown size={13} /></button>
                        <button type="button" onClick={() => updateSection(sec.id, { visible: !sec.visible })} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: sec.visible ? '#1582C6' : '#94A3B8' }}>{sec.visible ? <Eye size={13} /> : <EyeOff size={13} />}</button>
                        <button type="button" onClick={() => setTech((prev) => ({ ...prev, sections: [...prev.sections, { ...sec, id: `tsec_${Date.now()}`, label: `${sec.label} (Copy)` }] }))} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#0F172A' }} title="Duplicate"><Copy size={12} /></button>
                        <button type="button" onClick={() => setTech((prev) => ({ ...prev, sections: prev.sections.filter((s) => s.id !== sec.id) }))} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#DC2626' }}><Trash2 size={13} /></button>
                      </div>
                    </div>
                    <input value={sec.heading} onChange={(e) => updateSection(sec.id, { heading: e.target.value })} placeholder="Heading" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '12px', fontWeight: 600 }} />
                    <input value={sec.subheading} onChange={(e) => updateSection(sec.id, { subheading: e.target.value })} placeholder="Subheading" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                      <select value={sec.layout} onChange={(e) => updateSection(sec.id, { layout: e.target.value as TechnologySectionItem['layout'] })} style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }}>
                        <option value="grid-3">3-Column Grid</option>
                        <option value="grid-2">2-Column Grid</option>
                        <option value="list">List / FAQ</option>
                        <option value="split-right">Split (Image Right)</option>
                        <option value="split-left">Split (Image Left)</option>
                        <option value="banner">CTA Banner</option>
                      </select>
                      <input type="color" value={sec.backgroundColor} onChange={(e) => updateSection(sec.id, { backgroundColor: e.target.value })} style={{ width: '100%', height: '28px', borderRadius: '6px', border: '1px solid #CBD5E1', cursor: 'pointer' }} />
                    </div>
                    {(sec.layout === 'split-left' || sec.layout === 'split-right') && (
                      <>
                        <textarea rows={2} value={sec.body} onChange={(e) => updateSection(sec.id, { body: e.target.value })} placeholder="Body text" style={{ width: '100%', padding: '6px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <label style={{ padding: '4px 8px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '10px', fontWeight: 700, cursor: 'pointer' }}>
                            Upload Image
                            <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => updateSection(sec.id, { imageUrl: url }))} />
                          </label>
                          <button type="button" onClick={() => openMediaLibrary(`sec:${sec.id}`)} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '10px', fontWeight: 600, cursor: 'pointer' }}>Library</button>
                        </div>
                      </>
                    )}
                    {sec.layout === 'banner' && (
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        <input value={sec.ctaLabel} onChange={(e) => updateSection(sec.id, { ctaLabel: e.target.value })} placeholder="CTA Label" style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                        <input value={sec.ctaUrl} onChange={(e) => updateSection(sec.id, { ctaUrl: e.target.value })} placeholder="CTA URL" style={{ width: '100%', padding: '5px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '11px' }} />
                      </div>
                    )}
                    {sec.layout !== 'banner' && sec.layout !== 'split-left' && sec.layout !== 'split-right' && (
                      <div style={{ display: 'grid', gap: '6px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', fontWeight: 700, color: '#64748B' }}>ITEMS ({sec.items.length})</span>
                          <button
                            type="button"
                            onClick={() => updateSection(sec.id, { items: [...sec.items, { id: `ti_${Date.now()}`, title: 'New Item', description: 'Item description.' }] })}
                            style={{ border: 'none', background: '#EFF8FF', color: '#1582C6', borderRadius: '5px', padding: '3px 7px', fontSize: '10px', fontWeight: 700, cursor: 'pointer' }}
                          >
                            + Add Item
                          </button>
                        </div>
                        {sec.items.map((it) => (
                          <div key={it.id} style={{ display: 'grid', gap: '4px', padding: '6px', background: '#FFFFFF', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <input
                                value={it.title}
                                onChange={(e) => updateSection(sec.id, { items: sec.items.map((x) => (x.id === it.id ? { ...x, title: e.target.value } : x)) })}
                                style={{ flex: 1, padding: '4px 6px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px', fontWeight: 600 }}
                              />
                              <button type="button" onClick={() => updateSection(sec.id, { items: sec.items.filter((x) => x.id !== it.id) })} style={{ border: 'none', background: 'transparent', color: '#DC2626', cursor: 'pointer' }}><Trash2 size={11} /></button>
                            </div>
                            <input
                              value={it.description}
                              onChange={(e) => updateSection(sec.id, { items: sec.items.map((x) => (x.id === it.id ? { ...x, description: e.target.value } : x)) })}
                              style={{ width: '100%', padding: '4px 6px', borderRadius: '5px', border: '1px solid #CBD5E1', fontSize: '11px' }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {tab === 'details' && (
              <>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Technology Name</label>
                  <input value={tech.name} onChange={(e) => setTech({ ...tech, name: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px', fontWeight: 600 }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Slug</label>
                    <input value={tech.slug} onChange={(e) => setTech({ ...tech, slug: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Category</label>
                    <input value={tech.category} onChange={(e) => setTech({ ...tech, category: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Short Description</label>
                  <textarea rows={3} value={tech.shortDescription} onChange={(e) => setTech({ ...tech, shortDescription: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Listing Logo</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                    {tech.logoUrl && <img src={tech.logoUrl} alt={tech.name} style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '6px', border: '1px solid #CBD5E1' }} />}
                    <label style={{ padding: '6px 10px', borderRadius: '6px', background: '#1582C6', color: '#FFFFFF', fontSize: '11px', fontWeight: 700, cursor: 'pointer' }}>
                      Upload Logo
                      <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0], (url) => setTech({ ...tech, logoUrl: url }))} />
                    </label>
                    <button type="button" onClick={() => openMediaLibrary('logo')} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>Library</button>
                  </div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
                  <input type="checkbox" checked={tech.showOnListing} onChange={(e) => setTech({ ...tech, showOnListing: e.target.checked })} />
                  Show on /technologies Listing Page
                </label>
              </>
            )}

            {tab === 'seo' && (
              <>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Status</label>
                  <select value={tech.status} onChange={(e) => setTech({ ...tech, status: e.target.value as TechnologyStatus })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }}>
                    <option value="DRAFT">DRAFT</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
                {tech.status === 'SCHEDULED' && (
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Scheduled Publish At</label>
                    <input type="datetime-local" value={tech.scheduledAt || ''} onChange={(e) => setTech({ ...tech, scheduledAt: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                  </div>
                )}
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>SEO Title</label>
                  <input value={tech.seoTitle} onChange={(e) => setTech({ ...tech, seoTitle: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Meta Description</label>
                  <textarea rows={2} value={tech.seoDescription} onChange={(e) => setTech({ ...tech, seoDescription: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>Canonical URL</label>
                  <input value={tech.canonicalUrl} onChange={(e) => setTech({ ...tech, canonicalUrl: e.target.value })} style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #CBD5E1', marginTop: '4px' }} />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={tech.noIndex} onChange={(e) => setTech({ ...tech, noIndex: e.target.checked })} />
                  Hide from Search Engines (noindex)
                </label>
              </>
            )}
          </div>
        </aside>

        <section style={{ overflowY: 'auto', padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div style={{ width: previewMode === 'desktop' ? '100%' : previewMode === 'tablet' ? '768px' : '390px', maxWidth: '1160px', background: '#FFFFFF', borderRadius: '14px', boxShadow: '0 16px 40px rgba(15, 23, 42, 0.1)', overflow: 'hidden', transition: 'width 0.2s ease' }}>
            <TechnologyPageView
              tech={tech}
              isPreview
              editable
              selectedTarget={selectedTarget}
              onSelectTarget={handleSelectTarget}
            />
          </div>
        </section>
      </div>

      {mediaTarget && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 60, padding: '20px' }}>
          <div style={{ width: '100%', maxWidth: '640px', maxHeight: '80vh', background: '#FFFFFF', borderRadius: '14px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '15px' }}>Select Image from Media Library</strong>
              <button type="button" onClick={() => setMediaTarget(null)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ padding: '16px', overflowY: 'auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '10px' }}>
              {loadingMedia ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '24px', color: '#64748B' }}>Loading...</div>
              ) : (
                mediaItems.map((item) => (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => {
                      if (mediaTarget === 'heroIcon') updateHero({ iconUrl: item.url });
                      else if (mediaTarget === 'logo') setTech((p) => ({ ...p, logoUrl: item.url }));
                      else if (mediaTarget === 'overviewImg') updateOverviewImg({ url: item.url });
                      else if (mediaTarget === 'overviewBg') updateOverviewBg({ bgImageUrl: item.url });
                      else if (mediaTarget.startsWith('benImg:')) updateBenefitImg(mediaTarget.slice(7), { url: item.url });
                      else if (mediaTarget.startsWith('frLogo:')) {
                        const [, cId, tId] = mediaTarget.split(':');
                        if (cId && tId) updateFrTech(cId, tId, { logoUrl: item.url });
                      }
                      else if (mediaTarget.startsWith('sec:')) updateSection(mediaTarget.slice(4), { imageUrl: item.url });
                      setMediaTarget(null);
                      notify('Image selected');
                    }}
                    style={{ border: '1px solid #E2E8F0', borderRadius: '8px', padding: '6px', background: '#F8FAFC', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}
                  >
                    <img src={item.url} alt={item.filename} style={{ width: '100%', height: '76px', objectFit: 'contain', borderRadius: '4px' }} />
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
