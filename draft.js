(function (root) {
  function clean(value, limit = 160) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    return text.length <= limit ? text : '';
  }
  function generateDraft(person, profile) {
    const name = clean(profile.name, 60) || '[your name]';
    const education = clean(profile.education).replace(/\s*\|\s*/g, ', ');
    const role = clean(String(profile.experience || '').split(';')[0], 120).replace(/\s*\|\s*/g, ', ');
    const skills = clean(profile.skills, 1200);
    const goal = clean(profile.goal, 100);
    const selectedSkills = skills ? skills.replace(/^(?:languages|skills|technical skills):\s*/i, '').split(/[,;|]/).map(s => s.trim()).filter(s => s && !s.includes(':')).slice(0, 3) : [];
    const intro = education ? `I’m ${name}, studying ${education}.` : `I’m ${name}${goal ? `, exploring ${goal}` : ''}.`;
    const evidence = role ? `My experience includes ${role}${selectedSkills.length ? `, and I’ve worked with ${selectedSkills.join(', ')}` : ''}.` : selectedSkills.length ? `My background includes ${selectedSkills.join(', ')}.` : '[Add one relevant project or experience here.]';
    const company = person.bio.replace(/\.$/, '').replace(/^./, c => c.toLowerCase());
    const ask = goal ? `My current goal is ${goal}. Would you be open to sharing whether there might be a suitable opportunity at ${person.company}?` : `Would you be open to a brief conversation about opportunities at ${person.company}?`;
    return {subject: goal ? `${goal} | ${name}` : `Exploring opportunities at ${person.company}`, body: `Hi ${person.name.split(' ')[0]},\n\n${intro} ${evidence}\n\nI came across your work at ${person.company} and saw that you ${company}. [Add a specific reason this work resonates with you.]\n\n${ask}\n\nBest,\n${name}`};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {generateDraft};
  else root.generateDraft = generateDraft;
})(globalThis);
