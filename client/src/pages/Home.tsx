import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

type Category = "الكل" | "الفخار" | "السعف" | "الخشب";

type Product = {
  id: number;
  name: string;
  category: Exclude<Category, "الكل">;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
  note: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "فازة سكينة",
    category: "الفخار",
    price: 240,
    image: "/manus-storage/async-images/Da9YDX06eZxWvsNpYu5KtH/image-2.webp",
    imageAlt: "فازة خزفية عاجية مصنوعة يدويًا على قاعدة حجرية فاتحة",
    description: "طين طبيعي، وتفاصيل تحتفظ بأثر اليد.",
    note: "قطعة منفردة",
  },
  {
    id: 2,
    name: "سلة جنى",
    category: "السعف",
    price: 185,
    image: "/manus-storage/async-images/Da9YDX06eZxWvsNpYu5KtH/image-3.webp",
    imageAlt: "سلة منسوجة من ألياف النخيل على قاعدة بلون رملي",
    description: "نسج متقن وخامة طبيعية دافئة.",
    note: "نسج يدوي",
  },
  {
    id: 3,
    name: "صينية جذور",
    category: "الخشب",
    price: 280,
    image: "/manus-storage/async-images/Da9YDX06eZxWvsNpYu5KtH/image-4.webp",
    imageAlt: "صينية جوز محفورة يدويًا مع كوب خزفي صغير",
    description: "خشب جوز بحواف لينة وحبيبات ظاهرة.",
    note: "خشب جوز",
  },
];

const categories: Category[] = ["الكل", "الفخار", "السعف", "الخشب"];

function formatPrice(price: number) {
  return `${new Intl.NumberFormat("ar-SA-u-nu-arab", { maximumFractionDigits: 0 }).format(price)} ر.س`;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [notice, setNotice] = useState("");
  const [savedProducts, setSavedProducts] = useState<number[]>([]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase("ar");
    return products.filter((product) => {
      const categoryMatches = activeCategory === "الكل" || product.category === activeCategory;
      const searchMatches =
        !query ||
        `${product.name} ${product.category} ${product.description}`
          .toLocaleLowerCase("ar")
          .includes(query);
      return categoryMatches && searchMatches;
    });
  }, [activeCategory, searchQuery]);

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartItems = products.filter((product) => (cart[product.id] ?? 0) > 0);
  const cartTotal = cartItems.reduce((total, product) => total + product.price * cart[product.id], 0);

  useEffect(() => {
    if (!cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const addToCart = (productId: number) => {
    setCart((current) => ({ ...current, [productId]: (current[productId] ?? 0) + 1 }));
    const product = products.find((item) => item.id === productId);
    setNotice(`أُضيفت ${product?.name ?? "القطعة"} إلى سلتك`);
  };

  const changeQuantity = (productId: number, difference: number) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) + difference;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[productId];
        return next;
      }
      return { ...current, [productId]: nextQuantity };
    });
  };

  const toggleSaved = (productId: number) => {
    setSavedProducts((current) =>
      current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId],
    );
  };

  const jumpToPieces = () => document.getElementById("pieces")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell" dir="rtl">
      <div className="announcement-bar">
        <Sparkles size={13} strokeWidth={1.6} aria-hidden="true" />
        <span>صُنعت على مهل، لتبقى معك طويلًا</span>
        <span className="announcement-dot" aria-hidden="true">•</span>
        <a href="#pieces">اكتشف القطع <ArrowLeft size={12} aria-hidden="true" /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="أثر — إلى الرئيسية">
          <span className="brand-symbol" aria-hidden="true"><span /></span>
          <span className="brand-word">أثر</span>
        </a>
        <nav className="main-nav" aria-label="التنقل الرئيسي">
          <a className="nav-active" href="#top">الرئيسية</a>
          <a href="#pieces">القطع</a>
          <a href="#story">حكايتنا</a>
        </nav>
        <div className="header-actions">
          <button
            className={`icon-button search-toggle ${searchOpen ? "is-active" : ""}`}
            type="button"
            aria-label={searchOpen ? "إغلاق البحث" : "فتح البحث"}
            onClick={() => {
              setSearchOpen((open) => !open);
              window.setTimeout(() => document.getElementById("product-search")?.focus(), 50);
              jumpToPieces();
            }}
          >
            <Search size={19} strokeWidth={1.65} />
          </button>
          <button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label={`فتح السلة، ${cartCount} قطعة`}>
            <ShoppingBag size={19} strokeWidth={1.65} />
            <span className="bag-label">السلة</span>
            <span className="bag-count" aria-live="polite">{cartCount}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="/manus-storage/async-images/Da9YDX06eZxWvsNpYu5KtH/image-1.webp"
            alt="تشكيلة هادئة من الخزف اليدوي على قاعدة حجرية مضاءة بالشمس"
          />
          <div className="hero-wash" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> حكاية تبدأ من اليد</p>
            <h1 id="hero-title">أشياءٌ صغيرة،<br /><em>وأثرٌ كبير.</em></h1>
            <p className="hero-description">قطع حرفية تعيد للبيت دفء التفاصيل، وتحمل في ملمسها حكاية صانعها.</p>
            <div className="hero-actions">
              <button className="button-primary" type="button" onClick={jumpToPieces}>
                اكتشف القطع <ArrowUpLeft size={16} strokeWidth={1.7} />
              </button>
              <a className="text-link" href="#story">عن أثر <span className="link-line" /></a>
            </div>
          </div>
          <div className="hero-caption"><span>مجموعة الحرف اليدوية</span><span>—</span><span>٠١ / ٠٣</span></div>
          <div className="hero-seal" aria-hidden="true"><span>حِرفة</span><i>✳</i><span>بمحبة</span></div>
        </section>

        <section className="intro-strip" aria-label="فلسفة أثر">
          <p>ليست مجرد أشياء.</p>
          <span className="intro-divider" aria-hidden="true" />
          <p>إنها <strong>أثرُ اليد</strong> في كل تفصيل.</p>
          <a href="#story" aria-label="اقرأ حكاية أثر"><ArrowUpLeft size={17} /></a>
        </section>

        <section className="shop-section" id="pieces" aria-labelledby="pieces-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">اختيرت لك بعناية</p>
              <h2 id="pieces-title">قطعٌ لها <em>حكاية.</em></h2>
            </div>
            <p className="section-aside">ملمس طبيعي. صنعة متفرّدة.<br />أشياء تشبه الحياة حين تهدأ.</p>
          </div>

          <div className="shop-tools">
            <div className="category-list" role="group" aria-label="تصفية حسب نوع الحرفة">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-chip ${activeCategory === category ? "selected" : ""}`}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                  {category === "الكل" && <span className="category-count">{products.length}</span>}
                </button>
              ))}
            </div>
            <label className={`search-field ${searchOpen ? "search-visible" : ""}`} htmlFor="product-search">
              <Search size={16} strokeWidth={1.7} aria-hidden="true" />
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="ابحث عن قطعة..."
                aria-label="ابحث عن قطعة"
              />
              {searchQuery && <button className="clear-search" type="button" onClick={() => setSearchQuery("")} aria-label="مسح البحث"><X size={14} /></button>}
            </label>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product, index) => {
                const isSaved = savedProducts.includes(product.id);
                return (
                  <article className={`product-card product-card-${index + 1}`} key={product.id}>
                    <div className="product-image-wrap">
                      <img className="product-image" src={product.image} alt={product.imageAlt} loading="lazy" />
                      <span className="product-note">{product.note}</span>
                      <button
                        className={`save-button ${isSaved ? "saved" : ""}`}
                        type="button"
                        aria-label={isSaved ? `إزالة ${product.name} من المفضلة` : `إضافة ${product.name} للمفضلة`}
                        aria-pressed={isSaved}
                        onClick={() => toggleSaved(product.id)}
                      >
                        <Heart size={17} strokeWidth={1.65} fill={isSaved ? "currentColor" : "none"} />
                      </button>
                      <button className="quick-add" type="button" onClick={() => addToCart(product.id)} aria-label={`أضف ${product.name} إلى السلة`}>
                        <Plus size={17} strokeWidth={1.7} />
                      </button>
                    </div>
                    <div className="product-info">
                      <div className="product-copy">
                        <span className="product-category">{product.category}</span>
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                      </div>
                      <span className="product-price">{formatPrice(product.price)}</span>
                    </div>
                    <button className="product-add-link" type="button" onClick={() => addToCart(product.id)}>
                      أضف إلى السلة <ArrowLeft size={14} strokeWidth={1.7} />
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-results">
              <Search size={22} strokeWidth={1.5} />
              <p>لم نجد قطعة بهذا الوصف.</p>
              <button type="button" onClick={() => { setSearchQuery(""); setActiveCategory("الكل"); }}>امسح خيارات البحث</button>
            </div>
          )}
          <div className="collection-footnote"><span /> كل قطعة تختلف قليلًا — وهذا سرّها.</div>
        </section>

        <section className="story-section" id="story" aria-labelledby="story-title">
          <div className="story-art" aria-hidden="true">
            <div className="story-disc"><span className="story-disc-inner" /><span className="story-stamp">من يدٍ<br />إلى يد</span></div>
            <div className="story-orbit orbit-one" />
            <div className="story-orbit orbit-two" />
            <span className="story-star">✳</span>
            <span className="story-art-caption">صُنع ببطء<br />ليدوم طويلًا</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> فلسفة أثر</p>
            <h2 id="story-title">حين تصنعه <em>اليد،</em><br />تسكنه الحكاية.</h2>
            <p>نؤمن أن للأشياء الجميلة صبرًا خاصًا. تبدأ الحكاية من مادةٍ طبيعية، ويدٍ تعرفها، ووقتٍ كافٍ لتأخذ شكلها بهدوء.</p>
            <p>في أثر، نحتفي بالاختلاف الصغير الذي لا تصنعه الآلة؛ فهو ما يجعل كل قطعة أقرب إلى صاحبها.</p>
            <a className="story-link" href="#pieces">تعرّف على القطع <ArrowLeft size={15} /></a>
          </div>
        </section>

        <section className="promise-row" aria-label="قيم أثر">
          <div className="promise-item"><span className="promise-number">٠١</span><div><h3>صنعة يد</h3><p>تفاصيل تحمل لمسة صانعها.</p></div></div>
          <div className="promise-item"><span className="promise-number">٠٢</span><div><h3>خامات طبيعية</h3><p>ملمس صادق وقريب من الأرض.</p></div></div>
          <div className="promise-item"><span className="promise-number">٠٣</span><div><h3>جمال يدوم</h3><p>قطع تعيش معك، لا مع الموسم.</p></div></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><span className="brand-symbol" aria-hidden="true"><span /></span><span className="brand-word">أثر</span></a>
        <p>حِرف تُصنع على مهل.</p>
        <a className="back-top" href="#top">إلى الأعلى <ArrowUpLeft size={14} /></a>
        <span className="footer-copy">© أثر ٢٠٢٦</span>
      </footer>

      {notice && <div className="toast-message" role="status"><Check size={16} /> {notice}</div>}

      {cartOpen && (
        <div className="cart-backdrop" onMouseDown={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <div><span className="eyebrow section-eyebrow">اختياراتك</span><h2 id="cart-title">سلتك <span>({cartCount})</span></h2></div>
              <button className="icon-button" type="button" onClick={() => setCartOpen(false)} aria-label="إغلاق السلة"><X size={20} /></button>
            </div>
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <span className="empty-bag"><ShoppingBag size={26} strokeWidth={1.3} /></span>
                <h3>تنتظرك قطعة تحبها.</h3>
                <p>ابدأ جولتك بين الحرف، وأضف ما يلامس ذائقتك.</p>
                <button className="button-primary" type="button" onClick={() => { setCartOpen(false); jumpToPieces(); }}>تصفّح القطع <ArrowLeft size={15} /></button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((product) => (
                    <div className="cart-item" key={product.id}>
                      <img src={product.image} alt={product.imageAlt} />
                      <div className="cart-item-details"><span>{product.category}</span><h3>{product.name}</h3><p>{formatPrice(product.price)}</p>
                        <div className="quantity-control" aria-label={`الكمية: ${cart[product.id]}`}>
                          <button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label={`تقليل كمية ${product.name}`}><Minus size={13} /></button>
                          <span>{new Intl.NumberFormat("ar-SA-u-nu-arab").format(cart[product.id])}</span>
                          <button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label={`زيادة كمية ${product.name}`}><Plus size={13} /></button>
                        </div>
                      </div>
                      <button className="remove-item" type="button" onClick={() => changeQuantity(product.id, -cart[product.id])} aria-label={`إزالة ${product.name} من السلة`}><X size={16} /></button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="cart-total"><span>المجموع</span><strong>{formatPrice(cartTotal)}</strong></div>
                  <p>هذه سلة عرض تجريبية؛ لا تُنفَّذ طلبات أو عمليات دفع.</p>
                  <button className="checkout-button" type="button" disabled>الدفع غير مفعّل <Check size={16} /></button>
                  <button className="continue-shopping" type="button" onClick={() => setCartOpen(false)}>متابعة التصفّح</button>
                </div>
              </>
            )}
            <span className="cart-drawer-note">كل قطعة تحمل أثر صانعها.</span>
          </aside>
        </div>
      )}
    </div>
  );
}
