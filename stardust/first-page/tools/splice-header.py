# splice-header.py — rebuild the prototype header block from header-parts.json (generated nav data)
import json, re, sys
parts = json.load(open('stardust/first-page/header-parts.json'))
sel = re.sub(r'\n?<p></p>', '', parts['SELECTOR'])
names = ['Who we are', 'What we do', 'Our Thinking', 'Careers']
items = ''.join(f'''          <li class="site-header__nav-item"><a class="site-header__nav-link" href="#" aria-expanded="false">{n} <i class="icon-chevron-down"></i></a>
            <div class="mega"><div class="mega__inner">
{parts[f"MEGA{i}"]}
            </div></div>
          </li>
''' for i, n in enumerate(names))
profile = parts['PROFILE'].replace('<ul role="menu">', '<ul class="profile-menu" role="menu">', 1)
header = f'''<div class="site-header-fixed">
<a class="skip-link" href="#main" aria-label="Skip to main content">{parts["SKIP"]}</a>
<header class="site-header" id="header" role="banner">
  <div class="site-header__bar">
    <div class="site-header__left">
      <a class="site-header__logo" href="/us/en.html"><img src="assets/img/deloitte.svg" alt="" title="Deloitte" width="86" height="16"></a>
      <nav class="site-header__nav" aria-label="header navigation">
        <ul class="site-header__menu-desktop">
{items}        </ul>
        <ul class="site-header__drawer">
{parts["DRAWER"]}
        </ul>
        <ul class="site-header__drawer-actions">
          <li><button type="button" aria-label="Language selector"><i class="icon-global"></i> <span>US - EN</span></button></li>
          <li><a href="/us/en/contact/contact-us.html?icid=top_contact-us" aria-label="Let's Connect"><i class="icon-contact-form"></i> <span>Let's Connect</span></a></li>
        </ul>
      </nav>
    </div>
    <ul class="site-header__actions">
      <li class="site-header__action site-header__search"><button type="button" aria-label="Search"><span class="site-header__search-inner"><i class="icon-search"></i><span class="site-header__search-label" title="Search">Search</span></span></button></li>
      <li class="site-header__action site-header__locale"><button type="button" aria-label="site selector" aria-expanded="false"><i class="icon-global"></i><span>US - EN</span><i class="icon-chevron-down"></i></button>
        <div class="site-selector" role="dialog">
{sel}
        </div>
      </li>
      <li class="site-header__action site-header__connect"><a class="site-header__icon-link" href="/us/en/contact/contact-us.html?icid=top_contact-us" aria-label="Let's Connect"><i class="icon-contact-form"></i></a></li>
      <li class="site-header__action site-header__login"><a class="site-header__icon-link" href="https://my.deloitte.com?site=us-en" aria-label="Join My Deloitte" title="Join My Deloitte"><i class="icon-profile-outline"></i></a>
        {profile}
      </li>
      <li class="site-header__action site-header__menu"><button class="site-header__menu-btn" type="button" aria-label="menu"><i class="icon-navicon"></i></button></li>
    </ul>
  </div>
</header>
</div>'''
p = 'stardust/prototypes/us-en-proposed.html'; s = open(p).read()
a = s.index('<div class="site-header-fixed">'); b = s.index('</header>\n</div>') + len('</header>\n</div>')
s = s[:a] + header + s[b:]
open(p, 'w').write(s)
print('links', s.count('<a '))
