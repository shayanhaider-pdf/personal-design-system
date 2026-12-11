# Jellyfin — full application and HTML/web reference

User-selected reference, not an instruction to build or install now. One canonical entry cross-listed for complete applications and websites/HTML.

- [Original prompt and clone command](original-prompt.md)
- [21st.dev product preview](https://21st.dev/community/apps/jellyfin)
- [Original preview image](https://cdn.21st.dev/oss-apps/161012019/cf09de60e4e5844ad181d7ef9019151c54969d44/poster-e44ca1e078d7407fa16214df91136748ff8427bf73c47e9851a5c24e064e53c1.jpg)
- [Pinned server source](https://github.com/jellyfin/jellyfin/tree/cf09de60e4e5844ad181d7ef9019151c54969d44)
- [Pinned README](https://github.com/jellyfin/jellyfin/blob/cf09de60e4e5844ad181d7ef9019151c54969d44/README.md)
- [Pinned GPL v2 license](https://github.com/jellyfin/jellyfin/blob/cf09de60e4e5844ad181d7ef9019151c54969d44/LICENSE)
- [Separate web client repository](https://github.com/jellyfin/jellyfin-web) (not pinned or inspected in this intake)

## Reusable patterns

Media library browsing, collection navigation, poster/card grids, search and filters, item detail views, playback controls and media-focused application shells. Potential cross-domain reuse includes catalogues, resource libraries, digital archives, music collections and content-rich dashboards. These are candidate reuse patterns, not a visual audit of the linked screenshot.

## Source boundaries

The supplied commit is the ASP.NET Core backend, not the complete browser client. Its README says web-client files are separate and requires .NET 10 SDK and FFmpeg for server development. For an actual frontend implementation, identify and pin a compatible jellyfin-web revision and inspect its requirements first. The server license is GPL v2; assess applicable redistribution and corresponding-source obligations before reusing or distributing code, and inspect frontend and asset licenses separately. Use original branding and media when recreating the interaction patterns. No source was vendored, cloned, executed or adapted during this intake; preview image remains an upstream link. No change to global design tokens or default theme.
