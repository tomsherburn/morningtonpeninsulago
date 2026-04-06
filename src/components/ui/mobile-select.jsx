/**
 * MobileSelect  uses native Radix Select on desktop,
 * falls back to a bottom-drawer on mobile.
 */
import React, { useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

function DrawerSheet({ open, onClose, options, value, onSelect, placeholder }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/40"
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[301] bg-card rounded-t-2xl shadow-2xl overflow-hidden"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="w-10 h-1 bg-border rounded-full mx-auto mt-3 mb-1" />
            <div className="max-h-[60vh] overflow-y-auto py-2">
              {options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { onSelect(opt.value); onClose(); }}
                  className="w-full flex items-center gap-3 px-5 py-3.5 text-sm text-left hover:bg-muted transition-colors select-none"
                >
                  <span className="flex-1">{opt.label}</span>
                  {value === opt.value && <Check className="w-4 h-4 text-primary" />}
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function MobileSelect({ value, onValueChange, options, placeholder, className }) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const current = options.find(o => o.value === value);

  if (!isMobile) {
    return (
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className={className}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map(opt => (
            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg border border-input bg-card text-sm text-foreground select-none ${className}`}
      >
        <span className="flex-1 text-left">{current?.label || <span className="text-muted-foreground">{placeholder}</span>}</span>
        <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      </button>
      <DrawerSheet
        open={open}
        onClose={() => setOpen(false)}
        options={options}
        value={value}
        onSelect={onValueChange}
        placeholder={placeholder}
      />
    </>
  );
}