(() => {
  const storageKey = 'automotive-service-intelligence.synthetic-case.v1';
  const $ = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const nowLocal = () => {
    const date = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
    return date.toISOString().slice(0, 16);
  };
  const freshCase = () => ({
    caseId: `SYN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    title: $('case-title').value,
    vehicleAlias: $('case-vehicle').value,
    concern: $('case-concern').value,
    occurrences: [],
    evidence: [],
    integrityHash: null
  });
  let current = freshCase();
  $('occurrence-time').value = nowLocal();

  const withoutHash = (value) => {
    const copy = JSON.parse(JSON.stringify(value));
    delete copy.integrityHash;
    return copy;
  };
  const canonical = (value) => JSON.stringify(withoutHash(value));
  const digest = async (value) => {
    const text = canonical(value);
    if (window.crypto && window.crypto.subtle) {
      const bytes = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return `SHA-256:${Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
    }
    let hash = 2166136261;
    for (let index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return `FNV-1a-fallback:${(hash >>> 0).toString(16)}`;
  };
  const setStatus = (message, kind = '') => {
    $('case-status').textContent = message;
    $('case-status').dataset.kind = kind;
  };
  const render = () => {
    $('case-title').value = current.title || '';
    $('case-vehicle').value = current.vehicleAlias || '';
    $('case-concern').value = current.concern || '';
    $('occurrence-list').innerHTML = current.occurrences.length
      ? current.occurrences.map((entry) => `<li><strong>${escapeHtml(entry.time.replace('T', ' '))}</strong><span>${escapeHtml(entry.symptom)}</span><small>${escapeHtml(entry.condition)} · ${escapeHtml(entry.confidence)}</small></li>`).join('')
      : '<li class="empty-record">No occurrences recorded yet.</li>';
    $('evidence-list').innerHTML = current.evidence.length
      ? current.evidence.map((entry) => `<li><strong>${escapeHtml(entry.name)}</strong><span>${escapeHtml(entry.note)}</span><small>synthetic record · ${escapeHtml(entry.addedAt)}</small></li>`).join('')
      : '<li class="empty-record">No synthetic evidence records attached.</li>';
    $('integrity-status').textContent = current.integrityHash ? current.integrityHash.slice(0, 28) + '…' : 'Not checked';
  };
  const readFormIntoCase = () => {
    current.title = $('case-title').value.trim();
    current.vehicleAlias = $('case-vehicle').value.trim();
    current.concern = $('case-concern').value.trim();
    current.integrityHash = null;
  };
  const handoffText = () => JSON.stringify({
    case_id: current.caseId,
    vehicle_alias: current.vehicleAlias,
    customer_report: current.concern,
    occurrences: current.occurrences,
    supporting_evidence: current.evidence.map(({ name, note, addedAt }) => ({ name, note, addedAt, synthetic: true })),
    technician_next_step: 'Review driver account, check available diagnostic context, and record reproduced / not reproduced / unresolved outcome.',
    boundary: 'No diagnosis or physical vehicle state is asserted by this synthetic handoff.'
  }, null, 2);
  const verify = async () => {
    if (!current.integrityHash) {
      $('integrity-status').textContent = 'No saved hash';
      return false;
    }
    const expected = await digest(current);
    const valid = expected === current.integrityHash;
    $('integrity-status').textContent = valid ? 'Verified · content unchanged' : 'Mismatch · review case';
    $('integrity-status').dataset.kind = valid ? 'valid' : 'invalid';
    return valid;
  };
  $('case-form').addEventListener('submit', (event) => {
    event.preventDefault();
    readFormIntoCase();
    setStatus(`Case ${current.caseId} created or updated in memory.`, 'success');
    render();
  });
  $('occurrence-form').addEventListener('submit', (event) => {
    event.preventDefault();
    readFormIntoCase();
    current.occurrences.push({ id: `O-${current.occurrences.length + 1}`, time: $('occurrence-time').value, condition: $('occurrence-condition').value.trim(), symptom: $('occurrence-symptom').value.trim(), confidence: $('occurrence-confidence').value });
    current.integrityHash = null;
    setStatus('Occurrence added. Save locally to persist it.', 'success');
    render();
    $('occurrence-time').value = nowLocal();
  });
  $('evidence-form').addEventListener('submit', (event) => {
    event.preventDefault();
    readFormIntoCase();
    current.evidence.push({ id: `E-${current.evidence.length + 1}`, name: $('evidence-name').value.trim(), note: $('evidence-note').value.trim(), addedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) });
    current.integrityHash = null;
    setStatus('Synthetic evidence record attached. Save locally to persist it.', 'success');
    render();
  });
  $('save-case').addEventListener('click', async () => {
    readFormIntoCase();
    current.integrityHash = await digest(current);
    try {
      localStorage.setItem(storageKey, JSON.stringify(current));
      setStatus(`Saved ${current.caseId} to this browser only.`, 'success');
      render();
      await verify();
    } catch (error) {
      setStatus('Local save failed in this browser session.', 'error');
    }
  });
  $('retrieve-case').addEventListener('click', () => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (!saved) {
        setStatus('No local synthetic case found.', 'error');
        return;
      }
      current = JSON.parse(saved);
      render();
      setStatus(`Retrieved ${current.caseId} from local browser storage.`, 'success');
      verify();
    } catch (error) {
      setStatus('Local retrieval failed or the stored record is invalid.', 'error');
    }
  });
  $('handoff-case').addEventListener('click', () => {
    readFormIntoCase();
    $('handoff-output').textContent = handoffText();
    setStatus('Technician handoff generated from the current synthetic case.', 'success');
  });
  $('export-case').addEventListener('click', async () => {
    readFormIntoCase();
    if (!current.integrityHash) current.integrityHash = await digest(current);
    const report = `# Synthetic case evidence report\n\nCase: ${current.caseId}\nVehicle alias: ${current.vehicleAlias}\nTitle: ${current.title}\n\n## Customer-reported concern\n${current.concern}\n\n## Occurrences\n${current.occurrences.map((entry) => `- ${entry.time}: ${entry.symptom} (${entry.condition}; ${entry.confidence})`).join('\n') || '- None recorded'}\n\n## Supporting evidence records\n${current.evidence.map((entry) => `- ${entry.name}: ${entry.note} [synthetic]`).join('\n') || '- None attached'}\n\n## Integrity\n${current.integrityHash}\n\nBoundary: synthetic local demonstration; no diagnosis, vehicle command or enterprise security claim.\n`;
    const blob = new Blob([report], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${current.caseId.toLowerCase()}-evidence-report.md`;
    link.click();
    URL.revokeObjectURL(link.href);
    setStatus('Evidence report exported locally as Markdown.', 'success');
  });
  $('delete-case').addEventListener('click', () => {
    localStorage.removeItem(storageKey);
    current = freshCase();
    $('handoff-output').textContent = 'No handoff generated yet.';
    setStatus('Local synthetic case deleted. Nothing was sent externally.', 'success');
    render();
  });
  $('verify-integrity').addEventListener('click', verify);
  render();
})();
