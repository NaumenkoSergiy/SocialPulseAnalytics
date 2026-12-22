# Meta App Review preparation — private working notes

Do not upload this file to the public site. Do not submit an App Review until the commercial use case, permissions and reviewer access are confirmed.

## Current evidence
- Private Actor SocialPulse Reels Monitor v0.3 runs on Apify. A live run with 10 eligible professional profiles returned 33 recent reels, all with views, established a baseline and produced META_REPORT / SUMMARY. The second real comparison remains to be confirmed.
- No public user login, customer authorization or approved commercial data access has been established. The operator currently uses a manually authorized Meta user token in a private, server-side runtime secret.
- Static website demo is synthetic and cannot prove API permission usage.

## App settings
After the website is actually live, supply its actual HTTPS privacy/ and data-deletion/ URLs in Meta app settings. The terms/ URL is available if requested. Use the published root for the website URL. Review controller identity, applicable obligations, retention of actual Apify datasets, exported copies and access revocation. Do not invent a domain or registration. If Meta demands a verified business/domain or special access, complete that with real information.

## Review recording outline (English)
1. Show a working authorized test flow from initial access through token/permission granting. If no end-user login is implemented, explain that accurately and ask Meta what review path is supported for the server-side workflow. Do not present Graph API Explorer as a public login implementation.
2. Demonstrate a read-only request in Graph API Explorer as supporting evidence, using a test account. Hide tokens, secrets and paging URLs before any capture. Explain that Business Discovery is used to read available public professional account metadata.
3. Show the private Apify Actor input, including eligible profile names, bounded request count, sourceMode=meta, and monitorName. Do not expose secret environment variables or personal credentials. Run with authorization.
4. Show successful output containing actual available view, like and comment counts, timestamps and permalink. Show the coverage report including limits or errors. Explain how each requested permission is used; request only what the workflow actually requires.
5. Repeat with same monitorName after a measured interval and show compared rows, elapsedHours, counter differences and per-hour rates if they are genuinely present. Don't stage or simulate a successful live result. Demonstrate how deletion and revocation work.
6. Provide reviewer instructions and working authorized test access through Meta's supported review process. Never put personal tokens, live credentials or secret values in public docs, code, screenshots or chat.

## Example read-only request (no token)
GET /v27.0/{IG_ACCOUNT_ID}?fields=business_discovery.username(starbucks){username,followers_count,media_count,media.limit(5){id,permalink,media_type,timestamp,caption,like_count,comments_count,view_count}}

The exact set of fields has returned in operator testing. Verify current API requirements, exact permissions, policy eligibility and rate limits before review. A request/response alone is supplementary; Meta asks for screen recordings and a reproducible test of every requested permission and feature.

## Official guidance
- https://developers.facebook.com/docs/resp-plat-initiatives/app-review/introduction/
- https://developers.facebook.com/docs/app-review/submission-guide/screen-recordings
- https://developers.facebook.com/docs/app-review/submission-guide/common-mistakes
