import type { FC } from 'hono/jsx'
import { CONTACTS, whatsappLink, generalWhatsAppMessage } from '../data/site'

export const WhatsAppFloat: FC = () => {
  const message = generalWhatsAppMessage()
  return (
    <div class="wa-float-wrap">
      <div class="wa-menu" id="waMenu">
        <h4>Chat with TANSTONE</h4>
        {CONTACTS.map((c) => (
          <a href={whatsappLink(c.whatsappDigits, message)} target="_blank" rel="noopener noreferrer">
            <i class="fab fa-whatsapp" style="color:#25D366"></i> {c.country} &middot; {c.phone}
          </a>
        ))}
      </div>
      <button class="wa-float" id="waFloatBtn" aria-label="Chat on WhatsApp">
        <i class="fab fa-whatsapp"></i>
      </button>
      <script
        dangerouslySetInnerHTML={{
          __html: `
          (function(){
            var btn = document.getElementById('waFloatBtn');
            var menu = document.getElementById('waMenu');
            if (!btn || !menu) return;
            btn.addEventListener('click', function(e){ e.stopPropagation(); menu.classList.toggle('open'); });
            document.addEventListener('click', function(e){
              if (!menu.contains(e.target) && e.target !== btn) menu.classList.remove('open');
            });
          })();
        `
        }}
      ></script>
    </div>
  )
}
