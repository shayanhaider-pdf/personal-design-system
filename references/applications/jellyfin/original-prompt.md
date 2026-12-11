git -c core.hooksPath=/dev/null clone --no-checkout -- 'https://github.com/jellyfin/jellyfin' 'jellyfin' && git -C 'jellyfin' -c core.hooksPath=/dev/null checkout --detach 'cf09de60e4e5844ad181d7ef9019151c54969d44'
 Build a new web app using Jellyfin: Personal media server as the starting point.

Product goal: Browse and stream movies, shows, music, and other personal media.
Product details: Jellyfin is a media server with web and device clients for exploring a personal collection. Its application organizes media into libraries and exposes detailed browsing and playback screens.
Category: media
Original stack: ASP.NET Core
Relevant tags: media server, movies, music, library

References:
- Product preview: https://21st.dev/community/apps/jellyfin
- Preview image: https://cdn.21st.dev/oss-apps/161012019/cf09de60e4e5844ad181d7ef9019151c54969d44/poster-e44ca1e078d7407fa16214df91136748ff8427bf73c47e9851a5c24e064e53c1.jpg
- Open-source repository: https://github.com/jellyfin/jellyfin
- Reviewed commit: cf09de60e4e5844ad181d7ef9019151c54969d44
- License: GPL-2.0

If your environment supports Git, start from the reviewed source by running:
```sh
git -c core.hooksPath=/dev/null clone --no-checkout -- 'https://github.com/jellyfin/jellyfin' 'jellyfin' && git -C 'jellyfin' -c core.hooksPath=/dev/null checkout --detach 'cf09de60e4e5844ad181d7ef9019151c54969d44'
```
Work from jellyfin.

If your environment cannot import an existing repository, recreate the product from the brief and visual references instead. Keep the useful interaction patterns, but use original branding and content.

Before installing dependencies or running scripts, inspect the README, package scripts, environment requirements, and license obligations.
