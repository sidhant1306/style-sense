import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CameraCapture } from '../common/CameraCapture';
import { api } from '../../services/api';

/* ── SVG Hair Type Icons (masculine men's hairstyle silhouettes) ── */
const StraightHairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="30" rx="11" ry="13" fill="#FFE0BD"/>
    {/* Ears */}
    <ellipse cx="16.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Straight hair — slick side-part, flat and smooth */}
    <path d="M17 22C17 14 21 10 28 10C35 10 39 14 39 22L39 24L37 23L35 24L33 23L31 24L29 23L27 24L25 23L23 24L21 23L19 24L17 23Z" fill="#3a3a3a"/>
    {/* Side part line */}
    <line x1="23" y1="11" x2="22" y2="23" stroke="#2a2a2a" strokeWidth="0.6"/>
    {/* Eyes */}
    <circle cx="24" cy="29" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="29" r="1.2" fill="#3a3a3a"/>
    {/* Nose & mouth */}
    <path d="M27 32L28 34L29 32" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="37" x2="30.5" y2="37" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
  </svg>
);

const WavyHairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="30" rx="11" ry="13" fill="#FFE0BD"/>
    <ellipse cx="16.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Wavy textured top — S-wave pattern flowing to one side */}
    <path d="M16 24C16 15 20 10 28 9C36 10 40 15 40 24C40 24 38 22 36 24C34 26 32 22 30 24C28 26 26 22 24 24C22 26 20 22 18 24C16 26 16 24 16 24Z" fill="#3a3a3a"/>
    {/* Wave texture lines */}
    <path d="M20 14C22 13 25 15 28 13C31 11 34 14 36 13" stroke="#4a4a4a" strokeWidth="0.7" fill="none"/>
    <path d="M19 17C21 16 24 18 27 16C30 14 33 17 36 16" stroke="#4a4a4a" strokeWidth="0.7" fill="none"/>
    {/* Eyes */}
    <circle cx="24" cy="29" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="29" r="1.2" fill="#3a3a3a"/>
    <path d="M27 32L28 34L29 32" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="37" x2="30.5" y2="37" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
  </svg>
);

const CurlyHairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="30" rx="11" ry="13" fill="#FFE0BD"/>
    <ellipse cx="16.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Curly hair — visible spiral curls on top */}
    <path d="M16 25C16 16 20 10 28 9C36 10 40 16 40 25L38 24L36 26L34 24L32 26L30 24L28 26L26 24L24 26L22 24L20 26L18 24Z" fill="#3a3a3a"/>
    {/* Curl circles across the top */}
    <circle cx="21" cy="13" r="2.5" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="0.4"/>
    <circle cx="28" cy="11" r="2.8" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="0.4"/>
    <circle cx="35" cy="13" r="2.5" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="0.4"/>
    <circle cx="24.5" cy="15" r="2.2" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="0.4"/>
    <circle cx="31.5" cy="15" r="2.2" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="0.4"/>
    {/* Eyes */}
    <circle cx="24" cy="29" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="29" r="1.2" fill="#3a3a3a"/>
    <path d="M27 32L28 34L29 32" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="37" x2="30.5" y2="37" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
  </svg>
);

const CoilyHairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="31" rx="11" ry="13" fill="#FFE0BD"/>
    <ellipse cx="16.5" cy="31" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="31" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Coily / afro hair — rounded volume on top */}
    <ellipse cx="28" cy="16" rx="16" ry="13" fill="#3a3a3a"/>
    {/* Zig-zag texture lines */}
    <path d="M18 10L19 12L20 10L21 12L22 10L23 12L24 10" stroke="#4a4a4a" strokeWidth="0.6" fill="none"/>
    <path d="M26 8L27 10L28 8L29 10L30 8L31 10L32 8" stroke="#4a4a4a" strokeWidth="0.6" fill="none"/>
    <path d="M33 10L34 12L35 10L36 12L37 10L38 12" stroke="#4a4a4a" strokeWidth="0.6" fill="none"/>
    <path d="M20 14L21 16L22 14L23 16L24 14L25 16" stroke="#4a4a4a" strokeWidth="0.6" fill="none"/>
    <path d="M30 14L31 16L32 14L33 16L34 14L35 16" stroke="#4a4a4a" strokeWidth="0.6" fill="none"/>
    {/* Eyes */}
    <circle cx="24" cy="30" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="30" r="1.2" fill="#3a3a3a"/>
    <path d="M27 33L28 35L29 33" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="38" x2="30.5" y2="38" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
  </svg>
);

/* ── SVG Hair Length Icons (masculine) ── */
const ShortHairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="30" rx="11" ry="13" fill="#FFE0BD"/>
    <ellipse cx="16.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Buzz cut — very thin layer of hair, close-cropped */}
    <path d="M17 23C17 15 21 11 28 11C35 11 39 15 39 23L39 24L17 24Z" fill="#3a3a3a"/>
    {/* Buzz texture dots */}
    <circle cx="22" cy="16" r="0.6" fill="#4a4a4a"/>
    <circle cx="25" cy="14" r="0.6" fill="#4a4a4a"/>
    <circle cx="28" cy="13" r="0.6" fill="#4a4a4a"/>
    <circle cx="31" cy="14" r="0.6" fill="#4a4a4a"/>
    <circle cx="34" cy="16" r="0.6" fill="#4a4a4a"/>
    <circle cx="24" cy="18" r="0.6" fill="#4a4a4a"/>
    <circle cx="28" cy="17" r="0.6" fill="#4a4a4a"/>
    <circle cx="32" cy="18" r="0.6" fill="#4a4a4a"/>
    {/* Eyes */}
    <circle cx="24" cy="29" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="29" r="1.2" fill="#3a3a3a"/>
    <path d="M27 32L28 34L29 32" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="37" x2="30.5" y2="37" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
    {/* Length indicator */}
    <line x1="42" y1="12" x2="42" y2="24" stroke="#6b6b6b" strokeWidth="0.8" strokeDasharray="2 2"/>
    <line x1="40" y1="12" x2="44" y2="12" stroke="#6b6b6b" strokeWidth="0.8"/>
    <line x1="40" y1="24" x2="44" y2="24" stroke="#6b6b6b" strokeWidth="0.8"/>
  </svg>
);

const MediumHairIcon = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="30" rx="11" ry="13" fill="#FFE0BD"/>
    <ellipse cx="16.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Medium length — classic textured crop, hair on top with volume */}
    <path d="M16 24C16 14 20 9 28 9C36 9 40 14 40 24L38 22L36 24L34 22L32 24L30 22L28 24L26 22L24 24L22 22L20 24L18 22Z" fill="#3a3a3a"/>
    {/* Side hair covering ears partially */}
    <rect x="15" y="22" width="3" height="10" rx="1.5" fill="#3a3a3a"/>
    <rect x="38" y="22" width="3" height="10" rx="1.5" fill="#3a3a3a"/>
    {/* Eyes */}
    <circle cx="24" cy="29" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="29" r="1.2" fill="#3a3a3a"/>
    <path d="M27 32L28 34L29 32" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="37" x2="30.5" y2="37" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
    {/* Length indicator */}
    <line x1="44" y1="9" x2="44" y2="32" stroke="#6b6b6b" strokeWidth="0.8" strokeDasharray="2 2"/>
    <line x1="42" y1="9" x2="46" y2="9" stroke="#6b6b6b" strokeWidth="0.8"/>
    <line x1="42" y1="32" x2="46" y2="32" stroke="#6b6b6b" strokeWidth="0.8"/>
  </svg>
);

const LongHairIcon = () => (
  <svg width="56" height="60" viewBox="0 0 56 60" fill="none">
    {/* Male head */}
    <ellipse cx="28" cy="30" rx="11" ry="13" fill="#FFE0BD"/>
    <ellipse cx="16.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    <ellipse cx="39.5" cy="30" rx="2" ry="3" fill="#F5CBA7"/>
    {/* Long flowing hair — past shoulders */}
    <path d="M15 24C15 13 19 8 28 8C37 8 41 13 41 24L41 26L41 40C41 44 38 46 36 46L35 42L33 46L31 42L28 46L25 42L23 46L21 42L20 46C18 46 15 44 15 40Z" fill="#3a3a3a"/>
    {/* Hair texture lines */}
    <path d="M20 20L19 35" stroke="#4a4a4a" strokeWidth="0.5" fill="none"/>
    <path d="M24 18L23 38" stroke="#4a4a4a" strokeWidth="0.5" fill="none"/>
    <path d="M32 18L33 38" stroke="#4a4a4a" strokeWidth="0.5" fill="none"/>
    <path d="M36 20L37 35" stroke="#4a4a4a" strokeWidth="0.5" fill="none"/>
    {/* Face visible through hair */}
    <ellipse cx="28" cy="30" rx="9" ry="10" fill="#FFE0BD"/>
    {/* Eyes */}
    <circle cx="24" cy="29" r="1.2" fill="#3a3a3a"/>
    <circle cx="32" cy="29" r="1.2" fill="#3a3a3a"/>
    <path d="M27 32L28 34L29 32" stroke="#d4a574" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
    <line x1="25.5" y1="37" x2="30.5" y2="37" stroke="#d4a574" strokeWidth="0.6" strokeLinecap="round"/>
    {/* Length indicator */}
    <line x1="46" y1="8" x2="46" y2="46" stroke="#6b6b6b" strokeWidth="0.8" strokeDasharray="2 2"/>
    <line x1="44" y1="8" x2="48" y2="8" stroke="#6b6b6b" strokeWidth="0.8"/>
    <line x1="44" y1="46" x2="48" y2="46" stroke="#6b6b6b" strokeWidth="0.8"/>
  </svg>
);

/* ── SVG Hair Density Icons ── */
const ThinDensityIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="16" y="8" width="16" height="32" rx="8" stroke="#e0e0e0" strokeWidth="1"/>
    <line x1="20" y1="10" x2="20" y2="38" stroke="#3a3a3a" strokeWidth="1.2" strokeLinecap="round"/>
    <line x1="28" y1="12" x2="28" y2="36" stroke="#3a3a3a" strokeWidth="1.2" strokeLinecap="round"/>
    <line x1="24" y1="8" x2="24" y2="40" stroke="#3a3a3a" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const MediumDensityIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="14" y="8" width="20" height="32" rx="10" stroke="#e0e0e0" strokeWidth="1"/>
    <line x1="18" y1="10" x2="18" y2="38" stroke="#3a3a3a" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="22" y1="9" x2="22" y2="39" stroke="#3a3a3a" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="26" y1="9" x2="26" y2="39" stroke="#3a3a3a" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="30" y1="10" x2="30" y2="38" stroke="#3a3a3a" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const ThickDensityIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="12" y="8" width="24" height="32" rx="12" stroke="#e0e0e0" strokeWidth="1"/>
    <line x1="16" y1="10" x2="16" y2="38" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round"/>
    <line x1="20" y1="9" x2="20" y2="39" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round"/>
    <line x1="24" y1="8" x2="24" y2="40" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round"/>
    <line x1="28" y1="9" x2="28" y2="39" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round"/>
    <line x1="32" y1="10" x2="32" y2="38" stroke="#3a3a3a" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

/* ── Skin Tone Swatch (colored circle with arm/hand silhouette) ── */
const SkinToneSwatch = ({ color, highlight }) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" fill={color} stroke={highlight || color} strokeWidth="2"/>
    {/* Simple hand silhouette inside */}
    <path d="M20 30V22C20 21 20.5 20 21.5 20C22.5 20 23 21 23 22V18C23 17 23.5 16 24.5 16C25.5 16 26 17 26 18V22C26 21 26.5 20 27.5 20C28.5 20 29 21 29 22V24C29 23 29.5 22 30.5 22C31.5 22 32 23 32 24V30C32 34 29 36 25 36C21 36 20 34 20 30Z"
      fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8"/>
  </svg>
);

const SKIN_TONE_COLORS = {
  FAIR: '#FDECC8',
  LIGHT: '#F5CBA7',
  MEDIUM: '#D4A574',
  OLIVE: '#B8A88A',
  TAN: '#C68642',
  DARK: '#8D5524',
  DEEP: '#3B2219',
};

const HAIR_TYPES = [
  { value: 'STRAIGHT', icon: <StraightHairIcon />, label: 'Straight', desc: 'Falls flat, no bend' },
  { value: 'WAVY', icon: <WavyHairIcon />, label: 'Wavy', desc: 'Gentle S-shaped curves' },
  { value: 'CURLY', icon: <CurlyHairIcon />, label: 'Curly', desc: 'Defined spiral curls' },
  { value: 'COILY', icon: <CoilyHairIcon />, label: 'Coily', desc: 'Tight zig-zag pattern' },
];

const HAIR_LENGTHS = [
  { value: 'SHORT', icon: <ShortHairIcon />, label: 'Short', desc: 'Above the ears' },
  { value: 'MEDIUM', icon: <MediumHairIcon />, label: 'Medium', desc: 'Ear to chin level' },
  { value: 'LONG', icon: <LongHairIcon />, label: 'Long', desc: 'Below the chin' },
];

const SKIN_TONES = [
  { value: 'FAIR', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.FAIR} />, label: 'Fair', desc: 'Very light' },
  { value: 'LIGHT', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.LIGHT} />, label: 'Light', desc: 'Light with warm tone' },
  { value: 'MEDIUM', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.MEDIUM} />, label: 'Medium', desc: 'Moderate tone' },
  { value: 'OLIVE', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.OLIVE} />, label: 'Olive', desc: 'Warm, greenish undertone' },
  { value: 'TAN', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.TAN} />, label: 'Tan', desc: 'Sun-kissed warm' },
  { value: 'DARK', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.DARK} />, label: 'Dark', desc: 'Rich deep tone' },
  { value: 'DEEP', icon: <SkinToneSwatch color={SKIN_TONE_COLORS.DEEP} highlight="#5a3a2a" />, label: 'Deep', desc: 'Very deep, dark tone' },
];

const HAIR_DENSITIES = [
  { value: 'THIN', icon: <ThinDensityIcon />, label: 'Thin', desc: 'Fine, sparse hair' },
  { value: 'MEDIUM', icon: <MediumDensityIcon />, label: 'Medium', desc: 'Average thickness' },
  { value: 'THICK', icon: <ThickDensityIcon />, label: 'Thick', desc: 'Dense, full hair' },
];

const OptionCards = ({ options, selected, onSelect }) => (
  <div className="option-cards">
    {options.map((opt) => (
      <button
        key={opt.value}
        type="button"
        className={`option-card ${selected === opt.value ? 'selected' : ''}`}
        onClick={() => onSelect(opt.value)}
      >
        <span className="option-card-icon">{opt.icon}</span>
        <span className="option-card-label">{opt.label}</span>
        <span className="option-card-desc">{opt.desc}</span>
      </button>
    ))}
  </div>
);

export const FeaturesForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [photoFile, setPhotoFile] = useState(null);
  const [formData, setFormData] = useState({
    skinTone: '',
    userHeight: '',
    userWeight: '',
    userHairType: '',
    userHairLength: '',
    userHairDensity: '',
    userAge: 0
  });

  const update = (field, value) => setFormData({ ...formData, [field]: value });

  const nextStep = () => {
    if (step === 0 && !photoFile) {
      toast.error('Please capture your photo first');
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!photoFile) {
      toast.error('Please capture your photo first');
      return;
    }

    // Must use FormData — sending file + JSON together
    const data = new FormData();
    data.append('image', photoFile);
    data.append('data', new Blob(
      [JSON.stringify(formData)],
      { type: 'application/json' }
    ));

    try {
      await api.post('/api/ai/set-features', data);
      navigate('/recommendations');
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
  };

  const totalSteps = 4;

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-step-indicator">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className={`form-step-dot ${i <= step ? 'active' : ''}`} />
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {step === 0 && (
            <>
              <h2 className="form-step-title">Your photo</h2>
              <p className="form-step-subtitle">We'll analyze your face shape to find styles that suit you best.</p>
              <CameraCapture onPhotoTaken={(file) => setPhotoFile(file)} />
              <div className="form-nav">
                <span />
                <button type="button" className="btn btn-primary" onClick={nextStep}>Continue</button>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="form-step-title">About you</h2>
              <p className="form-step-subtitle">Basic details to personalize recommendations.</p>
              <div className="form-fields">
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-input" placeholder="e.g. 25" value={formData.userAge || ''} onChange={e => update('userAge', e.target.value)} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Height (cm)</label>
                    <input type="text" className="form-input" placeholder="e.g. 180" value={formData.userHeight} onChange={e => update('userHeight', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Weight (kg)</label>
                    <input type="text" className="form-input" placeholder="e.g. 70" value={formData.userWeight} onChange={e => update('userWeight', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Skin Tone</label>
                  <p className="form-helper-text">Compare with the swatches below to find your closest match</p>
                  <OptionCards options={SKIN_TONES} selected={formData.skinTone} onSelect={(v) => update('skinTone', v)} />
                </div>
              </div>
              <div className="form-nav">
                <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>Back</button>
                <button type="button" className="btn btn-primary" onClick={nextStep}>Continue</button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="form-step-title">Your hair type</h2>
              <p className="form-step-subtitle">Select the pattern that best matches your natural hair.</p>
              <div className="form-fields">
                <div className="form-group">
                  <label className="form-label">Hair Type</label>
                  <OptionCards options={HAIR_TYPES} selected={formData.userHairType} onSelect={(v) => update('userHairType', v)} />
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Hair Density
                    <span className="info-tooltip-wrapper">
                      <span className="info-tooltip-icon">ⓘ</span>
                      <span className="info-tooltip-content">
                        <strong>How to check your hair density:</strong><br/>
                        Grab a small section of hair from the side of your head and pull it aside.<br/><br/>
                        <strong>Thin:</strong> You can easily see your scalp through the hair.<br/>
                        <strong>Medium:</strong> You can see some scalp, but it's partially covered.<br/>
                        <strong>Thick:</strong> You can barely see your scalp or not at all.
                      </span>
                    </span>
                  </label>
                  <OptionCards options={HAIR_DENSITIES} selected={formData.userHairDensity} onSelect={(v) => update('userHairDensity', v)} />
                </div>
              </div>
              <div className="form-nav">
                <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
                <button type="button" className="btn btn-primary" onClick={nextStep}>Continue</button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="form-step-title">Hair length</h2>
              <p className="form-step-subtitle">How long is your hair right now?</p>
              <div className="form-fields">
                <div className="form-group">
                  <label className="form-label">Current Length</label>
                  <OptionCards options={HAIR_LENGTHS} selected={formData.userHairLength} onSelect={(v) => update('userHairLength', v)} />
                </div>
              </div>
              <div className="form-nav">
                <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>Back</button>
                <button type="submit" className="btn btn-primary">Analyze</button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
