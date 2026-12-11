'use client';

import React from 'react';
import { WizardState, STEPS_CONFIG } from './HowWeWorkTypes';

interface HowWeWorkPreviewProps {
  state: WizardState;
}

const STEP_CAPTIONS: Record<number, string> = {
  1: 'Defining your product foundation, audience, and core business goal.',
  2: 'Mapping essential capabilities and workflows into a clear product structure.',
  3: 'Crafting intuitive interfaces, visual hierarchy, and brand-aligned UX.',
  4: 'Engineering scalable frontend, backend, APIs, and cloud infrastructure.',
  5: 'Validating performance, security, usability, and cross-device reliability.',
  6: 'Launching smoothly and supporting continuous post-launch growth.',
};

export const HowWeWorkPreview: React.FC<HowWeWorkPreviewProps> = ({ state }) => {
  const {
    currentStep,
    productType,
    capabilities,
    designDirection,
    techCapabilities,
    qualityPriorities,
    postLaunchSupport,
  } = state;

  const activeStep = STEPS_CONFIG[currentStep - 1] || STEPS_CONFIG[0];

  const getCurrentSelectionText = (): string => {
    switch (activeStep.step) {
      case 1:
        return productType || 'Select a product category on the left';
      case 2:
        return capabilities.length > 0
          ? capabilities.join(' • ')
          : 'Select capabilities on the left';
      case 3:
        return designDirection || 'Select a design direction on the left';
      case 4:
        return techCapabilities.length > 0
          ? techCapabilities.join(' • ')
          : 'Select technical layers on the left';
      case 5:
        return qualityPriorities.length > 0
          ? qualityPriorities.join(' • ')
          : 'Select quality priorities on the left';
      case 6:
        return postLaunchSupport.length > 0
          ? postLaunchSupport.join(' • ')
          : 'Select post-launch support on the left';
      default:
        return '';
    }
  };

  const renderStepVector = () => {
    switch (activeStep.step) {
      /* STEP 1: Product Blueprint Vector */
      case 1: {
        const isMobile = productType === 'Mobile Application';
        const isAI = productType === 'AI-Powered Product';
        return (
          <svg
            key={`vec-1-${productType || 'none'}`}
            viewBox="0 0 480 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="wk-hww-vector-svg"
            aria-label="Product blueprint vector illustration"
          >
            <defs>
              <pattern id="hww-grid-1" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="480" height="320" rx="16" fill="#F8FAFC" />
            <rect width="480" height="320" rx="16" fill="url(#hww-grid-1)" />

            {isMobile ? (
              <g>
                <rect x="175" y="34" width="130" height="252" rx="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                <rect x="218" y="46" width="44" height="5" rx="2.5" fill="#CBD5E1" />
                <rect x="191" y="66" width="98" height="64" rx="10" fill="#EAF4FE" stroke="#1887C9" strokeWidth="1.5" />
                <circle cx="240" cy="98" r="14" fill="#1887C9" />
                <rect x="191" y="144" width="44" height="44" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
                <rect x="245" y="144" width="44" height="44" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
                <rect x="191" y="200" width="98" height="44" rx="8" fill="#F1F5F9" stroke="#CBD5E1" />
                <rect x="206" y="262" width="68" height="6" rx="3" fill="#0F172A" />
              </g>
            ) : isAI ? (
              <g>
                <line x1="120" y1="160" x2="240" y2="160" stroke="#1887C9" strokeWidth="2.5" strokeDasharray="5 5" />
                <line x1="240" y1="160" x2="360" y2="100" stroke="#1887C9" strokeWidth="2.5" />
                <line x1="240" y1="160" x2="360" y2="220" stroke="#1887C9" strokeWidth="2.5" />
                <rect x="56" y="132" width="76" height="56" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                <circle cx="94" cy="160" r="10" fill="#EAF4FE" stroke="#1887C9" strokeWidth="2" />
                <circle cx="240" cy="160" r="46" fill="#0F172A" />
                <circle cx="240" cy="160" r="32" fill="#1887C9" opacity="0.25" />
                <path d="M240 138L246 154L262 160L246 166L240 182L234 166L218 160L234 154L240 138Z" fill="#FFFFFF" />
                <rect x="348" y="74" width="76" height="52" rx="12" fill="#FFFFFF" stroke="#1887C9" strokeWidth="2" />
                <rect x="348" y="194" width="76" height="52" rx="12" fill="#FFFFFF" stroke="#1887C9" strokeWidth="2" />
                <rect x="364" y="94" width="44" height="10" rx="5" fill="#1887C9" />
                <rect x="364" y="214" width="44" height="10" rx="5" fill="#0F172A" />
              </g>
            ) : (
              <g>
                <rect x="64" y="46" width="352" height="228" rx="16" fill="#FFFFFF" stroke={productType ? '#1887C9' : '#CBD5E1'} strokeWidth="2" />
                <rect x="64" y="46" width="352" height="34" rx="16" fill="#F1F5F9" />
                <circle cx="86" cy="63" r="4.5" fill="#CBD5E1" />
                <circle cx="100" cy="63" r="4.5" fill="#CBD5E1" />
                <circle cx="114" cy="63" r="4.5" fill="#CBD5E1" />
                <rect x="86" y="96" width="180" height="72" rx="10" fill={productType ? '#EAF4FE' : '#F8FAFC'} stroke={productType ? '#1887C9' : '#CBD5E1'} strokeWidth="1.5" />
                <rect x="102" y="114" width="108" height="10" rx="5" fill={productType ? '#0F172A' : '#CBD5E1'} />
                <rect x="102" y="132" width="76" height="8" rx="4" fill="#94A3B8" />
                <rect x="282" y="96" width="112" height="72" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="86" y="184" width="96" height="68" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="194" y="184" width="96" height="68" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
                <rect x="302" y="184" width="92" height="68" rx="10" fill={productType ? '#1887C9' : '#F8FAFC'} opacity={productType ? 0.14 : 1} stroke={productType ? '#1887C9' : '#E2E8F0'} strokeWidth="1.5" />
              </g>
            )}
          </svg>
        );
      }

      /* STEP 2: Modular Capability Nodes Vector */
      case 2: {
        const nodes = [
          { x: 96, y: 78 },
          { x: 240, y: 58 },
          { x: 384, y: 78 },
          { x: 76, y: 164 },
          { x: 404, y: 164 },
          { x: 96, y: 248 },
          { x: 240, y: 266 },
          { x: 384, y: 248 },
        ];
        const count = capabilities.length;
        return (
          <svg
            key={`vec-2-${count}`}
            viewBox="0 0 480 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="wk-hww-vector-svg"
            aria-label="Modular capabilities vector diagram"
          >
            <rect width="480" height="320" rx="16" fill="#F8FAFC" />
            {nodes.map((n, idx) => {
              const active = idx < count;
              return (
                <g key={idx}>
                  <line
                    x1="240"
                    y1="160"
                    x2={n.x}
                    y2={n.y}
                    stroke={active ? '#1887C9' : '#E2E8F0'}
                    strokeWidth={active ? '2.5' : '1.5'}
                    strokeDasharray={active ? undefined : '4 4'}
                  />
                  <rect
                    x={n.x - 30}
                    y={n.y - 18}
                    width="60"
                    height="36"
                    rx="10"
                    fill={active ? '#EAF4FE' : '#FFFFFF'}
                    stroke={active ? '#1887C9' : '#CBD5E1'}
                    strokeWidth={active ? '2' : '1.5'}
                  />
                  <circle
                    cx={n.x - 12}
                    cy={n.y}
                    r="5"
                    fill={active ? '#1887C9' : '#CBD5E1'}
                  />
                  <rect
                    x={n.x - 1}
                    y={n.y - 4}
                    width="20"
                    height="8"
                    rx="4"
                    fill={active ? '#0F172A' : '#E2E8F0'}
                  />
                </g>
              );
            })}
            <circle cx="240" cy="160" r="40" fill="#0F172A" />
            <circle cx="240" cy="160" r="28" fill="#1887C9" />
            <path d="M232 160H248M240 152V168" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      }

      /* STEP 3: Art Direction Vector */
      case 3: {
        const isBold = designDirection === 'Bold & Expressive';
        const isMinimal = designDirection === 'Minimal & Clean';
        const rx = isMinimal ? 6 : isBold ? 20 : 14;
        return (
          <svg
            key={`vec-3-${designDirection || 'default'}`}
            viewBox="0 0 480 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="wk-hww-vector-svg"
            aria-label="Design direction vector illustration"
          >
            <rect width="480" height="320" rx="16" fill="#F8FAFC" />
            {/* Main Artboard */}
            <rect
              x="54"
              y="38"
              width="372"
              height="244"
              rx={rx}
              fill={isBold ? '#0F172A' : '#FFFFFF'}
              stroke={designDirection ? '#1887C9' : '#CBD5E1'}
              strokeWidth="2"
            />
            {/* Aa Specimen Block */}
            <rect
              x="78"
              y="64"
              width="96"
              height="96"
              rx={rx}
              fill={isBold ? '#1887C9' : '#EAF4FE'}
            />
            <text
              x="126"
              y="124"
              textAnchor="middle"
              fill={isBold ? '#FFFFFF' : '#1887C9'}
              fontSize="36"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Aa
            </text>
            {/* Swatch Circles */}
            <circle cx="322" cy="84" r="12" fill="#0F172A" stroke="#CBD5E1" />
            <circle cx="354" cy="84" r="12" fill="#1887C9" />
            <circle cx="386" cy="84" r="12" fill="#38BDF8" />
            {/* Layout Lines */}
            <rect x="194" y="72" width="96" height="12" rx="6" fill={isBold ? '#FFFFFF' : '#0F172A'} />
            <rect x="194" y="96" width="140" height="8" rx="4" fill="#94A3B8" />
            <rect x="194" y="114" width="110" height="8" rx="4" fill="#CBD5E1" />
            {/* Component Preview */}
            <rect
              x="78"
              y="180"
              width="154"
              height="78"
              rx={rx}
              fill={isBold ? '#1E293B' : '#F8FAFC'}
              stroke={isBold ? '#334155' : '#E2E8F0'}
            />
            <rect
              x="248"
              y="180"
              width="154"
              height="78"
              rx={rx}
              fill={isBold ? '#1E293B' : '#F8FAFC'}
              stroke={isBold ? '#334155' : '#E2E8F0'}
            />
            <rect x="96" y="200" width="72" height="10" rx="5" fill="#1887C9" />
            <rect x="96" y="220" width="112" height="8" rx="4" fill="#94A3B8" />
            <rect x="266" y="206" width="118" height="28" rx={rx} fill="#1887C9" />
          </svg>
        );
      }

      /* STEP 4: Layered Technical Architecture Vector */
      case 4: {
        const layers = [
          { y: 46, active: techCapabilities.some((t) => t.includes('Frontend') || t.includes('Mobile')) },
          { y: 108, active: techCapabilities.some((t) => t.includes('Backend') || t.includes('API')) },
          { y: 170, active: techCapabilities.some((t) => t.includes('AI') || t.includes('Third-party')) },
          { y: 232, active: techCapabilities.some((t) => t.includes('Database') || t.includes('Cloud')) },
        ];
        return (
          <svg
            key={`vec-4-${techCapabilities.length}`}
            viewBox="0 0 480 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="wk-hww-vector-svg"
            aria-label="Layered technical architecture vector diagram"
          >
            <rect width="480" height="320" rx="16" fill="#F8FAFC" />
            {layers.map((layer, idx) => (
              <g key={idx}>
                {idx < layers.length - 1 && (
                  <line
                    x1="240"
                    y1={layer.y + 42}
                    x2="240"
                    y2={layer.y + 62}
                    stroke={layer.active ? '#1887C9' : '#CBD5E1'}
                    strokeWidth="2.5"
                  />
                )}
                <rect
                  x="84"
                  y={layer.y}
                  width="312"
                  height="42"
                  rx="12"
                  fill={layer.active ? '#EAF4FE' : '#FFFFFF'}
                  stroke={layer.active ? '#1887C9' : '#CBD5E1'}
                  strokeWidth={layer.active ? '2' : '1.5'}
                />
                <circle
                  cx="112"
                  cy={layer.y + 21}
                  r="8"
                  fill={layer.active ? '#1887C9' : '#E2E8F0'}
                />
                <rect
                  x="132"
                  y={layer.y + 16}
                  width="120"
                  height="10"
                  rx="5"
                  fill={layer.active ? '#0F172A' : '#CBD5E1'}
                />
                <rect
                  x="320"
                  y={layer.y + 16}
                  width="54"
                  height="10"
                  rx="5"
                  fill={layer.active ? '#1887C9' : '#E2E8F0'}
                />
              </g>
            ))}
          </svg>
        );
      }

      /* STEP 5: Quality Assurance Shield Vector */
      case 5: {
        const count = qualityPriorities.length;
        const checkpoints = [
          { x: 92, y: 84 },
          { x: 388, y: 84 },
          { x: 76, y: 164 },
          { x: 404, y: 164 },
          { x: 92, y: 242 },
          { x: 388, y: 242 },
        ];
        return (
          <svg
            key={`vec-5-${count}`}
            viewBox="0 0 480 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="wk-hww-vector-svg"
            aria-label="Quality assurance shield vector illustration"
          >
            <rect width="480" height="320" rx="16" fill="#F8FAFC" />
            <circle cx="240" cy="160" r="108" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="6 6" />
            {checkpoints.map((pt, idx) => {
              const active = idx < count;
              return (
                <g key={idx}>
                  <line
                    x1="240"
                    y1="160"
                    x2={pt.x}
                    y2={pt.y}
                    stroke={active ? '#1887C9' : '#E2E8F0'}
                    strokeWidth="2"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="16"
                    fill={active ? '#1887C9' : '#FFFFFF'}
                    stroke={active ? '#1887C9' : '#CBD5E1'}
                    strokeWidth="2"
                  />
                  <path
                    d={`M${pt.x - 5} ${pt.y}L${pt.x - 1} ${pt.y + 4}L${pt.x + 6} ${pt.y - 4}`}
                    stroke={active ? '#FFFFFF' : '#CBD5E1'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}
            <path
              d="M240 82L302 106V158C302 199 275 232 240 244C205 232 178 199 178 158V106L240 82Z"
              fill="#FFFFFF"
              stroke="#1887C9"
              strokeWidth="3"
            />
            <path
              d="M240 98L286 116V156C286 188 266 214 240 224C214 214 194 188 194 156V116L240 98Z"
              fill="#EAF4FE"
            />
            <path
              d="M222 160L235 173L260 146"
              stroke="#1887C9"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      }

      /* STEP 6: Launch & Growth Trajectory Vector */
      case 6:
      default: {
        const count = postLaunchSupport.length;
        const milestones = [
          { x: 96, y: 236 },
          { x: 192, y: 190 },
          { x: 288, y: 136 },
          { x: 384, y: 74 },
        ];
        return (
          <svg
            key={`vec-6-${count}`}
            viewBox="0 0 480 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="wk-hww-vector-svg"
            aria-label="Product launch and post-launch growth vector illustration"
          >
            <rect width="480" height="320" rx="16" fill="#F8FAFC" />
            <line x1="64" y1="262" x2="416" y2="262" stroke="#E2E8F0" strokeWidth="2" />
            <path
              d="M96 236 C 160 220, 240 164, 384 74"
              stroke="#1887C9"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M366 74 H384 V92"
              stroke="#1887C9"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {milestones.map((m, idx) => {
              const active = idx < Math.max(1, count);
              return (
                <g key={idx}>
                  <line
                    x1={m.x}
                    y1={m.y}
                    x2={m.x}
                    y2="262"
                    stroke="#CBD5E1"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="14"
                    fill={active ? '#1887C9' : '#FFFFFF'}
                    stroke="#1887C9"
                    strokeWidth="2.5"
                  />
                  <circle cx={m.x} cy={m.y} r="5" fill={active ? '#FFFFFF' : '#1887C9'} />
                </g>
              );
            })}
          </svg>
        );
      }
    }
  };

  return (
    <div className="wk-how-preview" aria-live="polite">
      <div className="wk-hww-clean-card">
        <div className="wk-hww-clean-card__visual-wrap">{renderStepVector()}</div>

        <div className="wk-hww-clean-card__footer">
          <div className="wk-hww-clean-card__meta">
            <span className="wk-hww-clean-card__step-tag">
              Step 0{activeStep.step} — {activeStep.label}
            </span>
            <p className="wk-hww-clean-card__caption">{STEP_CAPTIONS[activeStep.step]}</p>
          </div>

          <div className="wk-hww-clean-card__selection">
            <span className="wk-hww-clean-card__sel-label">Your Selection</span>
            <p className="wk-hww-clean-card__sel-val">{getCurrentSelectionText()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
