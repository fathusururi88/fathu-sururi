import { useEffect, useState } from 'react';
import type { MediaAsset } from '../data/profil';

interface SafeImageProps {
  asset: MediaAsset;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  /** Jika true, gunakan kotak warna polos hijau muda tanpa teks label */
  hidePlainLabel?: boolean;
}

/**
 * Komponen gambar tahan gagal:
 * 1. Memuat file lokal dari `./foto/<nama-file>` terlebih dahulu.
 * 2. Jika gagal dan tersedia `fallbackSrc` resmi (khusus potret & logo yayasan),
 *    otomatis beralih ke URL resmi tersebut.
 * 3. Jika tetap tidak tersedia (termasuk foto kampus lain yang belum diunggah),
 *    menampilkan kotak warna polos hijau muda (`#DDE5DC`) sesuai aturan — tanpa
 *    gambar stok, tanpa gambar AI, dan tanpa ikon gambar rusak.
 */
export function SafeImage({
  asset,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  hidePlainLabel = false,
}: SafeImageProps) {
  const [stage, setStage] = useState<'local' | 'fallback' | 'plain'>('local');

  useEffect(() => {
    setStage('local');
  }, [asset.src, asset.fallbackSrc]);

  const currentSrc =
    stage === 'local'
      ? asset.src
      : stage === 'fallback'
        ? asset.fallbackSrc
        : undefined;

  const handleError = () => {
    if (stage === 'local' && asset.fallbackSrc) {
      setStage('fallback');
    } else {
      setStage('plain');
    }
  };

  if (stage === 'plain' || !currentSrc) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`flex items-center justify-center bg-[#DDE5DC] text-[#2D5A3D] ${containerClassName}`}
      >
        {!hidePlainLabel && (
          <span className="px-4 text-center font-serif text-sm tracking-normal text-[#1A3A28]/75">
            {asset.labelPolos}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={asset.alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
