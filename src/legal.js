// Privacy, terms, parents page, parent consent, legal footer (owned by the legal agent).
// makeLegal(ctx) -> { view(h), parentConsentHTML, bindParentConsent, legalFooterHTML }
// Routes: /privacy, /terms, /parents (internal names #privacy, #terms, #parents).
// Copy rules: short sentences, plain words, no em dashes. Facts here must match src/auth.js and supabase/*.sql.

export const EFFECTIVE = "December 8, 2026";
export const POLICY_VERSION = "2026-12-08";
export const CONTACT = "help@vinays.dev";
const MAIL = `<a href="mailto:${CONTACT}">${CONTACT}</a>`;
const FEEDBACK = `mailto:${CONTACT}?subject=Opening%20Lab%20feedback`;

/** Same rule as the SQL check in supabase/consent.sql. */
export function isValidEmail(s) {
  s = String(s || "").trim();
  return s.length <= 254 && /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(s);
}

// ---------- footer ----------
export function legalFooterHTML() {
  return `<nav class="legalfoot" aria-label="Legal"><a href="#privacy">Privacy</a><span aria-hidden="true">·</span><a href="#terms">Terms</a><span aria-hidden="true">·</span><a href="#parents">For parents</a><span aria-hidden="true">·</span><a href="${FEEDBACK}">Feedback</a></nav>`;
}

// ---------- parent consent (shown by auth onboarding when the age range is u8 or 8-12) ----------
// Links open in a new tab so the onboarding answers aren't lost.
export function parentConsentHTML() {
  const nt = 'target="_blank" rel="noopener"';
  return `<div class="pconsent" role="group" aria-labelledby="pc-h">
  <span class="pc-tag">For a grown-up</span>
  <h2 id="pc-h">Parent or guardian check</h2>
  <p>This learner is under 13. Before we save their profile and progress to their account, a parent or guardian needs to say it's OK.</p>
  <ul class="pc-facts"><li>We keep an age range and chess progress. Never a birthday.</li><li>No ads. No chat. No contact with other users.</li><li>You can delete everything anytime.</li></ul>
  <label class="pc-check"><input type="checkbox" id="pc-guardian"><span>I'm this child's parent or legal guardian.</span></label>
  <label class="pc-check"><input type="checkbox" id="pc-agree"><span>I agree to the <a href="/privacy" ${nt}>Privacy policy</a> and <a href="/terms" ${nt}>Terms</a> for my child.</span></label>
  <div class="pc-opt">
    <label class="pc-check"><input type="checkbox" id="pc-optin"><span>Optional: email me about my child's progress. <span class="muted">We don't send emails yet. We'll only use this if we add progress emails.</span></span></label>
    <div class="pc-mailrow" hidden><label for="pc-mail" class="pc-lab">Parent email</label><input type="email" id="pc-mail" class="pc-mail" inputmode="email" autocomplete="email" maxlength="254" placeholder="you@example.com" aria-describedby="pc-err"><p class="pc-err" id="pc-err" role="alert" hidden>Please check the email address.</p></div>
  </div>
  <div class="row pc-btns"><button type="button" class="btn pri big" id="pc-ok" disabled>I agree, continue</button><button type="button" class="btn ghost" id="pc-no">Not now</button></div>
  <p class="muted small">Not now keeps progress on this device only, with no account. Not a grown-up? Please hand the device to one. <a href="/parents" ${nt}>More for parents</a></p>
</div>`;
}

/**
 * Wire up parentConsentHTML() inside `root`. Calls onDone once with
 *   { guardian: true, agreed: true, at: ISO time, version: "2026-12-08", emailOptIn: bool, email: string|null }
 * or onDone(null) if the grown-up taps "Not now". The email is returned only when the opt-in box is ticked and valid.
 */
export function bindParentConsent(root, onDone) {
  const q = (s) => root.querySelector(s);
  const g = q("#pc-guardian"), a = q("#pc-agree"), o = q("#pc-optin"), row = q(".pc-mailrow"), m = q("#pc-mail"), err = q("#pc-err"), ok = q("#pc-ok"), no = q("#pc-no");
  let done = false;
  const emailOk = () => !o.checked || isValidEmail(m.value);
  const update = (showErr) => {
    row.hidden = !o.checked;
    const bad = o.checked && m.value.trim() !== "" && !isValidEmail(m.value);
    err.hidden = !(bad || (showErr && !emailOk()));
    m.setAttribute("aria-invalid", err.hidden ? "false" : "true");
    ok.disabled = !(g.checked && a.checked && emailOk());
  };
  [g, a].forEach((x) => x.addEventListener("change", () => update(false)));
  o.addEventListener("change", () => { update(false); if (o.checked) m.focus(); });
  m.addEventListener("input", () => { err.hidden = true; ok.disabled = !(g.checked && a.checked && emailOk()); });
  m.addEventListener("blur", () => update(true));
  m.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); if (!ok.disabled) ok.click(); else update(true); } });
  ok.addEventListener("click", () => {
    update(true);
    if (done || ok.disabled) return;
    done = true;
    const optIn = o.checked && isValidEmail(m.value);
    onDone({ guardian: true, agreed: true, at: new Date().toISOString(), version: POLICY_VERSION, emailOptIn: optIn, email: optIn ? m.value.trim().toLowerCase() : null });
  });
  no.addEventListener("click", () => { if (done) return; done = true; onDone(null); });
  update(false);
}

// ---------- pages ----------
const sec = (id, title, body) => `<section id="${id}"><h2>${title}</h2>${body}</section>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

function privacyHTML() {
  return `<h1>Privacy policy</h1>
<p class="lg-meta">Effective ${EFFECTIVE}</p>
<p class="lg-lead">Opening Lab is a chess learning site run by Vinay Govindaraju, an individual in Austin, Texas. "We" means him. This page explains what we collect, why, and how to delete it.</p>
<div class="lg-short"><h2>The short version</h2>${ul([
    "You can use everything without an account. Your progress then stays in your browser.",
    "If you sign in, we store your chess progress and four profile answers.",
    "We never ask for a birthday. We don't sell data. No ads, no trackers, no cookies.",
    "Delete your account and data anytime from the Account page.",
  ])}</div>
${sec("no-account", "If you don't sign in", `<p>Your progress is saved in your browser's local storage, on your device. It is not sent to us. Clearing your browser's site data erases it. We don't use cookies.</p>`)}
${sec("signed-in", "If you sign in with Google", `<p>Sign-in is optional. It lets your progress follow you between devices. Here is what we store and why.</p>
<dl class="lg-dl">
<dt>Your Google sign-in details</dt><dd>Email, name and profile photo link from Google. Supabase's sign-in system keeps these so you can sign in and see who is signed in. We don't copy them into our own tables.</dd>
<dt>Your learning profile</dt><dd>An age range (under 8, 8 to 12, 13 to 17, or 18+), how much chess you've played, your goals, and minutes per day. We use it to pick lessons and words that fit you.</dd>
<dt>Your progress</dt><dd>Lessons finished, openings practiced, puzzle results, streaks and settings. So you can pick up where you left off on any device.</dd>
<dt>For children under 13</dt><dd>The date a parent or guardian gave permission. A parent's email, only if the parent chooses to add one.</dd>
</dl>
<p><b>Stays on your device only:</b> the name you type on a certificate, your chess.com username, and your game analysis. These are never sent to us.</p>`)}
${sec("storage", "Where it's stored", ul([
    "Our database is hosted by Supabase in the United States.",
    "Data is encrypted in transit (HTTPS) and at rest.",
    "Each account can only read and change its own data.",
    "The site itself is served by GitHub Pages.",
  ]))}
${sec("never", "What we never collect or do", ul([
    "We never ask for a birthday.",
    "We don't collect your location, contacts, photos, camera or microphone.",
    "There is no chat, so there are no messages to collect.",
    "We don't sell or rent data, or share it with advertisers.",
    "No ads, no analytics, no tracking pixels, no cookies.",
  ]))}
${sec("others", "Other services your browser talks to", ul([
    "<b>Google sign-in</b>, when you tap Sign in with Google. Google's privacy policy covers your Google account.",
    "<b>Google Fonts</b>, to load the site's fonts. Google receives your IP address for this, as with any web request.",
    "<b>GitHub Pages</b> serves the site. GitHub may keep basic server logs, like IP addresses, for security.",
    "<b>Supabase</b> may keep short technical logs, like IP address and sign-in times, to keep the service secure.",
    "<b>chess.com</b>, only if you use My Games. Your browser asks chess.com's public API for that username's public games directly. The request does not go through us, and we don't store it. chess.com's privacy policy applies.",
  ]))}
${sec("kids", "Kids' privacy", `<p>We follow the U.S. Children's Online Privacy Protection Act (COPPA).</p>${ul([
    "Kids can use the whole site without an account. Then nothing is sent to us.",
    "A child under 13 needs a parent's or guardian's permission to have an account. Before we save a child's profile, we ask a grown-up to confirm.",
    "Google accounts for children under 13 are managed by a parent through Google Family Link. So a parent also decides whether the child can sign in with Google.",
    "We collect only what the site needs: an age range, not a birthday, plus chess progress.",
    "Kids see no ads. There is no chat and no way to contact other users.",
    "We don't share a child's data with anyone, except the service providers that run the site.",
    `Parents can review, change or delete their child's data anytime. Open Account on the child's device, or email ${MAIL}. We may ask a question to confirm you're the parent.`,
  ])}<p><a href="#parents">More for parents →</a></p>`)}
${sec("emails", "Emails, if we add them", `<p>We don't send emails today. If we add reminder or progress emails, they will be opt-in. For children under 13, we would email only a parent who opted in. Every email will have an unsubscribe link.</p>`)}
${sec("payments", "Payments, if we add them", `<p>Opening Lab is free to start. If we add a paid plan, Stripe will handle payment. We would never see or store your full card number. We would keep a record of your plan and whether it's active.</p>`)}
${sec("retention", "How long we keep data", `<p>We keep your synced data while your account exists. When you delete your account, your profile and progress are deleted from our database right away. Backup copies expire on Supabase's normal backup schedule.</p>`)}
${sec("delete", "Delete your data", ul([
    "<b>Signed in:</b> open <a href=\"#account\">Account</a> and tap <b>Delete my data</b>. This deletes your account, profile and synced progress. You can also clear this device at the same time.",
    "<b>Not signed in:</b> clear this site's data in your browser settings.",
    `<b>Or email us</b> at ${MAIL} and we'll do it for you.`,
  ]))}
${sec("choices", "Your choices", ul([
    "<b>See and fix:</b> the Account page shows your profile. Tap Edit answers to change it.",
    `<b>Get a copy:</b> email ${MAIL}.`,
    "<b>Delete:</b> see above.",
  ]))}
${sec("changes", "Changes", `<p>If we change this policy, we'll update the date at the top. If a change affects how we use children's data, we'll ask parents again first.</p>`)}
${sec("contact", "Contact", `<p>${MAIL}<br>Opening Lab, Vinay Govindaraju, Austin, Texas, USA</p>`)}`;
}

function termsHTML() {
  return `<h1>Terms of use</h1>
<p class="lg-meta">Effective ${EFFECTIVE}</p>
<p class="lg-lead">These are the rules for using Opening Lab at chess.vinays.dev. Opening Lab is run by Vinay Govindaraju in Austin, Texas ("we"). By using the site, you agree to these terms and our <a href="#privacy">Privacy policy</a>.</p>
${sec("use", "Using Opening Lab", ul([
    "Opening Lab is free to start. You don't need an account.",
    "Accounts are optional. Keep your Google account secure. You're responsible for what happens on your account.",
    "Under 13: a parent or guardian must agree to these terms for you.",
    "13 to 17: please use Opening Lab with a parent's or guardian's knowledge.",
  ]))}
${sec("paid", "Paid plan, if we add one", `<p>We may add a paid plan, planned at $3 a month or $30 a year. The price shown at checkout is the one that applies.</p>${ul([
    "Stripe handles payment.",
    "Plans renew automatically until you cancel. You can cancel anytime.",
    "After you cancel, you keep paid features until the end of the period you paid for.",
    "We'll tell you before a price change applies to your plan.",
    `Billing problem? Email ${MAIL}.`,
  ])}`)}
${sec("fair", "Play fair", `<p>Please don't:</p>${ul([
    "Use Opening Lab's engine or analysis to cheat in games against other people, online or over the board.",
    "Try to break, overload or get around the site's security, or reach other people's data.",
    "Scrape or copy large parts of the site, or use bots to send lots of requests.",
    "Use the site to break the law.",
  ])}<p>We may suspend accounts that do these things.</p>`)}
${sec("content", "Content and credits", `<p>The lessons, text, characters and design belong to Opening Lab. You may use them for personal learning and for teaching, like showing a lesson to a student. Chess moves and openings belong to everyone. Some parts come from others under their own licenses, such as the Stockfish engine (GPLv3) and the cburnett chess pieces (CC BY-SA 3.0). Your progress is yours.</p>`)}
${sec("warranty", "No warranty", `<p>We work hard to make Opening Lab accurate and reliable. But it is provided "as is", without warranties of any kind. Chess advice and engine analysis can be wrong. The site may change, have bugs, or be down at times. Progress saved only in your browser is lost if the browser's data is cleared.</p>`)}
${sec("liability", "Limits on liability", `<p>As far as the law allows, we are not liable for indirect or consequential losses, or for lost data. Our total liability for any claim is limited to what you paid us in the 12 months before the claim, or $10 if you paid nothing. Some places don't allow these limits, so they may not apply to you.</p>`)}
${sec("ending", "Deleting your account", `<p>You can delete your account anytime from the <a href="#account">Account</a> page. This deletes your synced data. We may close accounts that break these terms. If we ever shut Opening Lab down, we'll post notice on the site first and refund any unused paid time.</p>`)}
${sec("law", "Governing law", `<p>These terms are governed by the laws of the State of Texas, USA, without regard to conflict of law rules. Disputes will be handled in the state or federal courts in Travis County, Texas, unless the law where you live requires otherwise.</p>`)}
${sec("changes", "Changes", `<p>We may update these terms. We'll change the date at the top, and point out big changes in the app. If you keep using the site after a change, you accept the new terms.</p>`)}
${sec("contact", "Contact", `<p>${MAIL}</p>`)}`;
}

function parentsHTML() {
  const card = (icon, t, d) => `<div class="lg-card"><span class="lg-ic" aria-hidden="true">${icon}</span><b>${t}</b><p>${d}</p></div>`;
  return `<h1>For parents and guardians</h1>
<p class="lg-lead">Opening Lab teaches chess with short lessons, puzzles and friendly characters. Here is what your child sees, what we store, and how you stay in control.</p>
<section id="sees"><h2>What your child sees</h2><div class="lg-cards">
${card("💬", "No chat", "Kids can't message anyone, and no one can message them.")}
${card("🚫", "No ads", "No ads and no tracking of any kind.")}
${card("🙈", "No strangers", "No public profiles, friend lists, or leaderboards with other users.")}
${card("♞", "Just chess", "Lessons, puzzles and practice games against the computer, with cartoon buddies cheering along.")}
</div></section>
${sec("no-account", "No account needed", `<p>Your child can use the whole site without signing in. Progress is saved in this browser only. Nothing is sent to us.</p>`)}
${sec("account", "If your child has an account", ul([
    "Sign-in uses Google. Google accounts for children under 13 are managed by you through Google Family Link. So you decide whether your child can sign in with Google.",
    "When the age range is under 8 or 8 to 12, we ask a grown-up to give permission before we save the profile.",
    "We store an age range (never a birthday), chess experience, goals, minutes per day, and chess progress.",
    "Google's sign-in keeps your child's Google email and name so sign-in works. We don't copy them into our tables.",
    "A name typed on a certificate and any chess.com username stay on the device. They are never sent to us.",
  ]))}
${sec("age", "How the age range is used", `<p>It sets the words and the starting point, nothing else. We never show it to anyone.</p>${ul([
    "<b>Under 8:</b> starts in the Kids tab, with lessons read aloud.",
    "<b>8 to 12:</b> starts in the Kids tab.",
    "<b>13 and up:</b> starts on the regular learning path.",
  ])}`)}
${sec("consent", "Give or withdraw permission", `<p><b>To give permission:</b> after your child signs in, the welcome screen asks for an age range. If you pick under 8 or 8 to 12, a screen for grown-ups appears. Confirm you're the parent or guardian and agree to the <a href="#privacy">Privacy policy</a> and <a href="#terms">Terms</a>. You can also add your email for future progress emails. That part is optional.</p>
<p><b>To withdraw permission:</b> delete the account (see below). That removes everything we stored. To only remove your email, write to ${MAIL}.</p>`)}
${sec("delete", "Review or delete your child's data", ul([
    "<b>Review:</b> on your child's device, open <a href=\"#account\">Account</a>. You'll see the age range, experience, goals and time per day. Tap Edit answers to change them.",
    "<b>Delete:</b> on the Account page, tap <b>Delete my data</b>. This deletes the account, profile and synced progress right away. Choose <b>Delete and clear this device too</b> to also wipe progress saved in the browser.",
    `<b>Or email us</b> at ${MAIL}. Tell us your child's sign-in email, and we'll do it for you. We may ask a question to confirm you're the parent.`,
  ]))}
${sec("contact", "Questions", `<p>Write to ${MAIL}. We read every email.</p>`)}`;
}

const PAGES = { privacy: ["Privacy", privacyHTML], terms: ["Terms", termsHTML], parents: ["For parents", parentsHTML] };

export function makeLegal(ctx) {
  function view(h) {
    const key = PAGES[h && h[0]] ? h[0] : "privacy";
    const tabs = Object.entries(PAGES).map(([k, [label]]) => `<a href="#${k}" class="${k === key ? "on" : ""}" ${k === key ? 'aria-current="page"' : ""}>${label}</a>`).join("");
    ctx.app.innerHTML = ctx.header("menu") + `<main class="legal"><nav class="lg-tabs" aria-label="Policies">${tabs}</nav><article class="lg-doc">${PAGES[key][1]()}</article>${legalFooterHTML()}</main>`;
    ctx.bindHeader();
    if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
  }
  return { view, parentConsentHTML, bindParentConsent, legalFooterHTML, isValidEmail };
}
