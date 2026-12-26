import React, { useEffect } from 'react';
import { X, Award, ExternalLink, Calendar, ShieldCheck, Building2 } from 'lucide-react';

export default function CertificateModal({ experience, onClose }) {
  useEffect(() => {
    if (!experience) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [experience, onClose]);

  if (!experience || !experience.certificate?.image) return null;

  const { certificate } = experience;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div
        className="modal-content cert-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="cert-modal-kicker">
              <Award size={14} />
              <span>VERIFIED INTERNSHIP CERTIFICATE</span>
            </div>
            <h3 id="cert-modal-title" style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '4px' }}>
              {experience.role}
            </h3>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--accent-sky)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', marginTop: '2px' }}>
              <Building2 size={14} />
              <span>{experience.company}</span>
            </div>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close Certificate Preview"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body" style={{ gap: '16px' }}>
          <div className="cert-modal-frame">
            <img
              src={certificate.image}
              alt={`${experience.company} - ${experience.role} Certificate`}
              className="cert-modal-img"
            />
          </div>

          <div className="cert-modal-meta">
            {certificate.issuer && (
              <span className="cert-meta-pill">
                <Award size={13} style={{ color: 'var(--accent-sky)' }} />
                <span>Issued by {certificate.issuer}</span>
              </span>
            )}
            {certificate.issueDate && (
              <span className="cert-meta-pill">
                <Calendar size={13} style={{ color: 'var(--accent-sky)' }} />
                <span>Issued {certificate.issueDate}</span>
              </span>
            )}
            {certificate.credentialId && (
              <span className="cert-meta-pill">
                <ShieldCheck size={13} style={{ color: 'var(--accent-emerald)' }} />
                <span>ID: {certificate.credentialId}</span>
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="modal-footer">
          <a
            href={certificate.vaultUrl || 'https://vj-achievement-universe.vercel.app/'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            aria-label="Open Certificate Vault"
          >
            <Award size={16} />
            <span>Certificate Vault</span>
            <ExternalLink size={14} />
          </a>

          <a
            href={certificate.pdf || certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            aria-label={`Open full size certificate for ${experience.company}`}
          >
            <span>Open Full Size</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
