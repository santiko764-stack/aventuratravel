import React, { useMemo, useState, useEffect } from "react";

const NAV_ITEMS = [
  { key: "inicio", label: "Inicio", icon: "🏝️" },
  { key: "tours", label: "Tours", icon: "🗺️" },
  { key: "destinos", label: "Destinos", icon: "📌" },
  { key: "paquetes", label: "Paquetes", icon: "🎒" },
  { key: "reservas", label: "Reservas", icon: "🧾" },
  { key: "nosotros", label: "Nosotros", icon: "👥" },
  { key: "testimonios", label: "Testimonios", icon: "💬" },
  { key: "blog", label: "Blog", icon: "📝" },
  { key: "faq", label: "Preguntas", icon: "❓" },
  { key: "contacto", label: "Contacto", icon: "☎️" },
];

// Hook for scroll animations
function useOnScreen(ref, rootMargin = "0px") {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { rootMargin }
    );
    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, [ref, rootMargin]);
  return isIntersecting;
}

// Animated wrapper component
function FadeIn({ children, delay = 0, direction = "up" }) {
  const ref = React.useRef(null);
  const isVisible = useOnScreen(ref, "-50px");
  
  const transforms = {
    up: "translateY(30px)",
    down: "translateY(-30px)",
    left: "translateX(30px)",
    right: "translateX(-30px)",
    none: "none"
  };

  return (
    <div
      ref={ref}
      style={{
        transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : transforms[direction],
      }}
    >
      {children}
    </div>
  );
}

// Floating animation component
function Float({ children, speed = 3 }) {
  return (
    <div
      style={{
        animation: `float ${speed}s ease-in-out infinite`,
      }}
    >
      {children}
    </div>
  );
}

// Pulse animation component
function Pulse({ children, speed = 2 }) {
  return (
    <div
      style={{
        animation: `pulse ${speed}s ease-in-out infinite`,
      }}
    >
      {children}
    </div>
  );
}

// Rotating animation component
function Rotate({ children, speed = 20, direction = "clockwise" }) {
  return (
    <div
      style={{
        animation: `rotate ${speed}s linear infinite ${direction === "counter" ? "reverse" : ""}`,
      }}
    >
      {children}
    </div>
  );
}

function Shell({ current, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500 grid place-content-center text-white font-bold">AT</div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight text-slate-900">AventuraTravel</div>
              <div className="text-xs text-slate-500 -mt-0.5">Agencia de turismo y experiencias</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={
                  "px-3 py-2 rounded-xl text-sm font-medium transition " +
                  (current === item.key
                    ? "bg-sky-500 text-white shadow"
                    : "hover:bg-slate-100 text-slate-700")
                }
                aria-current={current === item.key ? "page" : undefined}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("reservas");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 shadow"
          >
            Reserva ahora
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>

      <footer className="border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-extrabold tracking-tight">AventuraTravel</div>
            <p className="text-sm text-slate-600 mt-2">
              Diseñamos viajes memorables: tours, paquetes y experiencias únicas en Perú y el mundo.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-2">Enlaces</div>
            <ul className="space-y-1 text-sm">
              {NAV_ITEMS.map((n) => (
                <li key={n.key}>
                  <a href="#" onClick={(e)=>{e.preventDefault(); onNavigate(n.key);}} className="hover:text-sky-600">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Contacto</div>
            <ul className="space-y-1 text-sm text-slate-700">
              <li>📍 Lima, Perú</li>
              <li>📞 +51 999 999 999</li>
              <li>✉️ hola@aventuratravel.pe</li>
              <li>
                <a className="underline" href="https://wa.me/51999999999" target="_blank" rel="noreferrer">WhatsApp</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Boletín</div>
            <form onSubmit={(e)=>e.preventDefault()} className="flex gap-2">
              <input className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" placeholder="Tu correo" />
              <button className="rounded-xl px-4 py-2 bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600">Suscribirme</button>
            </form>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500 pb-8">© {new Date().getFullYear()} AventuraTravel. Todos los derechos reservados.</div>
      </footer>
    </div>
  );
}

function SectionTitle({ kicker, title, subtitle }) {
  return (
    <div className="mb-8">
      {kicker && (
        <div className="text-xs font-semibold tracking-widest uppercase text-sky-600">{kicker}</div>
      )}
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-600 max-w-3xl">{subtitle}</p>}
    </div>
  );
}

function Hero({ onCTA }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 via-emerald-300/20 to-transparent" />
      
      {/* Animated background circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl" style={{ animation: 'float 6s ease-in-out infinite' }}></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl" style={{ animation: 'float 8s ease-in-out infinite reverse' }}></div>
      
      <div className="grid md:grid-cols-2">
        <div className="p-8 md:p-12 relative z-10">
          <FadeIn direction="up">
            <div className="text-sm font-semibold text-sky-700">Explora • Descubre • Vívelo</div>
          </FadeIn>
          <FadeIn direction="up" delay={100}>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mt-2">
              Viajes diseñados a tu medida
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={200}>
            <p className="mt-3 text-slate-700 max-w-xl">
              Desde escapadas de fin de semana hasta expediciones inolvidables. Nosotros planificamos, tú disfrutas.
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={300}>
            <div className="mt-6 flex gap-3">
              <button onClick={onCTA} className="px-5 py-3 rounded-2xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 shadow transition-transform hover:scale-105">
                Reservar ahora
              </button>
              <a href="#" onClick={(e)=>e.preventDefault()} className="px-5 py-3 rounded-2xl border border-slate-300 hover:bg-slate-50 font-semibold transition-transform hover:scale-105">
                Ver paquetes
              </a>
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={400}>
            <dl className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[{k:"Clientes",v:"+5k"},{k:"Destinos",v:"+120"},{k:"Tours",v:"+300"}].map((m)=> (
                <div key={m.k} className="bg-white/70 rounded-xl border border-slate-200 py-4 hover:shadow-lg transition-shadow cursor-default">
                  <dt className="text-xs text-slate-500">{m.k}</dt>
                  <dd className="text-xl font-extrabold text-slate-900">{m.v}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
        <div className="p-4 md:p-8 relative z-10">
          <FadeIn direction="right" delay={200}>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-xl transform hover:scale-105 transition-transform duration-500">
              <img
                alt="Paisaje de viaje"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=1600&auto=format&fit=crop"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

function Card({ title, subtitle, badge, cta, onClick }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5 hover:shadow transition bg-white">
      {badge && <div className="text-xs inline-flex items-center px-2 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-100 mb-3">{badge}</div>}
      <div className="font-bold text-slate-900 text-lg">{title}</div>
      {subtitle && <div className="text-sm text-slate-600 mt-1">{subtitle}</div>}
      {cta && (
        <button onClick={onClick} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900">
          {cta} <span>→</span>
        </button>
      )}
    </div>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((i, idx) => (
        <li key={idx} className="flex gap-3 items-start">
          <div className="mt-1">✅</div>
          <div>
            <div className="font-semibold text-slate-800">{i.title}</div>
            <div className="text-sm text-slate-600">{i.desc}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function PrecioCard({ nombre, precio, incluye, popular=false, onSelect }) {
  return (
    <div className={"rounded-2xl border p-6 bg-white " + (popular ? "border-sky-400 shadow-lg" : "border-slate-200") }>
      {popular && <div className="text-xs mb-2 inline-block px-2 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-100">Más elegido</div>}
      <div className="text-lg font-bold text-slate-900">{nombre}</div>
      <div className="text-3xl font-extrabold mt-2">S/ {precio}<span className="text-base font-medium text-slate-500"> / persona</span></div>
      <ul className="mt-4 space-y-2 text-sm text-slate-700">
        {incluye.map((x, i) => (
          <li key={i} className="flex gap-2"><span>•</span>{x}</li>
        ))}
      </ul>
      <button onClick={onSelect} className="mt-5 w-full rounded-xl bg-sky-500 text-white py-2 font-semibold hover:bg-sky-600">Elegir</button>
    </div>
  );
}

function Grid({ children, cols="md:grid-cols-3" }) {
  return <div className={`grid grid-cols-1 ${cols} gap-5`}>{children}</div>;
}

function Divider() {
  return <div className="h-px bg-slate-200 my-10"/>;
}

function PageInicio({ goReservas }) {
  return (
    <div>
      <Hero onCTA={goReservas} />

      <Divider />

      <FadeIn direction="up">
        <SectionTitle
          kicker="Servicios"
          title="¿Qué hacemos por ti?"
          subtitle="Soluciones 360° de viaje: asesoría, reservas, seguros, financiamiento y soporte 24/7."
        />
      </FadeIn>
      <Grid>
        <FadeIn direction="up" delay={100}>
          <Card title="Tours guiados" subtitle="City tours, aventura, gastronomía, cultura y más." cta="Explorar tours" />
        </FadeIn>
        <FadeIn direction="up" delay={200}>
          <Card title="Vuelos y hoteles" subtitle="Tarifas competitivas y partners confiables." cta="Cotizar" />
        </FadeIn>
        <FadeIn direction="up" delay={300}>
          <Card title="Paquetes a medida" subtitle="Itinerarios personalizados según tu presupuesto." cta="Armar paquete" />
        </FadeIn>
      </Grid>

      <Divider />

      <FadeIn direction="up">
        <SectionTitle kicker="Confianza" title="¿Por qué elegirnos?" />
      </FadeIn>
      <FadeIn direction="up" delay={100}>
        <List
          items={[
            { title: "Atención personalizada", desc: "Un asesor te acompaña antes, durante y después del viaje." },
            { title: "Mejor relación calidad/precio", desc: "Negociamos con proveedores para darte más por menos." },
            { title: "Seguridad y respaldo", desc: "Trabajamos con operadores formales y seguros de viaje." },
          ]}
        />
      </FadeIn>
    </div>
  );
}

function PageTours() {
  const tours = useMemo(() => [
    { nombre: "Cusco Esencial 3D/2N", desc: "City tour + Valle Sagrado + Machu Picchu", precio: 1299 },
    { nombre: "Ica & Huacachina Full Day", desc: "Buggies, sandboard y viñedos", precio: 199 },
    { nombre: "Arequipa + Colca 2D/1N", desc: "Miradores, cóndores y pueblitos", precio: 399 },
    { nombre: "Selva Central 3D/2N", desc: "Cataratas, puente colgante y café", precio: 599 },
    { nombre: "Tarapoto Relax 4D/3N", desc: "Laguna Azul & cascadas", precio: 899 },
    { nombre: "Paracas + Islas Ballestas", desc: "Fauna marina y Reserva Nacional", precio: 179 },
  ], []);
  return (
    <div>
      <SectionTitle kicker="Explora" title="Tours destacados" subtitle="Salidas semanales y diarias. También armamos a medida." />
      <Grid>
        {tours.map((t, idx) => (
          <div key={idx} className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
            <div className="aspect-[16/9]">
              <img alt={t.nombre} className="w-full h-full object-cover" src={`https://picsum.photos/seed/tour${idx}/800/450`} />
            </div>
            <div className="p-5">
              <div className="font-bold text-slate-900">{t.nombre}</div>
              <div className="text-sm text-slate-600 mt-1">{t.desc}</div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-lg font-extrabold">S/ {t.precio}</div>
                <button className="px-3 py-2 rounded-xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600">Detalles</button>
              </div>
            </div>
          </div>
        ))}
      </Grid>
    </div>
  );
}

function PageDestinos() {
  const destinos = [
    { nombre: "Cusco", chips: ["Cultura", "Aventura", "Gastronomía"] },
    { nombre: "Puno", chips: ["Lago", "Tradición", "Paisajes"] },
    { nombre: "Huaraz", chips: ["Trekking", "Nevados", "Lagunas"] },
    { nombre: "Máncora", chips: ["Playa", "Sol", "Relax"] },
    { nombre: "Selva Central", chips: ["Cataratas", "Café", "Naturaleza"] },
    { nombre: "Arequipa", chips: ["Arquitectura", "Volcanes", "Gastronomía"] },
  ];
  return (
    <div>
      <SectionTitle kicker="Mapa de sueños" title="Destinos imperdibles" subtitle="Elige tu próximo destino y nosotros hacemos el resto." />
      <Grid>
        {destinos.map((d, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
            <div className="aspect-[16/9]">
              <img alt={d.nombre} className="w-full h-full object-cover" src={`https://images.unsplash.com/photo-15${50+i}761671935-60b3a7427bad?q=80&w=1400&auto=format&fit=crop`} />
            </div>
            <div className="p-5">
              <div className="font-bold text-slate-900 text-lg">{d.nombre}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {d.chips.map((c, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 rounded-full border border-slate-200 bg-slate-50">{c}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </Grid>
    </div>
  );
}

function PagePaquetes({ goReservas }) {
  return (
    <div>
      <SectionTitle kicker="A tu medida" title="Paquetes populares" subtitle="Precios referenciales, personalizables según fechas y preferencias." />
      <Grid>
        <PrecioCard nombre="Escapada Económica" precio={499} popular incluye={["2D/1N hotel 3★", "Desayunos", "Traslados básicos"]} onSelect={goReservas} />
        <PrecioCard nombre="Aventura Clásica" precio={1199} incluye={["4D/3N hotel 3★/4★", "City tour + 2 excursiones", "Soporte 24/7"]} onSelect={goReservas} />
        <PrecioCard nombre="Premium Experience" precio={2390} incluye={["5D/4N hotel 5★", "Guía privado", "Actividades exclusivas"]} onSelect={goReservas} />
      </Grid>
    </div>
  );
}

function PageReservas() {
  return (
    <div>
      <SectionTitle kicker="Paso 1" title="Reserva tu experiencia" subtitle="Completa el formulario y te contactamos en minutos para confirmar la disponibilidad." />
      <form onSubmit={(e)=>e.preventDefault()} className="grid md:grid-cols-2 gap-4">
        {[
          {label:"Nombre completo", type:"text", placeholder:"Ej. Juan Pérez"},
          {label:"Correo", type:"email", placeholder:"tucorreo@mail.com"},
          {label:"Teléfono (WhatsApp)", type:"tel", placeholder:"+51 ..."},
          {label:"Destino", type:"text", placeholder:"Ej. Cusco / Máncora"},
        ].map((f, idx) => (
          <div key={idx}>
            <label className="block text-sm font-medium mb-1">{f.label}</label>
            <input type={f.type} placeholder={f.placeholder} className="w-full rounded-xl border border-slate-300 px-3 py-2" required/>
          </div>
        ))}
        <div className="md:col-span-1">
          <label className="block text-sm font-medium mb-1">Fecha de ida</label>
          <input type="date" className="w-full rounded-xl border border-slate-300 px-3 py-2" required/>
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium mb-1">Fecha de retorno</label>
          <input type="date" className="w-full rounded-xl border border-slate-300 px-3 py-2" required/>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Mensaje / preferencias</label>
          <textarea placeholder="Cuéntanos tu idea de viaje, presupuesto, número de personas, etc." className="w-full rounded-xl border border-slate-300 px-3 py-2 h-28" />
        </div>
        <div className="md:col-span-2 flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" className="rounded" required/>
            Acepto la Política de Privacidad y Términos.
          </label>
          <button className="px-5 py-3 rounded-2xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600">Enviar solicitud</button>
        </div>
      </form>

      <Divider />

      <SectionTitle kicker="Paso 2" title="Paga seguro" subtitle="Aceptamos Yape, Plin, transferencias y tarjetas. Emisión de comprobante." />
      <Grid cols="md:grid-cols-2">
        <Card title="Pago con Yape / Plin" subtitle="Te enviaremos el QR y el monto exacto a tu WhatsApp." />
        <Card title="Tarjeta o transferencia" subtitle="Pasarela segura y datos bancarios oficiales de la agencia." />
      </Grid>
    </div>
  );
}

function PageNosotros() {
  return (
    <div>
      <SectionTitle kicker="Quiénes somos" title="Tu equipo de viajes" subtitle="Más de 8 años creando experiencias memorables con aliados certificados." />
      <Grid>
        {["María – Asesora Senior","Luis – Operaciones","Ana – Experiencias","Carlos – Soporte 24/7"].map((p, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 p-5 bg-white">
            <div className="flex items-center gap-4">
              <img className="w-14 h-14 rounded-xl object-cover" src={`https://i.pravatar.cc/100?img=${i+10}`} alt={p} />
              <div>
                <div className="font-bold text-slate-900">{p}</div>
                <div className="text-xs text-slate-500">Agencia AventuraTravel</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-3">Enfocados en seguridad, sostenibilidad y experiencias auténticas.</p>
          </div>
        ))}
      </Grid>

      <Divider />

      <SectionTitle kicker="Confianza" title="Certificaciones y aliados" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {["IATA","MINCETUR","PromPerú","Hoteles 4★+"].map((b, i)=> (
          <div key={i} className="rounded-xl border border-slate-200 py-6 text-center text-sm font-semibold bg-white">{b}</div>
        ))}
      </div>
    </div>
  );
}

function PageTestimonios() {
  const items = [
    { name: "Sofía", text: "¡La mejor experiencia! Todo salió perfecto y sin preocupaciones." },
    { name: "Diego", text: "Precios justos y atención 10/10. Volvería a contratar." },
    { name: "Andrea", text: "Nos ayudaron a armar el viaje soñado a Cusco. Recomendadísimos." },
  ];
  return (
    <div>
      <SectionTitle kicker="Experiencias reales" title="Lo que dicen nuestros viajeros" />
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((t, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 p-5 bg-white">
            <div className="text-slate-700">“{t.text}”</div>
            <div className="mt-4 text-sm font-semibold text-slate-900">— {t.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PageBlog() {
  const posts = [
    { title: "Mejores fechas para ir a Cusco", tag: "Consejos", date: "Oct 2025" },
    { title: "Checklist de viaje ligero", tag: "Guías", date: "Sep 2025" },
    { title: "Cómo elegir un seguro de viaje", tag: "Tips", date: "Ago 2025" },
  ];
  return (
    <div>
      <SectionTitle kicker="Inspiración" title="Blog de viajes" subtitle="Ideas, consejos y novedades para tu próxima aventura." />
      <div className="grid md:grid-cols-3 gap-5">
        {posts.map((p, i) => (
          <article key={i} className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
            <div className="aspect-[16/9]">
              <img className="w-full h-full object-cover" alt={p.title} src={`https://picsum.photos/seed/blog${i}/800/450`} />
            </div>
            <div className="p-5">
              <div className="text-xs font-semibold text-sky-700">{p.tag} • {p.date}</div>
              <h3 className="mt-1 font-bold text-slate-900">{p.title}</h3>
              <p className="text-sm text-slate-600 mt-2">Descubre recomendaciones prácticas para optimizar tu viaje.</p>
              <button className="mt-3 text-sm font-semibold text-sky-700 hover:text-sky-900">Leer más →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function PageFAQ() {
  const faqs = [
    { q: "¿Cómo reservo?", a: "Completa el formulario de Reservas y te confirmamos por WhatsApp en minutos." },
    { q: "¿Puedo pagar en cuotas?", a: "Sí, disponemos de opciones de financiamiento según el paquete." },
    { q: "¿Incluyen seguro?", a: "Podemos incluirlo a solicitud; trabajamos con compañías reconocidas." },
    { q: "¿Hacen viajes corporativos?", a: "Sí, gestionamos viajes de negocios, incentivos y grupos." },
  ];
  return (
    <div>
      <SectionTitle kicker="Dudas comunes" title="Preguntas frecuentes" />
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="rounded-xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
            <p className="mt-2 text-sm text-slate-700">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function PageContacto() {
  return (
    <div>
      <SectionTitle kicker="¿Listo para viajar?" title="Contáctanos" subtitle="Cuéntanos tu idea y construyamos tu itinerario ideal." />
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={(e)=>e.preventDefault()} className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Nombre</label>
            <input className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="Tu nombre"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Correo</label>
              <input type="email" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="tucorreo@mail.com"/>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Teléfono</label>
              <input type="tel" className="w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="+51 ..."/>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mensaje</label>
            <textarea className="w-full rounded-xl border border-slate-300 px-3 py-2 h-28" placeholder="¿Qué estás buscando?"/>
          </div>
          <button className="px-5 py-3 rounded-2xl bg-sky-500 text-white font-semibold hover:bg-sky-600">Enviar</button>
        </form>
        <div className="rounded-2xl border border-slate-200 p-5 bg-white">
          <div className="font-semibold">Datos de la agencia</div>
          <ul className="mt-2 text-sm text-slate-700 space-y-1">
            <li>📍 Av. Principal 123, Lima</li>
            <li>📞 (+51) 999 999 999</li>
            <li>✉️ hola@aventuratravel.pe</li>
            <li>🕘 Lun - Sáb: 9:00 - 19:00</li>
          </ul>
          <div className="mt-4 aspect-[16/9] rounded-xl overflow-hidden ring-1 ring-slate-200">
            <img className="w-full h-full object-cover" alt="Mapa" src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=1600&auto=format&fit=crop"/>
          </div>
        </div>
      </div>
    </div>
  );
}

function TurismoApp() {
  const [current, setCurrent] = useState("inicio");

  const pages = {
    inicio: <PageInicio goReservas={() => setCurrent("reservas")} />,
    tours: <PageTours />,
    destinos: <PageDestinos />,
    paquetes: <PagePaquetes goReservas={() => setCurrent("reservas")} />,
    reservas: <PageReservas />,
    nosotros: <PageNosotros />,
    testimonios: <PageTestimonios />,
    blog: <PageBlog />,
    faq: <PageFAQ />,
    contacto: <PageContacto />,
  };

  return (
    <Shell current={current} onNavigate={setCurrent}>
      {/* Global CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.8; }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.5s ease-out;
        }
        .animate-slide-in-right {
          animation: slideInRight 0.5s ease-out;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-bounce-slow {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
      {pages[current]}
    </Shell>
  );
}

export default TurismoApp;
