// Newsletter links arrive wrapped in click trackers, and dedup compares real
// page URLs, so these cases pin which links count as trackers and how the
// destination is read out of them without a network call.

import assert from "node:assert/strict";
import { test } from "node:test";

import { newsletterNumber } from "./find-newsletter-number.js";
import { embeddedTarget, isActionLink, isTrackingLink, unwrapTrackingLink } from "./url-utils.js";

const TLDR = "https://tracking.tldrnewsletter.com/CL0/https:%2F%2Fa.invalid%2Fpost%3Futm_source=tldr%26id=7/1/0100-aa/sig=1";
const SES = "https://abc123.r.eu-west-1.awstrack.me/L0/https:%2F%2Fb.invalid%2Fstory/1/0102-bb/sig=2";

test("isTrackingLink matches click trackers only", () => {
  for (const url of [
    TLDR,
    SES,
    "https://golangweekly.com/link/1/web",
    "https://links.tldrnewsletter.com/abc123",
    "https://buttondown-0008.com/c/abc",
    "https://link.mail.beehiiv.com/ss/c/abc",
    "https://substack.com/redirect/abc?j=x",
  ]) assert.equal(isTrackingLink(url), true, url);
  for (const url of [
    "https://golangweekly.com/issues/500",
    "https://substack.com/home",
    "https://a.invalid/link/1",
    "not a url",
  ]) assert.equal(isTrackingLink(url), false, url);
});

test("embeddedTarget reads the destination from the path", () => {
  assert.equal(embeddedTarget(TLDR), "https://a.invalid/post?utm_source=tldr&id=7");
  assert.equal(embeddedTarget(SES), "https://b.invalid/story");
  assert.equal(embeddedTarget("https://golangweekly.com/link/1/web"), "");
});

test("embeddedTarget reads a url= parameter", () => {
  const url = "https://www.libhunt.com/ahoy/messages/abc/click?signature=1&url=https%3A%2F%2Fc.invalid%2Fp%3Fx%3D1";
  assert.equal(embeddedTarget(url), "https://c.invalid/p?x=1");
});

test("isActionLink matches subscription links, not articles", () => {
  for (const url of [
    "https://m.invalid/email/unsubscribe/abc",
    "https://golangweekly.com/leave/1/abc",
    "https://golangweekly.com/edit_subscription/1",
    "https://tracking.tldrnewsletter.com/CL0/https:%2F%2Fm.invalid%2Funsubscribe/1/a/b",
  ]) assert.equal(isActionLink(url), true, url);
  for (const url of ["https://a.invalid/leaves-and-trees", "https://a.invalid/pubsub-subscribers"]) {
    assert.equal(isActionLink(url), false, url);
  }
});

test("unwrapTrackingLink resolves embedded targets offline and leaves other URLs alone", async () => {
  assert.equal(await unwrapTrackingLink(SES), "https://b.invalid/story");
  assert.equal(await unwrapTrackingLink("https://a.invalid/x"), "https://a.invalid/x");
});

test("newsletterNumber reads the title only", () => {
  assert.equal(newsletterNumber('---\ntitle: "Newsletter #12"\n---\n\nbody\n'), 12);
  assert.equal(newsletterNumber('---\ntitle: "Essay"\n---\n\nSee Newsletter #900.\n'), 0);
});
