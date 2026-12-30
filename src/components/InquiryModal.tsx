import React, { useState, useEffect, useLayoutEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Eye, AlertCircle, RotateCcw } from 'lucide-react';
import { businesses, getBusiness } from '../data/businesses';
import { founders, getFounder } from '../data/founders';
import { useMotionProfile } from '../context/MotionProfileContext';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTargetId?: string;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  target?: string;
  message?: string;
}

const NAME_MIN = 2;
const NAME_MAX = 100;
const EMAIL_MAX = 150;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function resolveInquiryTarget(targetId?: string): string {
  if (!targetId || targetId === 'general') return 'general';
  const founder = getFounder(targetId);
  if (founder) return founder.id;
  const business = getBusiness(targetId);
  if (business) return business.id;
  return 'general';
}

function getTargetLabel(targetId: string): string {
  if (targetId === 'general') return '4 Founders Universe — General Enquiry';
  const founder = founders.find((f) => f.id === targetId);
  if (founder) return founder.name;
  const business = businesses.find((b) => b.id === targetId);
  if (business) return `${business.name} (${business.category})`;
  return '4 Founders Universe — General Enquiry';
}

function isValidTargetId(targetId: string): boolean {
  if (targetId === 'general') return true;
  return (
    founders.some((f) => f.id === targetId) ||
    businesses.some((b) => b.id === targetId)
  );
}

export default function InquiryModal({
  isOpen,
  onClose,
  defaultTargetId,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [target, setTarget] = useState(() =>
    resolveInquiryTarget(defaultTargetId)
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isPreviewShown, setIsPreviewShown] = useState(false);
  const { mode, tokens } = useMotionProfile();

  useEffect(() => {
    if (isOpen) {
      setTarget(resolveInquiryTarget(defaultTargetId));
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
      setIsPreviewShown(false);
    }
  }, [isOpen, defaultTargetId]);

  // Synchronously strip dialog semantics and pointer interactivity before paint
  // when AnimatePresence keeps the exiting DOM backdrop mounted during fade-out.
  useLayoutEffect(() => {
    const backdropEl = document.getElementById('inquiry-modal-backdrop') as
      | (HTMLElement & { inert?: boolean })
      | null;
    if (!backdropEl) return;

    if (isOpen) {
      backdropEl.inert = false;
      backdropEl.removeAttribute('aria-hidden');
      backdropEl.style.pointerEvents = '';
      backdropEl.setAttribute('role', 'dialog');
      backdropEl.setAttribute('aria-modal', 'true');
    } else {
      backdropEl.inert = true;
      backdropEl.setAttribute('aria-hidden', 'true');
      backdropEl.style.pointerEvents = 'none';
      backdropEl.removeAttribute('aria-modal');
      backdropEl.removeAttribute('role');
    }
  }, [isOpen]);

  const recipientLabel = useMemo(() => getTargetLabel(target), [target]);
  const isReduced = mode === 'reduced';
  const duration = isReduced ? 0.01 : Math.min(0.24, tokens.durationModal);

  const validate = (): ValidationErrors => {
    const nextErrors: ValidationErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter a name (or sample name for preview).';
    } else if (trimmedName.length < NAME_MIN) {
      nextErrors.name = `Name must be at least ${NAME_MIN} characters.`;
    } else if (trimmedName.length > NAME_MAX) {
      nextErrors.name = `Name must be ${NAME_MAX} characters or fewer.`;
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter an email address (sample format is fine).';
    } else if (trimmedEmail.length > EMAIL_MAX) {
      nextErrors.email = `Email must be ${EMAIL_MAX} characters or fewer.`;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address format.';
    }

    if (!isValidTargetId(target)) {
      nextErrors.target = 'Please select a valid founder, business, or general option.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a short message to preview.';
    } else if (trimmedMessage.length < MESSAGE_MIN) {
      nextErrors.message = `Message must be at least ${MESSAGE_MIN} characters.`;
    } else if (trimmedMessage.length > MESSAGE_MAX) {
      nextErrors.message = `Message must be ${MESSAGE_MAX} characters or fewer.`;
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOpen) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setIsPreviewShown(false);
      return;
    }
    setIsPreviewShown(true);
  };

  const handleCloseAndReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setIsPreviewShown(false);
    setTarget('general');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="inquiry-modal-backdrop"
          id="inquiry-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Direct Inquiry Preview"
          initial={isReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={isReduced ? undefined : { opacity: 0, pointerEvents: 'none' }}
          transition={{ duration, ease: tokens.ease }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => {
            if (isOpen) onClose();
          }}
        >
          <motion.div
            key="inquiry-modal-panel"
            initial={isReduced ? false : { opacity: 0, y: 20, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={isReduced ? undefined : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration, ease: tokens.ease }}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/20 bg-[#141414] p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute right-5 top-5 grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-[#B3B3B3] hover:bg-white/10 hover:text-white"
        >
          <X size={18} />
        </button>

        {isPreviewShown ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-[#E50914]/15 text-[#E50914]">
              <AlertCircle size={34} />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
              Demo Preview Only
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-white">
              Enquiry preview — no message was sent.
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#B3B3B3]">
              Live enquiry delivery is not yet configured on this site. Your inputs were validated locally and were not sent, saved, or logged.
            </p>
            <div className="mx-auto mt-5 max-w-sm rounded-xl border border-[#303030] bg-[#1F1F1F] px-4 py-3 text-left text-xs">
              <p className="font-bold uppercase tracking-wider text-[#B3B3B3]">
                Selected Recipient
              </p>
              <p className="mt-1 font-semibold text-white">{recipientLabel}</p>
            </div>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsPreviewShown(false)}
                className="btn btn-outline flex-1 justify-center"
              >
                <RotateCcw size={15} />
                <span>Edit Preview</span>
              </button>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="btn btn-red flex-1 justify-center"
              >
                Close Preview
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#E50914]">
                Business Enquiry · Preview Mode
              </p>
              <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                Get in Touch
              </h3>
              <p className="mt-1 text-xs text-[#B3B3B3]">
                Connect with any of our four founders or preview an enquiry for a specific venture.
              </p>
            </div>

            <div
              role="note"
              className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100 light:border-amber-600/40 light:bg-amber-50 light:text-amber-950"
            >
              <span className="font-bold">Preview only:</span> No live enquiry backend is connected yet. Please do not enter real personal information. Submitting checks validation locally and does not send or store any message.
            </div>

            <div>
              <label
                htmlFor="inquiry-name"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Full Name
              </label>
              <input
                id="inquiry-name"
                type="text"
                maxLength={NAME_MAX}
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="e.g. Sample Visitor"
                className={`w-full rounded-lg border bg-[#1F1F1F] px-3.5 py-2.5 text-sm text-white placeholder-[#B3B3B3]/50 focus:outline-none ${
                  errors.name
                    ? 'border-[#E50914]'
                    : 'border-[#303030] focus:border-[#E50914]'
                }`}
              />
              {errors.name && (
                <p
                  id="inquiry-name-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#ff6b6b] light:text-[#B91C1C]"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-email"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Email Address
              </label>
              <input
                id="inquiry-email"
                type="email"
                maxLength={EMAIL_MAX}
                value={email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'inquiry-email-error' : undefined
                }
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="example@domain.com"
                className={`w-full rounded-lg border bg-[#1F1F1F] px-3.5 py-2.5 text-sm text-white placeholder-[#B3B3B3]/50 focus:outline-none ${
                  errors.email
                    ? 'border-[#E50914]'
                    : 'border-[#303030] focus:border-[#E50914]'
                }`}
              />
              {errors.email && (
                <p
                  id="inquiry-email-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#ff6b6b] light:text-[#B91C1C]"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-target"
                className="mb-1.5 block text-xs font-bold text-white"
              >
                Founder or Business
              </label>
              <select
                id="inquiry-target"
                value={target}
                aria-invalid={Boolean(errors.target)}
                aria-describedby={
                  errors.target ? 'inquiry-target-error' : undefined
                }
                onChange={(e) => {
                  setTarget(e.target.value);
                  if (errors.target) {
                    setErrors((prev) => ({ ...prev, target: undefined }));
                  }
                }}
                className="w-full rounded-lg border border-[#303030] bg-[#1F1F1F] px-3.5 py-2.5 text-sm text-white focus:border-[#E50914] focus:outline-none"
              >
                <option value="general">
                  4 Founders Universe — General Enquiry
                </option>
                <optgroup label="Founders">
                  {founders.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Businesses">
                  {businesses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.category})
                    </option>
                  ))}
                </optgroup>
              </select>
              {errors.target && (
                <p
                  id="inquiry-target-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#ff6b6b] light:text-[#B91C1C]"
                >
                  {errors.target}
                </p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-bold text-white"
                >
                  Message
                </label>
                <span className="text-[10px] tabular-nums text-[#B3B3B3]">
                  {message.length}/{MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="inquiry-message"
                rows={3}
                maxLength={MESSAGE_MAX}
                value={message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'inquiry-message-error' : undefined
                }
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="Write a sample message to preview validation..."
                className={`w-full resize-none rounded-lg border bg-[#1F1F1F] px-3.5 py-2.5 text-sm text-white placeholder-[#B3B3B3]/50 focus:outline-none ${
                  errors.message
                    ? 'border-[#E50914]'
                    : 'border-[#303030] focus:border-[#E50914]'
                }`}
              />
              {errors.message && (
                <p
                  id="inquiry-message-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-[#ff6b6b] light:text-[#B91C1C]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-red mt-2 w-full">
              <Eye size={15} />
              <span>Preview Enquiry</span>
            </button>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

