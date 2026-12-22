document.querySelectorAll('.faq-explorer').forEach(root => {
  const input = root.querySelector('input[type="search"]');
  const filters = [...root.querySelectorAll('[data-filter]')];
  const heading = root.querySelector('.faq-summary h2');
  const count = root.querySelector('[role="status"]');
  const empty = root.querySelector('.faq-empty');
  const words = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const fillers = new Set(words('a an are can do does for how i in is it my of on the to what when where you'));
  const aliases = {
    pricing: 'price pricing fees payment charge how much',
    access: 'signup login join registration access apply approval',
    'post-quantum': 'security encryption quantum computing cryptography TLS 1.3 X25519 ML-KEM-768 X25519MLKEM768 PQC',
    signing: 'esign esignature signatures sign signature',
    'find-files': 'smart search find discover filename full text',
    migration: 'OneDrive One Drive import migrate migration schedule overwrite changed files',
    ransomware: 'ransomware protection restore recover recovery incident',
    portal: 'branding portal color colour logo',
    snapshot: 'link live snapshot frozen freeze point in time version',
    history: 'audit file access log activity views',
    folders: 'File Explorer hierarchy personal team external organisation organization',
    editing: 'collaboration word excel docs editing',
    automations: 'automate automation auto tagging',
    files: 'storage location hosting',
    clients: 'guest access sharing',
    offline: 'offline',
    'ai-access': 'AI MCP',
    encryption: 'privacy encryption keys',
    regions: 'privacy countries residency'
  };
  const rows = [...root.querySelectorAll('details')].map(row => {
    const topic = filters.find(button => button.dataset.filter === row.dataset.topic);
    return { row, topic, tokens: words(row.textContent + ' ' + (aliases[row.id] || '')) };
  });
  let selected = filters[0];

  function update() {
    const terms = words(input.value.replace(/\bhow much\b/i, 'cost')).filter(term => !fillers.has(term));
    let matches = 0;
    for (const { row, topic, tokens } of rows) {
      const inTopic = selected === filters[0] || selected === topic;
      const found = terms.every(term => tokens.some(word => word.startsWith(term)));
      row.hidden = !inTopic || !found;
      if (!row.hidden) matches++;
    }
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
    heading.textContent = selected.textContent;
    count.textContent = matches === 1 ? '1 answer' : matches + ' answers';
    empty.hidden = matches !== 0;
  }

  filters.forEach(button => button.addEventListener('click', () => {
    selected = button;
    update();
  }));
  input.addEventListener('input', update);
  empty.querySelector('button').addEventListener('click', () => {
    selected = filters[0];
    input.value = '';
    update();
    input.focus();
  });
  function openLinkedAnswer() {
    const fragment = location.hash.slice(1);
    const target = fragment === 'invitation' ? 'access' : fragment === 'aws' ? 'cloud-account' : fragment;
    const match = rows.find(({ row }) => row.id === target);
    if (!match) return;
    selected = filters[0];
    input.value = '';
    update();
    match.row.open = true;
    match.row.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  root.querySelector('.faq-search').hidden = false;
  root.querySelector('.faq-filters').hidden = false;
  update();
  openLinkedAnswer();
  window.addEventListener('hashchange', openLinkedAnswer);
});
