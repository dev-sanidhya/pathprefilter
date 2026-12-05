# pathprefilter

PathPrefilter - screen a profile against visa pathways

Enter a candidate's profile. PathPrefilter counts evidence against the O-1A, EB-1A, H-1B and L-1 requirements, ranks the pathways, and lists what is missing for each, so a case manager starts from the right option.

The first call with a prospective client is usually about which pathway even makes sense. PathPrefilter takes a short JSON profile (education, experience, employer offer, awards, publications, press, judging, memberships, original contributions, leadership, salary, time abroad) and checks it against the headline requirements of four common work-based pathways. It ranks them as strong, possible or weak and tells you exactly which evidence is missing, so the real legal review starts in the right place. Runs in your browser, so nothing leaves the page.

## Run it

Open `index.html` in a browser. No build step, no server, no dependencies.

## Test it

```
node test.js
```
