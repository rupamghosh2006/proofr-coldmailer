(function (root) {
  function pdfLines(items) {
    const lines = [];
    for (const item of items) {
      if (typeof item.str !== 'string' || !item.str.trim()) continue;
      const y = item.transform?.[5];
      const prev = lines[lines.length - 1];
      if (prev && Number.isFinite(y) && Math.abs(prev.y - y) < 2) prev.text += ' ' + item.str;
      else lines.push({ y, text: item.str });
    }
    return lines.map(line => line.text.replace(/\s+/g, ' ').trim());
  }
  const headings = [
    [/^(?:work |professional |employment )?experience(?:\s*:)?$/i, 'experience'],
    [/^(?:technical )?skills(?:\s*:)?$/i, 'skills'],
    [/^(?:education)(?:\s+and\s+leadership)?(?:\s*:)?$/i, 'education'],
    [/^(?:interests|areas of interest)(?:\s*:)?$/i, 'interests'],
    [/^(?:career objective|objective|career goal)(?:\s*:)?$/i, 'goal'],
    [/^(?:selected |personal )?projects(?:\s*:)?$/i, 'other'],
    [/^(?:leadership|achievements|awards|certifications|summary|profile)(?:\s*:)?$/i, 'other']
  ];
  function parseResume(lines) {
    lines = lines.map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const sections = {header:[], experience:[], skills:[], education:[], interests:[], goal:[], other:[]};
    let section = 'header';
    for (const line of lines) {
      const heading = headings.find(([pattern]) => pattern.test(line));
      if (heading) { section = heading[1]; continue; }
      sections[section].push(line);
    }
    const result = {};
    const name = sections.header.find(s => /^[\p{L}][\p{L}.'’-]*(?:\s+[\p{L}][\p{L}.'’-]*){1,3}$/u.test(s) && s.length <= 60);
    if (name) result.name = name;
    const education = sections.education.find(s => /\b(?:b\.?tech|bachelor|university|college|degree|b\.?e\.?|master|school)\b/i.test(s));
    if (education) result.education = education;
    const roles = sections.experience.filter(s => !/^[-•*]/.test(s) && !/^(?:https?:|www\.)/i.test(s));
    if (roles.length) result.experience = roles.slice(0, 3).join('; ').slice(0, 400);
    if (sections.skills.length) result.skills = sections.skills.join('; ').slice(0, 1200);
    if (sections.interests.length) result.interests = sections.interests.join('; ').slice(0, 500);
    if (sections.goal.length) result.goal = sections.goal.join(' ').slice(0, 500);
    return result;
  }
  const api = {pdfLines, parseResume};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.resumeParser = api;
})(globalThis);
