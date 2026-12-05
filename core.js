var CRITERIA = [
  ['awards', 'Nationally or internationally recognised awards', function (p) { return p.awards > 0; }],
  ['memberships', 'Membership in associations that require outstanding achievement', function (p) { return p.memberships > 0; }],
  ['press', 'Published material about the person in major media', function (p) { return p.pressMentions > 0; }],
  ['judging', 'Judged the work of others', function (p) { return !!p.judging; }],
  ['original', 'Original contributions of major significance', function (p) { return !!p.originalContributions; }],
  ['publications', 'Authored scholarly articles', function (p) { return p.publications > 0; }],
  ['critical', 'Leading or critical role in distinguished organisations', function (p) { return !!p.leadingRole; }],
  ['salary', 'High salary compared with others in the field', function (p) { return !!p.highSalary; }]
];
var EXTRA = [
  ['exhibitions', 'Display of work at exhibitions or showcases', function (p) { return !!p.exhibitions; }],
  ['commercial', 'Commercial success in the performing arts', function (p) { return !!p.commercialSuccess; }]
];
function met(p, list) { return list.filter(function (c) { return c[2](p); }).map(function (c) { return c[0]; }); }
function missing(p, list) { return list.filter(function (c) { return !c[2](p); }).map(function (c) { return c[1]; }); }
var DEGREES = { none: 0, bachelor: 1, master: 2, phd: 3 };
function evaluate(p) {
  var base = met(p, CRITERIA).length, all = base + met(p, EXTRA).length, out = [];
  out.push({ path: 'O-1A', verdict: base >= 5 ? 'Strong' : base >= 3 ? 'Possible' : 'Weak', detail: base + ' of 8 criteria (3 are required)', gaps: base >= 3 ? [] : missing(p, CRITERIA).slice(0, 3 - base + 2) });
  out.push({ path: 'EB-1A', verdict: all >= 6 ? 'Strong' : all >= 3 ? 'Possible' : 'Weak', detail: all + ' of 10 criteria (3 are required, then a final merits review)', gaps: all >= 3 ? [] : missing(p, CRITERIA.concat(EXTRA)).slice(0, 3 - all + 2) });
  var deg = DEGREES[p.degree] || 0, h = [];
  if (deg < 1 && !(p.yearsExperience >= 12)) h.push('Bachelor degree or equivalent (about 12 years of experience)');
  if (!p.usEmployerOffer) h.push('A US employer offer for a specialty occupation');
  out.push({ path: 'H-1B', verdict: !h.length ? 'Strong' : h.length === 1 && deg >= 1 ? 'Possible' : (h.length === 1 ? 'Possible' : 'Weak'), detail: deg >= 1 ? 'Degree requirement met' : p.yearsExperience >= 12 ? 'Degree equivalent through experience' : 'No degree on file', gaps: h });
  var l = [], months = p.managerialAbroadMonths || 0;
  if (months < 12) l.push('At least 12 continuous months in a managerial, executive or specialised role abroad (' + months + ' on file)');
  if (!p.usEmployerOffer) l.push('A qualifying US affiliate or office');
  out.push({ path: 'L-1', verdict: !l.length ? 'Strong' : months >= 12 ? 'Possible' : 'Weak', detail: months + ' months abroad with the group', gaps: l });
  var rank = { Strong: 0, Possible: 1, Weak: 2 };
  return out.sort(function (a, b) { return rank[a.verdict] - rank[b.verdict]; });
}
function run(inputs) {
  var p; try { p = JSON.parse(inputs[0]); } catch (e) { return { error: 'The profile must be valid JSON: ' + e.message }; }
  if (!p || typeof p !== 'object' || Array.isArray(p)) return { error: 'Expected a JSON object describing the candidate.' };
  var r = evaluate(p);
  return {
    stats: [['best pathway', r[0].path + ' (' + r[0].verdict + ')'], ['strong', r.filter(function (x) { return x.verdict === 'Strong'; }).length], ['possible', r.filter(function (x) { return x.verdict === 'Possible'; }).length], ['weak', r.filter(function (x) { return x.verdict === 'Weak'; }).length]],
    table: { head: ['Pathway', 'Verdict', 'Evidence'], rows: r.map(function (x) { return [x.path, x.verdict, x.detail]; }) },
    items: r.map(function (x) { return { sev: x.verdict === 'Strong' ? 'ok' : x.verdict === 'Possible' ? 'low' : 'medium', title: x.path + ': ' + x.verdict, text: x.gaps.length ? 'Missing: ' + x.gaps.join('; ') + '.' : 'No gaps against the headline requirements.' }; })
  };
}
var SAMPLE_INPUTS = [JSON.stringify({ degree: 'master', yearsExperience: 6, usEmployerOffer: true, awards: 1, publications: 2, pressMentions: 3, judging: true, memberships: 0, originalContributions: true, leadingRole: false, highSalary: false, managerialAbroadMonths: 0, exhibitions: false, commercialSuccess: false }, null, 1)];
