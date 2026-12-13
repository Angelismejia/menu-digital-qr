import { Fragment, useState, type ReactNode } from 'react';
import { Check, CheckCheck, Copy, Info } from 'lucide-react';
import { Sheet } from '../ui/Sheet';
import { Button } from '../ui/Button';
import { restaurant } from '../../config/restaurant.config';

interface WhatsAppPreviewProps {
  open: boolean;
  message: string;
  onClose: () => void;
  onConfirm: () => void;
}

/* WhatsApp pinta *negritas* y _cursivas_: la vista previa hace lo mismo. */
function formatInline(line: string): ReactNode {
  const parts = line.split(/(\*[^*]+\*|_[^_]+_)/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
      return (
        <strong key={index} className="font-bold">
          {part.slice(1, -1)}
        </strong>
      );
    }
    if (part.length > 2 && part.startsWith('_') && part.endsWith('_')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

const now = () =>
  new Date().toLocaleTimeString('es-DO', { hour: '2-digit', minute: '2-digit', hour12: true });

/**
 * Vista previa del mensaje de WhatsApp. En modo demostración sustituye
 * al envío real: nadie recibe el pedido.
 */
export function WhatsAppPreview({ open, message, onClose, onConfirm }: WhatsAppPreviewProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Vista previa del pedido"
      desktopMaxWidth="md:max-w-[34rem]"
      footer={
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button variant="outline" size="md" block onClick={copy}>
            {copied ? <Check size={17} strokeWidth={2.6} aria-hidden /> : <Copy size={16} strokeWidth={2.4} aria-hidden />}
            {copied ? 'Mensaje copiado' : 'Copiar mensaje'}
          </Button>
          <Button variant="primary" size="md" block onClick={onConfirm}>
            Entendido
          </Button>
        </div>
      }
    >
      <div className="px-5 py-5 md:px-7">
        <div className="flex items-start gap-2.5 rounded-2xl border-[1.5px] border-mustard bg-mustard/20 px-4 py-3">
          <Info size={17} strokeWidth={2.3} aria-hidden className="mt-0.5 shrink-0 text-charcoal/70" />
          <p className="text-[0.86rem] leading-relaxed text-charcoal/80">
            <strong className="font-semibold">Modo demostración.</strong> Así llegaría el pedido al
            WhatsApp de {restaurant.brand.name} ({restaurant.contact.whatsappDisplay}). Aquí no se
            envía nada.
          </p>
        </div>

        <div
          className="mt-5 rounded-[1.4rem] border-[1.5px] border-charcoal/12 bg-[#ece5dd] p-4"
          style={{
            backgroundImage:
              "radial-gradient(rgba(32,32,30,0.055) 1px, transparent 1px), radial-gradient(rgba(32,32,30,0.045) 1px, transparent 1px)",
            backgroundSize: '18px 18px, 18px 18px',
            backgroundPosition: '0 0, 9px 9px',
          }}
        >
          <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-[#d9fdd3] px-3.5 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
            <div className="whitespace-pre-wrap break-words font-body text-[0.84rem] leading-[1.5] text-[#111b21]">
              {message.split('\n').map((line, index) => (
                <span key={index} className="block min-h-[0.6em]">
                  {formatInline(line)}
                </span>
              ))}
            </div>
            <div className="mt-1 flex items-center justify-end gap-1 text-[0.66rem] text-[#667781]">
              {now()}
              <CheckCheck size={13} strokeWidth={2.4} aria-hidden className="text-[#53bdeb]" />
            </div>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
