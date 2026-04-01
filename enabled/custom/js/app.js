 
    // ================================================================
    //  ★  ALL PRICING / CONTENT LIVES HERE — just edit these objects
    // ================================================================
    
    const PROBLEMS = [
        { id:'slow',    icon:'🐌', name:'Slow / Freezing',    base:65  },
        { id:'virus',   icon:'🦠', name:'Virus / Malware',    base:85  },
        { id:'boot',    icon:'💥', name:"Won't Boot / OS",    base:95  },
        { id:'hardware',icon:'🔩', name:'Hardware / Screen',  base:75  },
        { id:'network', icon:'📡', name:'Network / WiFi',     base:65  },
        { id:'mobile',  icon:'📱', name:'Mobile Device',      base:55  },
        { id:'data',    icon:'💾', name:'Data Recovery',      base:120 },
        { id:'upgrade', icon:'⚡', name:'Upgrade (RAM/SSD)',  base:80  },
      ];
      
      const REPAIR_FEATURES = [
        { id:'wipe',    name:'Wipe & Reinstall OS',     desc:'Clean slate — factory fresh Windows/Mac install',                cost:60  },
        { id:'backup',  name:'Full User Backup',         desc:'Everything pulled before we touch a thing',                      cost:40  },
        { id:'drivers', name:'Driver Reinstall',         desc:'All hardware drivers freshly installed & verified',              cost:25  },
        { id:'optimize',name:'Boot Optimization',        desc:'Startup items cleaned, services trimmed, RAM freed',            cost:35  },
        { id:'transfer',name:'Data Transfer',            desc:'Move files to new drive or machine',                            cost:50  },
        { id:'clean',   name:'Physical Cleaning',        desc:'Thermal paste, fans, dust removal — runs cooler & quieter',    cost:30  },
      ];
      
      const DATA_OPTIONS = [
        { id:'none',    icon:'⏭',  name:'No Extra Data',  desc:'Standard system file backup only',            price:0   },
        { id:'pull',    icon:'📤',  name:'Pull & Hand Off', desc:'We pull everything, dump to your drive',      price:60  },
        { id:'host',    icon:'☁️',  name:'Host + Access Tool',desc:'We store it, you get a tool to access it anytime', price:99 },
      ];
      
      const BASE_PACKAGES = [
        { id:'p1',  name:'Starter',  pages:1,  sections:4,  price:199, desc:'1 page · 4 sections' },
        { id:'p3',  name:'Basic',    pages:3,  sections:12, price:349, desc:'3 pages · home + 2' },
        { id:'p5',  name:'Standard', pages:5,  sections:20, price:549, desc:'5 pages · full site' },
        { id:'p7',  name:'Pro',      pages:7,  sections:28, price:799, desc:'7 pages · pro site' },
        { id:'p10', name:'Agency',   pages:10, sections:40, price:1199,desc:'10 pages · full build' },
      ];
      
      const DESIGN_FEATURES = [
        { id:'hero',    name:'Animated Hero Section',    desc:'Full-screen hero with motion, glow, and typed effects',        cost:149, monthly:0  },
        { id:'cards',   name:'Sick CSS Cards',           desc:'Hover-animated, glowing, breathing card layouts',             cost:99,  monthly:0  },
        { id:'scroll',  name:'Scroll Animations',        desc:'Elements breathe in as you scroll — full organism vibes',     cost:129, monthly:0  },
        { id:'lightbox',name:'Lightbox Image Gallery',   desc:'Click-to-expand gallery with lazy load and swipe support',    cost:149, monthly:0  },
        { id:'dark',    name:'Dark / Light Toggle',      desc:'User-switchable theme with smooth transitions',               cost:79,  monthly:0  },
        { id:'parallax',name:'Parallax Sections',        desc:'Depth layers that move at different speeds on scroll',        cost:99,  monthly:0  },
      ];
      
      const DEV_FEATURES = [
        { id:'form',    name:'Smart Contact Form',       desc:'Visitor submits → lands in your inbox. Spam filtered.',       cost:99,  monthly:0  },
        { id:'login',   name:'Login / Auth System',      desc:'User accounts, sessions, protected pages',                    cost:499, monthly:0  },
        { id:'portal',  name:'Client / Tenant Portal',   desc:'Custom portal — data views, uploads, messaging',              cost:799, monthly:49 },
        { id:'ecom',    name:'E-Commerce (Stripe)',       desc:'Product pages, cart, checkout, order management',            cost:1299,monthly:0  },
        { id:'api',     name:'Third-Party API Integration', desc:'Connect to external services, data sources, CRMs',         cost:399, monthly:0  },
        { id:'mobile',  name:'Mobile App (iOS + Android)', desc:'React Native app — same codebase, ships to both stores',   cost:1999,monthly:0  },
      ];
      
      const CONTENT_FEATURES = [
        { id:'blog',    name:'Blog / News Feed',         desc:'Full post editor, categories, tags, RSS',                     cost:299, monthly:19 },
        { id:'catalog', name:'Product Catalog',          desc:'Browsable catalog with filters, no checkout needed',          cost:249, monthly:0  },
        { id:'cms',     name:'Content Update Tool',      desc:'You update your own text & images via a dashboard I host',    cost:299, monthly:29 },
        { id:'datav',   name:'Data Dashboard',           desc:'Visual charts and tables pulling from your data source',      cost:599, monthly:39 },
        { id:'seo',     name:'SEO Package',              desc:'Schema markup, sitemap, meta optimization, Google Search Console', cost:199, monthly:0 },
        { id:'analytics',name:'Analytics Dashboard',    desc:'Visitor tracking, heatmaps, conversion funnels — hosted',     cost:149, monthly:19 },
      ];
      ////////////////////////////////////// l;.....................:
      // ================================================================
      //  RENDER FUNCTIONS
      // ================================================================
      
      function renderAll() {
        renderProblems();
        renderRepairFeats();
        renderDataOpts();
        renderBasePackages();
        renderFeatAddons('design-feats', DESIGN_FEATURES);
        renderFeatAddons('dev-feats', DEV_FEATURES);
        renderFeatAddons('content-feats', CONTENT_FEATURES);
        // default selections
        document.querySelector('#prob-grid .prob-chip').classList.add('selected');
        document.querySelector('#data-opts .data-opt').classList.add('selected');
        document.querySelector('#pkg-cards .pkg-card').classList.add('selected');
        recalcWO();
        recalcProj();
      }
      
      function renderProblems() {
        const el = document.getElementById('prob-grid');
        el.innerHTML = PROBLEMS.map(p => `
          <div class="prob-chip" data-id="${p.id}" data-base="${p.base}" onclick="selectProb(this)">
            <div class="prob-icon">${p.icon}</div>
            <div class="prob-name">${p.name}</div>
            <div class="prob-base">From $${p.base}</div>
          </div>`).join('');
      }
      
      function renderRepairFeats() {
        const el = document.getElementById('repair-feats');
        el.innerHTML = REPAIR_FEATURES.map(f => `
          <div class="feat-item" data-id="${f.id}" data-cost="${f.cost}" onclick="toggleFeat(this)">
            <div class="toggle"></div>
            <div class="feat-info">
              <div class="feat-name">${f.name}</div>
              <div class="feat-desc">${f.desc}</div>
            </div>
            <div class="feat-cost">+$${f.cost}</div>
          </div>`).join('');
      }
      
      function renderDataOpts() {
        const el = document.getElementById('data-opts');
        el.innerHTML = DATA_OPTIONS.map(d => `
          <div class="data-opt" data-id="${d.id}" data-price="${d.price}" onclick="selectData(this)">
            <div class="d-icon">${d.icon}</div>
            <div class="d-name">${d.name}</div>
            <div class="d-desc">${d.desc}</div>
            <div class="d-price">${d.price === 0 ? 'Included' : '+$' + d.price}</div>
          </div>`).join('');
      }
      
      function renderBasePackages() {
        const el = document.getElementById('pkg-cards');
        el.innerHTML = BASE_PACKAGES.map(p => `
          <div class="pkg-card" data-id="${p.id}" data-price="${p.price}" onclick="selectPkg(this)">
            <div class="pkg-name">${p.name}</div>
            <div class="pkg-pages">${p.desc}</div>
            <div class="pkg-price">$${p.price}</div>
            <div class="pkg-inc">Basic form included<br/>Mobile responsive</div>
          </div>`).join('');
      }
      
      function renderFeatAddons(containerId, features) {
        const el = document.getElementById(containerId);
        el.innerHTML = features.map(f => `
          <div class="feat-addon" data-id="${f.id}" data-cost="${f.cost}" data-monthly="${f.monthly}" onclick="toggleAddon(this)">
            <div class="toggle"></div>
            <div class="fa-info">
              <div class="fa-name">${f.name}</div>
              <div class="fa-desc">${f.desc}</div>
            </div>
            <div class="fa-cost">+$${f.cost.toLocaleString()}${f.monthly > 0 ? `<span class="mo">+$${f.monthly}/mo</span>` : ''}</div>
          </div>`).join('');
      }
      
      
      // ================================================================
      //  INTERACTION
      // ================================================================
      
      function selectProb(el) {
        document.querySelectorAll('.prob-chip').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        recalcWO();
      }
      function toggleFeat(el) { el.classList.toggle('on'); recalcWO(); }
      function selectData(el) {
        document.querySelectorAll('.data-opt').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        recalcWO();
      }
      function selectPkg(el) {
        document.querySelectorAll('.pkg-card').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        recalcProj();
      }
      function toggleAddon(el) { el.classList.toggle('on'); recalcProj(); }
      
      
      // ================================================================
      //  RECALC
      // ================================================================
      
      function recalcWO() {
        const diag = 65;
        const probEl = document.querySelector('.prob-chip.selected');
        const probCost = probEl ? parseInt(probEl.dataset.base) - diag : 0;
        let featCost = 0;
        document.querySelectorAll('.feat-item.on').forEach(f => featCost += parseInt(f.dataset.cost));
        const dataEl = document.querySelector('.data-opt.selected');
        const dataCost = dataEl ? parseInt(dataEl.dataset.price) : 0;
        const total = diag + Math.max(probCost, 0) + featCost + dataCost;
      
        document.getElementById('wo-b-prob').textContent = probCost > 0 ? '+$' + probCost : '$0';
        document.getElementById('wo-b-feats').textContent = featCost > 0 ? '+$' + featCost : '$0';
        document.getElementById('wo-b-data').textContent = dataCost > 0 ? '+$' + dataCost : 'Incl.';
        document.getElementById('wo-b-total').textContent = '$' + total;
        document.getElementById('wo-total').textContent = '$' + total;
      
        // Tags
        const tags = [];
        if (probEl) tags.push(probEl.querySelector('.prob-name').textContent);
        document.querySelectorAll('.feat-item.on').forEach(f => tags.push(f.querySelector('.feat-name').textContent));
        if (dataEl && dataEl.dataset.price !== '0') tags.push(dataEl.querySelector('.d-name').textContent);
        renderTags('wo-tags', tags);
      }
      
      function recalcProj() {
        const pkgEl = document.querySelector('.pkg-card.selected');
        const base = pkgEl ? parseInt(pkgEl.dataset.price) : 199;
        let design = 0, dev = 0, content = 0, monthly = 0;
      
        document.querySelectorAll('#design-feats .feat-addon.on').forEach(f => design += parseInt(f.dataset.cost));
        document.querySelectorAll('#dev-feats .feat-addon.on').forEach(f => dev += parseInt(f.dataset.cost));
        document.querySelectorAll('#content-feats .feat-addon.on').forEach(f => content += parseInt(f.dataset.cost));
        document.querySelectorAll('.feat-addon.on').forEach(f => monthly += parseInt(f.dataset.monthly));
      
        const total = base + design + dev + content;
      
        document.getElementById('proj-b-base').textContent = '$' + base.toLocaleString();
        document.getElementById('proj-b-design').textContent = design > 0 ? '+$' + design.toLocaleString() : '$0';
        document.getElementById('proj-b-dev').textContent = dev > 0 ? '+$' + dev.toLocaleString() : '$0';
        document.getElementById('proj-b-content').textContent = content > 0 ? '+$' + content.toLocaleString() : '$0';
        document.getElementById('proj-b-total').textContent = '$' + total.toLocaleString();
        document.getElementById('proj-total').textContent = '$' + total.toLocaleString();
        document.getElementById('proj-monthly').textContent = '$' + monthly;
      
        const tags = [];
        if (pkgEl) tags.push(pkgEl.querySelector('.pkg-name').textContent + ' Package');
        document.querySelectorAll('.feat-addon.on').forEach(f => tags.push(f.querySelector('.fa-name').textContent));
        renderTags('proj-tags', tags);
      }
      
      function renderTags(containerId, tags) {
        const el = document.getElementById(containerId);
        if (!tags.length) { el.innerHTML = ''; return; }
        el.innerHTML = tags.map(t => `
          <span class="q-item-tag">${t}</span>`).join('');
      }
      
      
      // ================================================================
      //  TAB SWITCHER
      // ================================================================
      
      function showTab(tab) {
        const woPane = document.getElementById('pane-wo');
        const projPane = document.getElementById('pane-proj');
        const woTab = document.getElementById('tab-wo');
        const projTab = document.getElementById('tab-proj');
      
        if (tab === 'wo') {
          woPane.style.display = 'block';
          projPane.style.display = 'none';
          woTab.classList.add('active');
          projTab.classList.remove('active');
        } else {
          woPane.style.display = 'none';
          projPane.style.display = 'block';
          projTab.classList.add('active');
          woTab.classList.remove('active');
        }
      }
      
      function scrollToBuilder(tab) {
        showTab(tab);
        document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
      }
      
      
      // ================================================================
      //  HAMBURGER
      // ================================================================
      
      function toggleMenu() {
        const btn = document.getElementById('hamburger');
        const menu = document.getElementById('mobile-menu');
        btn.classList.toggle('open');
        menu.classList.toggle('open');
      }
      
      
      // ================================================================
      //  INIT
      // ================================================================
      
      renderAll();
      