(function () {
  const CURRENCY = 'د.أ';
  const SHIPPING_FEE = 5;
  const FREE_SHIPPING_MIN = 50;
  const CODES = { ELEGANCE20: 0.2, ELEGANCE10: 0.1, WELCOME15: 0.15 };

  const CAT_MAP = {
    all: 'all',
    suits: 'بدلات رسمية',
    shirts: 'قمصان فاخرة',
    pants: 'بناطيل رجالية',
    shoes: 'أحذية رجالية'
  };

  const ITEMS = [
    { id: 101, name: 'بدلة سوداء رسمية', cat: 'بدلات رسمية', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 180, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%2317181c%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M95%2055%20L128%2045%20L150%20100%20L172%2045%20L205%2055%20L252%20180%20L218%20192%20L204%20135%20L204%20300%20L96%20300%20L96%20135%20L82%20192%20L48%20180%20Z%22/%3E%3Cpath%20d%3D%22M128%2045%20L150%20190%20L172%2045%22%20fill%3D%22%23fff%22/%3E%3Cpath%20d%3D%22M150%2070%20L142%2090%20L150%20160%20L158%2090%20Z%22%20fill%3D%22%237a1f2b%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22215%22%20r%3D%225%22%20fill%3D%22%23d4a94c%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22245%22%20r%3D%225%22%20fill%3D%22%23d4a94c%22/%3E%3C/g%3E%3C/svg%3E', desc: 'بدلة سوداء أنيقة للأعراس والمناسبات.' },
    { id: 102, name: 'بدلة كحلية', cat: 'بدلات رسمية', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 165, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%231f2c4d%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M95%2055%20L128%2045%20L150%20100%20L172%2045%20L205%2055%20L252%20180%20L218%20192%20L204%20135%20L204%20300%20L96%20300%20L96%20135%20L82%20192%20L48%20180%20Z%22/%3E%3Cpath%20d%3D%22M128%2045%20L150%20190%20L172%2045%22%20fill%3D%22%23fff%22/%3E%3Cpath%20d%3D%22M150%2070%20L142%2090%20L150%20160%20L158%2090%20Z%22%20fill%3D%22%237a1f2b%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22215%22%20r%3D%225%22%20fill%3D%22%23d4a94c%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22245%22%20r%3D%225%22%20fill%3D%22%23d4a94c%22/%3E%3C/g%3E%3C/svg%3E', desc: 'بدلة كحلية للدوام والمناسبات.' },
    { id: 103, name: 'بدلة رمادية', cat: 'بدلات رسمية', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 170, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%236f7580%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M95%2055%20L128%2045%20L150%20100%20L172%2045%20L205%2055%20L252%20180%20L218%20192%20L204%20135%20L204%20300%20L96%20300%20L96%20135%20L82%20192%20L48%20180%20Z%22/%3E%3Cpath%20d%3D%22M128%2045%20L150%20190%20L172%2045%22%20fill%3D%22%23fff%22/%3E%3Cpath%20d%3D%22M150%2070%20L142%2090%20L150%20160%20L158%2090%20Z%22%20fill%3D%22%237a1f2b%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22215%22%20r%3D%225%22%20fill%3D%22%23d4a94c%22/%3E%3Ccircle%20cx%3D%22150%22%20cy%3D%22245%22%20r%3D%225%22%20fill%3D%22%23d4a94c%22/%3E%3C/g%3E%3C/svg%3E', desc: 'بدلة رمادية مرتبة بقصة عصرية.' },
    { id: 104, name: 'قميص أبيض كلاسيكي', cat: 'قمصان فاخرة', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 25, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%23ffffff%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M100%2060%20L128%2046%20L150%2066%20L172%2046%20L200%2060%20L258%20120%20L230%20150%20L208%20128%20L208%20292%20L92%20292%20L92%20128%20L70%20150%20L42%20120%20Z%22/%3E%3Cpath%20d%3D%22M128%2046%20L150%2088%20L172%2046%20M150%2088%20L150%20292%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M160%20115h0M160%20155h0M160%20195h0M160%20235h0%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3C/svg%3E', desc: 'قميص أبيض قطن بيلبق مع كلشي.' },
    { id: 105, name: 'قميص سماوي', cat: 'قمصان فاخرة', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 24, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%239cc7ea%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M100%2060%20L128%2046%20L150%2066%20L172%2046%20L200%2060%20L258%20120%20L230%20150%20L208%20128%20L208%20292%20L92%20292%20L92%20128%20L70%20150%20L42%20120%20Z%22/%3E%3Cpath%20d%3D%22M128%2046%20L150%2088%20L172%2046%20M150%2088%20L150%20292%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M160%20115h0M160%20155h0M160%20195h0M160%20235h0%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3C/svg%3E', desc: 'قميص سماوي خفيف للدوام.' },
    { id: 106, name: 'قميص أسود', cat: 'قمصان فاخرة', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 26, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%231b1b1f%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M100%2060%20L128%2046%20L150%2066%20L172%2046%20L200%2060%20L258%20120%20L230%20150%20L208%20128%20L208%20292%20L92%20292%20L92%20128%20L70%20150%20L42%20120%20Z%22/%3E%3Cpath%20d%3D%22M128%2046%20L150%2088%20L172%2046%20M150%2088%20L150%20292%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M160%20115h0M160%20155h0M160%20195h0M160%20235h0%22%20stroke-width%3D%228%22%20stroke-linecap%3D%22round%22/%3E%3C/g%3E%3C/svg%3E', desc: 'قميص أسود للطلعات والسهرات.' },
    { id: 107, name: 'بنطال جينز أزرق', cat: 'بناطيل رجالية', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 30, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%233d5f8f%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M98%2040%20L202%2040%20L226%20305%20L174%20305%20L150%20135%20L126%20305%20L74%20305%20Z%22/%3E%3Cpath%20d%3D%22M98%2062%20L202%2062%20M150%2062%20L150%20135%22%20fill%3D%22none%22/%3E%3C/g%3E%3C/svg%3E', desc: 'جينز مريح للاستعمال اليومي.' },
    { id: 108, name: 'بنطال تشينو بيج', cat: 'بناطيل رجالية', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 28, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%23c9b08a%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M98%2040%20L202%2040%20L226%20305%20L174%20305%20L150%20135%20L126%20305%20L74%20305%20Z%22/%3E%3Cpath%20d%3D%22M98%2062%20L202%2062%20M150%2062%20L150%20135%22%20fill%3D%22none%22/%3E%3C/g%3E%3C/svg%3E', desc: 'تشينو بيج مرتب وعملي.' },
    { id: 109, name: 'بنطال رسمي أسود', cat: 'بناطيل رجالية', sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 32, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%231b1b1f%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M98%2040%20L202%2040%20L226%20305%20L174%20305%20L150%20135%20L126%20305%20L74%20305%20Z%22/%3E%3Cpath%20d%3D%22M98%2062%20L202%2062%20M150%2062%20L150%20135%22%20fill%3D%22none%22/%3E%3C/g%3E%3C/svg%3E', desc: 'بنطال أسود للدوام والمناسبات.' },
    { id: 110, name: 'حذاء رسمي أسود', cat: 'أحذية رجالية', sizes: ['40', '41', '42', '43', '44', '45'], price: 55, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%2317181c%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M40%20165%20Q45%20135%2075%20140%20L125%20150%20Q150%20185%20190%20185%20Q260%20195%20268%20225%20L268%20238%20L40%20238%20Z%22/%3E%3Cpath%20d%3D%22M40%20238%20L268%20238%20L265%20254%20L215%20254%20L205%20245%20L95%20245%20L90%20256%20L40%20256%20Z%22%20fill%3D%22%233a2a1c%22/%3E%3Cpath%20d%3D%22M128%20158%20L150%20145%20M143%20172%20L166%20158%20M162%20182%20L184%20169%22%20fill%3D%22none%22/%3E%3C/g%3E%3C/svg%3E', desc: 'حذاء جلد أسود للبدلات.' },
    { id: 111, name: 'حذاء رسمي بني', cat: 'أحذية رجالية', sizes: ['40', '41', '42', '43', '44', '45'], price: 55, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%236b4226%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M40%20165%20Q45%20135%2075%20140%20L125%20150%20Q150%20185%20190%20185%20Q260%20195%20268%20225%20L268%20238%20L40%20238%20Z%22/%3E%3Cpath%20d%3D%22M40%20238%20L268%20238%20L265%20254%20L215%20254%20L205%20245%20L95%20245%20L90%20256%20L40%20256%20Z%22%20fill%3D%22%233a2a1c%22/%3E%3Cpath%20d%3D%22M128%20158%20L150%20145%20M143%20172%20L166%20158%20M162%20182%20L184%20169%22%20fill%3D%22none%22/%3E%3C/g%3E%3C/svg%3E', desc: 'حذاء جلد بني كلاسيكي.' },
    { id: 112, name: 'سنيكرز أبيض', cat: 'أحذية رجالية', sizes: ['40', '41', '42', '43', '44', '45'], price: 45, img: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Crect%20width%3D%22300%22%20height%3D%22340%22%20fill%3D%22%23e9edf2%22/%3E%3Cg%20fill%3D%22%23ffffff%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M38%20150%20Q55%20130%2080%20145%20L130%20155%20Q165%20195%20215%20195%20Q268%20205%20270%20235%20L38%20235%20Z%22/%3E%3Cpath%20d%3D%22M34%20235%20L274%20235%20Q274%20265%20245%20265%20L55%20265%20Q34%20265%2034%20235%20Z%22%20fill%3D%22%23e5e7eb%22/%3E%3Cpath%20d%3D%22M135%20165%20L160%20152%20M150%20178%20L175%20165%20M168%20188%20L192%20177%22%20fill%3D%22none%22/%3E%3C/g%3E%3C/svg%3E', desc: 'سنيكرز أبيض مريح لكل يوم.' }
  ];

  // مقاسات كل قطعة
  const sizesOf = id => ((ITEMS.find(x => x.id === Number(id)) || { sizes: [] }).sizes);

  class Store {
    constructor() {
      this.cart = [];
      this.promo = null;
      this.method = 'كاش';
      this.category = 'all';
      this.size = null;
      this.maxPrice = 350;
      this.pickedSize = {};
      try { this.favs = JSON.parse(localStorage.getItem('favs')) || []; } catch (e) { this.favs = []; }
      try { this.cart = JSON.parse(localStorage.getItem('store_cart_v1') || '[]') || []; } catch (_) {}
      this.cart = this.cart.filter(x => ITEMS.some(p => p.id === x.id));
      this.favs = this.favs.filter(id => ITEMS.some(p => p.id === id));
      try { this.promo = JSON.parse(localStorage.getItem('store_promo_v1') || 'null'); } catch (_) {}
    }

    normalizeCat(cat) {
      if (!cat || cat === 'all') return 'all';
      if (CAT_MAP[cat]) return CAT_MAP[cat];
      return cat;
    }

    setCategory(cat) {
      this.category = this.normalizeCat(cat);
      this.syncFilterUI();
      this.drawProducts();
      this.drawCart();
    }

    setSize(sz) {
      this.size = this.size === sz ? null : sz;
      this.syncFilterUI();
      this.drawProducts();
      this.drawCart();
    }

    setMaxPrice(val) {
      this.maxPrice = Number(val) || 350;
      this.drawProducts();
      this.drawCart();
    }

    resetFilters() {
      this.category = 'all';
      this.size = null;
      this.maxPrice = 350;
      const slider = document.getElementById('priceRangeSlider');
      const label = document.getElementById('priceRangeVal');
      if (slider) slider.value = '350';
      if (label) label.textContent = 'حتى 350 د.أ';
      this.syncFilterUI();
      this.drawProducts();
      this.drawCart();
    }

    syncFilterUI() {
      document.querySelectorAll('.catalog-tab-btn').forEach(btn => {
        const btnCat = this.normalizeCat(btn.getAttribute('data-cat'));
        btn.classList.toggle('active', btnCat === this.category);
      });

      document.querySelectorAll('.filter-item[data-cat]').forEach(item => {
        const itemCat = this.normalizeCat(item.getAttribute('data-cat'));
        item.classList.toggle('active', itemCat === this.category);
      });

      document.querySelectorAll('.filter-size-chip[data-size]').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-size') === this.size);
      });
    }

    getFilteredItems() {
      return ITEMS.filter(p => {
        const catMatch = this.category === 'all' || p.cat === this.category;
        const sizeMatch = !this.size || (Array.isArray(p.sizes) && p.sizes.includes(this.size));
        const priceMatch = Number(p.price) <= Number(this.maxPrice);
        return catMatch && sizeMatch && priceMatch;
      });
    }

    bindFiltersOnce() {
      if (this._filtersBound) return;
      this._filtersBound = true;

      document.querySelectorAll('.catalog-tab-btn[data-cat], .filter-item[data-cat]').forEach(el => {
        el.addEventListener('click', e => {
          e.preventDefault();
          this.setCategory(el.getAttribute('data-cat'));
        });
      });

      document.querySelectorAll('.filter-size-chip[data-size]').forEach(chip => {
        chip.addEventListener('click', e => {
          e.preventDefault();
          this.setSize(chip.getAttribute('data-size'));
        });
      });

      const slider = document.getElementById('priceRangeSlider');
      if (slider) {
        slider.addEventListener('input', () => {
          this.setMaxPrice(slider.value);
        });
      }

      if (window.__pendingCategory) {
        this.category = this.normalizeCat(window.__pendingCategory);
        window.__pendingCategory = null;
      }
      this.syncFilterUI();
    }

    money(n) {
      return `${(Number(n) || 0).toFixed(2)} ${CURRENCY}`;
    }

    save() {
      try {
        localStorage.setItem('store_cart_v1', JSON.stringify(this.cart));
        localStorage.setItem('store_promo_v1', JSON.stringify(this.promo));
      } catch (_) {}
    }

    selected() {
      return this.cart.filter(x => x.sel !== false);
    }

    calc() {
      const list = this.selected();
      const count = list.reduce((s, x) => s + (Number(x.qty) || 1), 0);
      const sub = list.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.qty) || 1), 0);
      const disc = sub * (this.promo ? Number(this.promo.rate) || 0 : 0);
      const after = Math.max(0, sub - disc);
      const ship = sub === 0 || after >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
      return { count, sub, disc, ship, total: after + ship };
    }

    pickSize(id, sz) {
      this.pickedSize[id] = sz;
      this.drawProducts();
    }

    setItemSize(i, size) {
      const item = this.cart[i];
      const twin = this.cart.find(x => x !== item && x.id === item.id && x.size === size);
      if (twin) { twin.qty += item.qty; this.cart.splice(i, 1); }
      else item.size = size;
      this.save();
      this.drawCart();
    }

    toggleFav(id) {
      this.favs = this.favs.includes(id) ? this.favs.filter(x => x !== id) : [...this.favs, id];
      try { localStorage.setItem('favs', JSON.stringify(this.favs)); } catch (e) {}
      this.drawProducts();
      this.drawFavs();
    }

    openFavs() {
      this.drawFavs();
      document.getElementById('sFavs').style.display = 'flex';
    }

    drawFavs() {
      let box = document.getElementById('sFavs');
      if (!box) {
        box = document.createElement('div');
        box.id = 'sFavs';
        box.style.cssText = 'position:fixed; inset:0; background:rgba(0,0,0,0.5); display:none; justify-content:flex-end; z-index:99998; direction:rtl; text-align:right;';
        box.onclick = e => { if (e.target === box) box.style.display = 'none'; };
        document.body.appendChild(box);
        const btn = document.querySelector('.wishlist-badge-count')?.closest('button');
        if (btn) btn.onclick = () => this.openFavs();
      }
      document.querySelectorAll('.wishlist-badge-count').forEach(el => {
        el.textContent = this.favs.length;
        el.style.display = this.favs.length ? '' : 'none';
      });
      const rows = ITEMS.filter(p => this.favs.includes(p.id)).map(p => `
        <div style="display:flex; gap:10px; padding:12px; border-bottom:1px solid #eee;">
          <img src="${p.img}" alt="" style="width:80px; height:100px; object-fit:cover; background:#f4f4f4;">
          <div style="flex:1; display:flex; flex-direction:column; gap:6px; font-size:0.85rem;">
            <span>${p.name}</span>
            <strong>${this.money(p.price)}</strong>
            <div style="display:flex; gap:6px; margin-top:auto;">
              <button type="button" onclick="document.getElementById('sFavs').style.display='none'; window.store.add(${p.id})" style="border:none; background:#000; color:#fff; padding:6px 12px; cursor:pointer;">أضف للسلة</button>
              <button type="button" onclick="window.store.toggleFav(${p.id})" style="border:1px solid #ddd; background:#fff; padding:6px 12px; cursor:pointer;">إزالة</button>
            </div>
          </div>
        </div>`).join('');
      box.innerHTML = `
        <div style="width:100%; max-width:440px; height:100%; overflow-y:auto; background:#fff; color:#0f172a;">
          <div style="display:flex; justify-content:space-between; padding:14px 16px; border-bottom:1px solid #eee;">
            <strong>المفضلة (${this.favs.length})</strong>
            <button type="button" onclick="document.getElementById('sFavs').style.display='none'" style="border:none; background:none; font-size:1.2rem; cursor:pointer;">✕</button>
          </div>
          ${rows || '<div style="text-align:center; padding:60px 20px; color:#777;">♡<br>لسا ما ضفت إشي</div>'}
        </div>`;
    }

    add(id, open = true) {
      const p = ITEMS.find(x => Number(x.id) === Number(id));
      if (!p) return;
      const size = sizesOf(p.id).length ? this.pickedSize[p.id] : '';
      if (size === undefined) {
        alert('اختار المقاس من تحت القطعة أول');
        document.getElementById(`sizes-${p.id}`)?.scrollIntoView({ block: 'center' });
        return false;
      }
      const found = this.cart.find(x => Number(x.id) === Number(p.id) && x.size === size);
      if (found) { found.qty += 1; found.sel = true; }
      else this.cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, size, qty: 1, sel: true });
      this.save();
      this.drawCart();
      if (open) this.openCart();
    }

    buyNow(id) {
      if (this.add(id, false) !== false) this.openPay();
    }

    openCart() {
      document.getElementById('sCart').style.display = 'flex';
    }

    closeCart() {
      document.getElementById('sCart').style.display = 'none';
    }

    toggle(i) {
      this.cart[i].sel = this.cart[i].sel === false;
      this.save();
      this.drawCart();
    }

    toggleAll(on) {
      this.cart.forEach(x => { x.sel = on; });
      this.save();
      this.drawCart();
    }

    qty(i, d) {
      if (!this.cart[i]) return;
      this.cart[i].qty += d;
      if (this.cart[i].qty <= 0) this.cart.splice(i, 1);
      this.save();
      this.drawCart();
    }

    del(i) {
      this.cart.splice(i, 1);
      this.save();
      this.drawCart();
    }

    applyCode(val) {
      const code = String(val || '').trim().toUpperCase();
      if (!code || !Object.prototype.hasOwnProperty.call(CODES, code)) {
        alert('كود الخصم غير صحيح. جرّبي: ELEGANCE20');
        return;
      }
      this.promo = { code, rate: CODES[code] };
      this.save();
      this.drawCart();
    }

    cleanOldCatalogUI() {
      const idsToHide = [
        'catalogSearchInput',
        'catalogResultsCount',
        'catalogSortSelect'
      ];
      for (const id of idsToHide) {
        const el = document.getElementById(id);
        if (el) el.style.setProperty('display', 'none', 'important');
      }

      const toolbar = document.querySelector('#catalog .catalog-toolbar');
      if (toolbar) toolbar.style.setProperty('display', 'none', 'important');

      const sidebar = document.querySelector('#catalog .catalog-sidebar');
      if (sidebar) sidebar.style.setProperty('display', 'none', 'important');

      const catalogLayout = document.querySelector('#catalog .catalog-layout');
      if (catalogLayout) {
        catalogLayout.style.setProperty('display', 'block', 'important');
        catalogLayout.style.setProperty('grid-template-columns', '1fr', 'important');
        catalogLayout.style.setProperty('gap', '0px', 'important');
        catalogLayout.style.setProperty('margin-top', '0px', 'important');
        catalogLayout.style.setProperty('padding-top', '0px', 'important');
      }

      const catalogMain = document.querySelector('#catalog .catalog-main');
      if (catalogMain) {
        catalogMain.style.setProperty('width', '100%', 'important');
        catalogMain.style.setProperty('max-width', '100%', 'important');
        catalogMain.style.setProperty('margin', '0px', 'important');
        catalogMain.style.setProperty('padding', '0px', 'important');
        catalogMain.style.setProperty('direction', 'rtl', 'important');
        catalogMain.style.setProperty('text-align', 'right', 'important');
      }

      const words = ['عرض المنتجات', 'الترتيب:', 'الترتيب', 'الأكثر طلباً', 'الأكثر طلبا', 'تقييماً', 'تقييما', 'ابحث باسم القطعة'];
      const els = Array.from(document.querySelectorAll('#catalog label, #catalog span, #catalog select, #catalog input, #catalog p'));
      for (const el of els) {
        if (el.closest('#liveStoreApp')) continue;
        const txt = (el.textContent || '').trim();
        const ph = (el.getAttribute && el.getAttribute('placeholder')) || '';
        if (words.some(w => txt.includes(w) || ph.includes(w))) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    }

    ensureRoot() {
      this.cleanOldCatalogUI();

      const catalogSection = document.getElementById('catalog');
      let root = document.getElementById('liveStoreApp');
      if (!root) {
        root = document.createElement('div');
        root.id = 'liveStoreApp';
        root.style.cssText = 'max-width:1200px; width:100%; margin:4px auto 24px; padding:0 8px; font-family:inherit; direction:rtl; text-align:right;';
      }

      if (catalogSection && root.parentNode !== catalogSection) {
        catalogSection.appendChild(root);
      } else if (!root.parentNode) {
        document.body.appendChild(root);
      }

      return root;
    }

    drawProducts() {
      const root = this.ensureRoot();
      let wrap = document.getElementById('liveProductsSection');
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.id = 'liveProductsSection';
        wrap.style.cssText = 'direction:rtl; text-align:right; margin-top:0;';
        wrap.innerHTML = `
          <h2 id="liveProductsTitle" style="margin:0 0 12px; font-size:1.25rem; font-weight:900; color:#0f172a; text-align:right;">المنتجات المتوفرة</h2>
          <div id="liveProductsGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:16px; justify-content:start; align-items:stretch;"></div>
        `;
      }
      root.prepend(wrap);

      const list = this.getFilteredItems();
      const titleEl = document.getElementById('liveProductsTitle');
      if (titleEl) {
        const parts = ['المنتجات المتوفرة'];
        if (this.category !== 'all') parts.push(this.category);
        if (this.size) parts.push(`مقاس ${this.size}`);
        titleEl.textContent = `${parts.join(' - ')} (${list.length})`;
      }

      const grid = document.getElementById('liveProductsGrid');
      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; background:#fff; border:1px solid #e2e8f0; border-radius:12px; padding:20px; text-align:center; color:#475569; font-weight:700;">لا توجد منتجات مطابقة للفلاتر الحالية.</div>`;
        return;
      }

      grid.innerHTML = list.map(p => `
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:12px; padding:12px; display:flex; flex-direction:column; gap:8px; box-shadow:0 4px 14px rgba(15,23,42,0.05); text-align:right;">
          <img src="${p.img}" alt="${p.name}" style="width:100%; height:220px; object-fit:cover; border-radius:8px; background:#f8fafc;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.78rem; color:#b45309; font-weight:800;">${p.cat}</span>
            <button type="button" aria-label="المفضلة" onclick="window.store.toggleFav(${p.id})" style="border:none; background:none; cursor:pointer; font-size:1.4rem; color:#e11d48;">${this.favs.includes(p.id) ? '♥' : '♡'}</button>
          </div>
          <div style="font-size:1rem; font-weight:900; color:#0f172a;">${p.name}</div>
          <div style="font-size:0.86rem; color:#475569;">${p.desc}</div>
          <div style="font-size:1.05rem; font-weight:900; color:#0f172a;">${this.money(p.price)}</div>
          <div id="sizes-${p.id}" style="display:flex; flex-wrap:wrap; gap:6px;">
            ${sizesOf(p.id).map(z => `<button type="button" onclick="window.store.pickSize(${p.id}, '${z}')" style="min-width:36px; padding:4px 8px; border-radius:6px; cursor:pointer; border:1px solid #94a3b8; background:${this.pickedSize[p.id] === z ? '#0f172a' : '#fff'}; color:${this.pickedSize[p.id] === z ? '#fff' : '#0f172a'};">${z}</button>`).join('')}
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:auto;">
            <button type="button" onclick="window.store.buyNow(${p.id})" style="padding:9px; border:none; border-radius:8px; background:#0f172a; color:#fff; font-weight:800; cursor:pointer;">اطلب الآن</button>
            <button type="button" onclick="window.store.add(${p.id})" style="padding:9px; border:1px solid #0f172a; border-radius:8px; background:#fff; color:#0f172a; font-weight:800; cursor:pointer;">أضف للسلة</button>
          </div>
        </div>
      `).join('');
    }

    drawCart() {
      this.ensureRoot();
      this.drawProducts();
      this.drawFavs();

      let box = document.getElementById('sCart');
      if (!box) {
        box = document.createElement('div');
        box.id = 'sCart';
        box.style.cssText = 'position:fixed; inset:0; background:rgba(0,0,0,0.5); display:none; justify-content:flex-end; z-index:99999; direction:rtl; text-align:right;';
        box.onclick = e => { if (e.target === box) this.closeCart(); };
        document.body.appendChild(box);
        const btn = document.getElementById('openCartBtn');
        if (btn) btn.addEventListener('click', () => this.openCart());
      }

      const allCount = this.cart.reduce((n, x) => n + x.qty, 0);
      document.querySelectorAll('.cart-badge-count').forEach(el => {
        el.textContent = allCount;
        el.style.display = allCount ? '' : 'none';
      });

      const { count, sub, disc, ship, total } = this.calc();
      const after = sub - disc;
      const left = Math.max(0, FREE_SHIPPING_MIN - after);
      const allOn = this.cart.length && this.cart.every(x => x.sel !== false);

      const rows = this.cart.map((x, i) => {
        return `
          <div style="display:flex; gap:10px; background:#fff; padding:12px; border-bottom:1px solid #eee;">
            <input type="checkbox" ${x.sel !== false ? 'checked' : ''} onchange="window.store.toggle(${i})" style="width:20px; height:20px; accent-color:#000; align-self:center;">
            <img src="${x.img}" alt="" style="width:90px; height:118px; object-fit:cover; background:#f4f4f4;">
            <div style="flex:1; min-width:0; display:flex; flex-direction:column; gap:8px;">
              <div style="display:flex; gap:6px; justify-content:space-between;">
                <div style="font-size:0.85rem; color:#222; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${x.name}</div>
                <button type="button" onclick="window.store.del(${i})" aria-label="حذف" style="border:none; background:none; cursor:pointer;">🗑</button>
              </div>
              ${sizesOf(x.id).length ? `<select onchange="window.store.setItemSize(${i}, this.value)" style="align-self:flex-start; border:none; background:#f4f4f4; padding:4px 8px; font-family:inherit; font-size:0.78rem;">
                ${x.size ? '' : '<option selected disabled>اختار المقاس</option>'}
                ${sizesOf(x.id).map(z => `<option ${z === x.size ? 'selected' : ''}>${z}</option>`).join('')}
              </select>` : ''}
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
                <strong style="color:#fa6338;">${this.money(x.price)}</strong>
                <div style="display:flex; align-items:center; border:1px solid #ddd;">
                  <button type="button" onclick="window.store.qty(${i}, -1)" style="width:28px; height:26px; border:none; background:#fff; cursor:pointer;">−</button>
                  <span style="min-width:28px; text-align:center; font-size:0.85rem;">${x.qty}</span>
                  <button type="button" onclick="window.store.qty(${i}, 1)" style="width:28px; height:26px; border:none; background:#fff; cursor:pointer;">+</button>
                </div>
              </div>
            </div>
          </div>`;
      }).join('');

      box.innerHTML = `
        <div style="width:100%; max-width:440px; height:100%; display:flex; flex-direction:column; background:#f6f6f6;">
          <div style="display:flex; justify-content:space-between; align-items:center; background:#fff; padding:14px 16px;">
            <strong>سلة التسوق (${allCount})</strong>
            <button type="button" onclick="window.store.closeCart()" style="border:none; background:none; font-size:1.2rem; cursor:pointer;">✕</button>
          </div>
          <div style="background:#fff7ec; padding:9px 16px; font-size:0.8rem;">
            🚚 ${left ? `ضيف بقيمة <b style="color:#fa6338;">${this.money(left)}</b> لتحصل على توصيل مجاني` : 'مبروك! التوصيل مجاني'}
            <div style="height:4px; background:#eee; margin-top:6px;"><div style="height:4px; background:#fa6338; width:${Math.min(100, after / FREE_SHIPPING_MIN * 100)}%;"></div></div>
          </div>
          <div style="flex:1; overflow-y:auto;">${rows || '<div style="text-align:center; padding:60px 20px; color:#777;">🛒<br>سلتك فارغة</div>'}</div>
          <div style="background:#fff; border-top:1px solid #eee; padding:10px 14px;">
            <div style="display:flex; gap:8px; margin-bottom:10px;">
              <input type="text" id="livePromoInput" value="${this.promo ? this.promo.code : ''}" placeholder="كود الخصم" style="flex:1; min-width:0; padding:8px; border:1px solid #ddd;">
              <button type="button" onclick="window.store.applyCode(document.getElementById('livePromoInput').value)" style="border:1px solid #000; background:#fff; padding:8px 14px; cursor:pointer;">تطبيق</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
              <label style="font-size:0.85rem; display:flex; gap:6px; align-items:center;"><input type="checkbox" ${allOn ? 'checked' : ''} onchange="window.store.toggleAll(this.checked)" style="width:20px; height:20px; accent-color:#000;">الكل</label>
              <div style="margin-inline-start:auto; text-align:left;">
                <strong style="color:#fa6338; font-size:1.05rem;">${this.money(total)}</strong>
                <div style="font-size:0.7rem; color:#777;">${disc ? `وفرت ${this.money(disc)} · ` : ''}${ship ? `شامل التوصيل ${this.money(ship)}` : 'توصيل مجاني'}</div>
              </div>
              <button type="button" onclick="window.store.openPay()" style="border:none; background:#000; color:#fff; font-weight:800; padding:12px 20px; cursor:pointer;">إتمام الطلب (${count})</button>
            </div>
          </div>
        </div>`;
    }

    openPay() {
      if (!this.selected().length) {
        alert('اختار قطعة واحدة على الأقل');
        return;
      }
      if (this.selected().some(x => sizesOf(x.id).length && !x.size)) {
        alert('في قطعة بالسلة بدون مقاس، اختاره أول');
        this.openCart();
        return;
      }

      let modal = document.getElementById('livePayModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'livePayModal';
        modal.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.65); display:flex; align-items:center; justify-content:center; padding:14px; z-index:999999; direction:rtl;';
        document.body.appendChild(modal);
      }

      const { sub, disc, ship, total } = this.calc();
      const summary = this.selected().map(x => `<div style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px dashed #e2e8f0; font-size:0.88rem;"><span>${x.name}${x.size ? ' (' + x.size + ')' : ''} × ${x.qty}</span><strong>${this.money(x.price * x.qty)}</strong></div>`).join('');

      modal.innerHTML = `
        <div id="livePayCard" style="background:#fff; width:100%; max-width:480px; border-radius:14px; padding:20px; position:relative; max-height:92vh; overflow-y:auto;">
          <button type="button" onclick="document.getElementById('livePayModal').style.display='none'" style="position:absolute; top:12px; left:12px; border:none; background:#f1f5f9; width:32px; height:32px; border-radius:50%; font-weight:800; cursor:pointer;">✕</button>
          <h2 style="margin:0 0 10px; font-size:1.2rem; color:#0f172a;">معلومات الدفع والتوصيل</h2>

          <div style="background:#f8fafc; padding:10px; border-radius:10px; margin-bottom:12px;">
            ${summary}
            <div style="margin-top:8px; font-size:0.88rem;">
              <div>المجموع الفرعي: <strong>${this.money(sub)}</strong></div>
              ${disc > 0 ? `<div style="color:#15803d;">الخصم: <strong>-${this.money(disc)}</strong></div>` : ''}
              <div>التوصيل: <strong>${ship === 0 ? 'مجاني' : this.money(ship)}</strong></div>
              <div style="font-size:1rem; margin-top:4px;">المجموع النهائي: <strong>${this.money(total)}</strong></div>
            </div>
          </div>

          <form id="livePayForm" style="display:grid; gap:10px;">
            <input type="text" id="payName" required placeholder="الاسم" style="padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px;">
            <input type="tel" id="payPhone" required placeholder="رقم التليفون" style="padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px;">
            <input type="text" id="payAddress" required placeholder="العنوان" style="padding:9px 12px; border:1px solid #cbd5e1; border-radius:8px;">

            <div>
              <div style="font-weight:800; font-size:0.88rem; margin-bottom:6px;">طريقة الدفع:</div>
              <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px;">
                <button type="button" id="mCash" onclick="window.store.setMethod('كاش')" style="padding:9px; border-radius:8px; border:2px solid ${this.method === 'كاش' ? '#0f172a' : '#cbd5e1'}; background:${this.method === 'كاش' ? '#f1f5f9' : '#fff'}; font-weight:800; cursor:pointer;">كاش</button>
                <button type="button" id="mCliq" onclick="window.store.setMethod('كليك')" style="padding:9px; border-radius:8px; border:2px solid ${this.method === 'كليك' ? '#0f172a' : '#cbd5e1'}; background:${this.method === 'كليك' ? '#f1f5f9' : '#fff'}; font-weight:800; cursor:pointer;">كليك</button>
                <button type="button" id="mVisa" onclick="window.store.setMethod('فيزا')" style="padding:9px; border-radius:8px; border:2px solid ${this.method === 'فيزا' ? '#0f172a' : '#cbd5e1'}; background:${this.method === 'فيزا' ? '#f1f5f9' : '#fff'}; font-weight:800; cursor:pointer;">فيزا</button>
              </div>
            </div>

            <div id="payNote" style="display:${this.method === 'كاش' ? 'none' : 'block'}; background:#f8fafc; padding:10px; border-radius:8px; font-size:0.85rem;">ما رح ينسحب أي مبلغ هلا. المحل بيتواصل معك على رقمك لترتيب الدفع.</div>

            <button type="submit" style="padding:11px; border:none; border-radius:8px; background:#0f172a; color:#fff; font-weight:800; font-size:1rem; cursor:pointer;">تأكيد الطلب</button>
          </form>
        </div>
      `;

      modal.style.display = 'flex';

      document.getElementById('livePayForm').onsubmit = async e => {
        e.preventDefault();
        const name = document.getElementById('payName').value.trim();
        const phone = document.getElementById('payPhone').value.trim();
        const address = document.getElementById('payAddress').value.trim();
        if (!name || !phone || !address) return;

        const btn = e.target.querySelector('button[type="submit"]');
        btn.disabled = true;
        let paid;
        try {
          const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name, phone, address,
              method: this.method,
              code: this.promo ? this.promo.code : null,
              items: this.selected().map(x => ({ id: x.id, size: x.size, qty: x.qty }))
            })
          });
          const data = await res.json();
          if (!res.ok || !data.success) throw new Error('save failed');
          paid = data.total;
        } catch (err) {
          btn.disabled = false;
          alert('ما قدرنا نحفظ الطلب، جرّب مرة ثانية');
          return;
        }
        this.cart = this.cart.filter(x => x.sel === false);
        this.promo = null;
        this.save();
        this.drawCart();

        document.getElementById('livePayCard').innerHTML = `
          <div style="text-align:center; padding:10px;">
            <h2 style="margin:0 0 8px; color:#15803d;">تم استلام طلبك ✓</h2>
            <p style="margin:0 0 6px;"><strong>الاسم:</strong> ${name}</p>
            <p style="margin:0 0 6px;"><strong>رقم التليفون:</strong> ${phone}</p>
            <p style="margin:0 0 6px;"><strong>العنوان:</strong> ${address}</p>
            <p style="margin:0 0 6px;"><strong>طريقة الدفع:</strong> ${this.method}</p>
            <p style="margin:0 0 14px;"><strong>المبلغ:</strong> ${this.money(paid)}</p>
            <button type="button" onclick="document.getElementById('livePayModal').style.display='none'" style="width:100%; padding:10px; border:none; border-radius:8px; background:#0f172a; color:#fff; font-weight:800; cursor:pointer;">إغلاق</button>
          </div>
        `;
      };
    }

    setMethod(m) {
      this.method = m;
      [['mCash', 'كاش'], ['mCliq', 'كليك'], ['mVisa', 'فيزا']].forEach(([id, name]) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.border = `2px solid ${m === name ? '#0f172a' : '#cbd5e1'}`;
        el.style.background = m === name ? '#f1f5f9' : '#fff';
      });
      const note = document.getElementById('payNote');
      if (note) note.style.display = m === 'كاش' ? 'none' : 'block';
    }

    start() {
      this.bindFiltersOnce();
      this.drawProducts();
      this.drawCart();
      setTimeout(() => {
        this.bindFiltersOnce();
        this.ensureRoot();
        this.drawProducts();
        this.drawCart();
      }, 250);
    }
  }

  const store = new Store();
  window.store = store;
  window.app = store;
  window.luxuryApp = store;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => store.start());
  } else {
    store.start();
  }
})();

// ===== مساعد الزباين =====
(function () {
  const history = [];
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:fixed; bottom:18px; left:18px; z-index:9000; direction:rtl; text-align:right; font-family:inherit;';
  wrap.innerHTML = `
    <div id="aiPanel" style="display:none; flex-direction:column; width:min(320px, calc(100vw - 36px)); height:420px; max-height:70vh; background:#fff; color:#0f172a; border:1px solid #cbd5e1; border-radius:14px; overflow:hidden; margin-bottom:10px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
      <div style="background:#0f172a; color:#fff; padding:12px; font-weight:800;">مساعد ELEGANCE ✨</div>
      <div id="aiMsgs" style="flex:1; overflow-y:auto; padding:10px; display:flex; flex-direction:column; gap:8px; font-size:0.88rem;"></div>
      <form id="aiForm" style="display:flex; gap:6px; padding:8px; border-top:1px solid #eee;">
        <input id="aiInput" maxlength="500" placeholder="اسأل عن اللبس أو التوصيل..." style="flex:1; min-width:0; padding:8px; border:1px solid #cbd5e1; border-radius:8px;">
        <button style="border:none; background:#0f172a; color:#fff; border-radius:8px; padding:8px 12px; cursor:pointer;">إرسال</button>
      </form>
    </div>
    <button type="button" id="aiToggle" aria-label="المساعد" style="width:56px; height:56px; border-radius:50%; border:none; background:#0f172a; color:#fff; font-size:1.5rem; cursor:pointer;">💬</button>`;
  document.body.appendChild(wrap);

  const $ = id => document.getElementById(id);
  const say = (text, mine) => {
    const el = document.createElement('div');
    el.textContent = text;
    el.style.cssText = `padding:8px 10px; border-radius:10px; max-width:85%; white-space:pre-wrap; align-self:${mine ? 'flex-start' : 'flex-end'}; background:${mine ? '#e2e8f0' : '#fef3c7'};`;
    $('aiMsgs').appendChild(el);
    $('aiMsgs').scrollTop = $('aiMsgs').scrollHeight;
    return el;
  };
  say('أهلاً! كيف بقدر أساعدك؟', false);

  $('aiToggle').onclick = () => {
    $('aiPanel').style.display = $('aiPanel').style.display === 'none' ? 'flex' : 'none';
  };

  let busy = false;
  $('aiForm').onsubmit = async e => {
    e.preventDefault();
    const text = $('aiInput').value.trim();
    if (!text || busy) return;
    busy = true;
    $('aiInput').value = '';
    say(text, true);
    history.push({ role: 'user', text });
    const waiting = say('...', false);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-7) })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error('chat failed');
      waiting.textContent = data.reply;
      history.push({ role: 'model', text: data.reply });
    } catch (err) {
      history.pop();
      waiting.textContent = 'المساعد مش متاح هلا، جرّب بعد شوي.';
    }
    busy = false;
  };
})();
