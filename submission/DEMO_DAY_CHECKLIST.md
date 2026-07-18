# Demo-Day Checklist

## The day before

- Deploy the exact committed `main` branch to an HTTPS URL.
- Open every route on the deployed environment.
- Confirm the header shows **Demo Mode** when no key is configured.
- Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:e2e`, `npm run build` and `npm audit --omit=dev`.
- Add the final demo and repository URLs to `SUBMISSION_COPY.md`.
- Test on the presentation laptop and venue network.
- Export a PDF copy of the pitch deck as backup.
- Keep the local production server and recorded screenshots available as offline fallback.

## Ten minutes before presenting

- Run `npm start` and open `http://localhost:3000`.
- Clear `skilltrace-ai-demo-v1` from browser localStorage.
- Set browser zoom to 100% and use a 1440×900 or larger viewport.
- Close personal tabs, notifications and password-manager overlays.
- Preload the landing page; do not preload later workflow states.
- Keep the pitch deck, demo tab and backup screenshots in presentation order.

## Non-negotiable demo moments

1. Show the source → knowledge unit → question → review trace.
2. Run material analysis rather than only describing it.
3. Select a knowledge unit and show page, quote and curriculum outcome.
4. Generate the fixed 5/3/2 set.
5. Run quality checks and pause on rejected Q-21.
6. Edit or approve a teacher-review item and publish the set.
7. Submit student practice and show “Why this answer is correct” plus the source quote.

## If the network fails

- Use the local Demo Mode production server.
- If the local browser fails, present the four screenshots in `submission/screenshots/`.
- Never switch to Live AI during a timed demo unless it was tested immediately beforehand.

## Final closing line

“AI can generate a question. SkillTrace can show why that question deserves to be taught.”
