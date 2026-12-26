import { useEffect, useRef, useState } from 'react';
import { UploadCloud, Film, Image as ImageIcon, Play, Trash2, X } from 'lucide-react';
import {
  listVaultMetadata,
  processAndStoreFiles,
  getVaultBlobUrl,
  deleteVaultItem,
  type VaultMediaItem,
} from '../utils/mediaStore';

const UPLOAD_CATEGORIES = ['CELEBRITY LOOK', 'RUNWAY VIDEO', '1/1 DRESS SAMPLE', 'BACKSTAGE'];
const PAGE_SIZE = 12;

export function StudioVault() {
  const [items, setItems] = useState<VaultMediaItem[]>([]);
  const [selectedCat, setSelectedCat] = useState(UPLOAD_CATEGORIES[0]);
  const [filterKind, setFilterKind] = useState<'all' | 'photo' | 'video'>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [activeMedia, setActiveMedia] = useState<{ item: VaultMediaItem; url: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void listVaultMetadata().then(setItems);
  }, []);

  const closePlayer = () => {
    if (activeMedia?.url) URL.revokeObjectURL(activeMedia.url);
    setActiveMedia(null);
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setProgress({ done: 0, total: files.length });
    const added = await processAndStoreFiles(files, selectedCat, (done, total) => {
      setProgress({ done, total });
    });
    setItems((prev) => [...added, ...prev]);
    setProgress(null);
  };

  const openVaultItem = async (item: VaultMediaItem) => {
    const url = await getVaultBlobUrl(item.id);
    if (!url) return;
    if (activeMedia?.url) URL.revokeObjectURL(activeMedia.url);
    setActiveMedia({ item, url });
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await deleteVaultItem(id);
    setItems((prev) => prev.filter((x) => x.id !== id));
    if (activeMedia?.item.id === id) closePlayer();
  };

  const filtered = items.filter((item) => (filterKind === 'all' ? true : item.kind === filterKind));
  const visible = filtered.slice(0, visibleCount);
  const totalRawMB = (items.reduce((acc, i) => acc + i.fileSizeBytes, 0) / (1024 * 1024)).toFixed(1);

  return (
    <section id="studio-vault" className="py-16 sm:py-20 px-6 max-w-7xl mx-auto border-t border-border">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              ZERO-HANG STUDIO VAULT · STREAMING INDEXEDDB
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
              Bulk Upload Photos &amp; Runway Videos
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Upload dozens of high-res garment photos and runway videos at once. Photos auto-compress into tiny
              WebP previews and videos stream on-demand so the page stays lightweight and smooth with zero lag.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <div className="px-3 py-1.5 rounded-full border border-border text-muted-foreground">
              {items.length} FILES · {totalRawMB} MB
            </div>
            <div className="px-3 py-1.5 rounded-full border border-border text-foreground">
              60FPS SMOOTH
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-muted-foreground mr-1">TAG:</span>
            {UPLOAD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-foreground text-background'
                    : 'border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              void handleFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed p-8 sm:p-10 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-foreground bg-muted'
                : 'border-border bg-muted/30 hover:border-foreground/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => {
                void handleFiles(e.target.files);
                e.target.value = '';
              }}
            />
            <UploadCloud className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <div className="text-sm font-medium mb-1">
              {progress
                ? `Optimizing & indexing ${progress.done} / ${progress.total} files...`
                : 'Drop unlimited dress photos & runway videos here'}
            </div>
            <p className="text-xs text-muted-foreground">
              PNG, JPG, WEBP, MP4, MOV, WEBM · Saved locally with compressed WebP thumbnails
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <div className="space-y-5 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <div className="flex gap-2">
                {(['all', 'photo', 'video'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setFilterKind(k);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-medium uppercase cursor-pointer ${
                      filterKind === k
                        ? 'bg-foreground text-background'
                        : 'border border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {k} ({k === 'all' ? items.length : items.filter((i) => i.kind === k).length})
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                Showing {visible.length} of {filtered.length}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {visible.map((item) => (
                <div
                  key={item.id}
                  onClick={() => void openVaultItem(item)}
                  className="vault-card group relative rounded-2xl border border-border bg-muted/30 overflow-hidden cursor-pointer hover:border-foreground/35 transition-all"
                >
                  <div className="aspect-[4/5] relative flex items-center justify-center">
                    {item.thumbDataUrl ? (
                      <img
                        src={item.thumbDataUrl}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="text-muted-foreground">
                        {item.kind === 'video' ? <Film className="w-7 h-7" /> : <ImageIcon className="w-7 h-7" />}
                      </div>
                    )}

                    {item.kind === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <span className="w-11 h-11 rounded-full bg-background/90 text-foreground flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={(e) => void handleDelete(e, item.id)}
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-background/85 text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-background/85 border border-border font-mono text-[10px]">
                      {item.kind === 'video'
                        ? `VIDEO ${item.durationSec ? `${Math.round(item.durationSec)}s` : ''}`
                        : 'PHOTO'}
                    </span>
                  </div>

                  <div className="p-3 bg-card border-t border-border">
                    <div className="font-mono text-[10px] text-muted-foreground">{item.category}</div>
                    <div className="text-xs font-medium truncate">{item.title}</div>
                  </div>
                </div>
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rounded-full border border-border px-6 py-2.5 text-xs font-medium hover:bg-muted cursor-pointer"
                >
                  Load next {Math.min(PAGE_SIZE, filtered.length - visibleCount)} items
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {activeMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl"
          onClick={closePlayer}
        >
          <div
            className="rounded-3xl border border-border bg-card max-w-4xl w-full p-5 relative space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {activeMedia.item.category} · {activeMedia.item.edition}
                </span>
                <h3 className="text-lg font-medium">{activeMedia.item.title}</h3>
              </div>
              <button
                type="button"
                onClick={closePlayer}
                className="w-9 h-9 rounded-full border border-border hover:bg-muted flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-muted flex items-center justify-center max-h-[75vh]">
              {activeMedia.item.kind === 'video' ? (
                <video
                  src={activeMedia.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[72vh] w-full object-contain"
                />
              ) : (
                <img
                  src={activeMedia.url}
                  alt={activeMedia.item.title}
                  className="max-h-[72vh] w-auto object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
