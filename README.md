# home.94me.fyi

The directory of every 94me.fyi site. Plain HTML, CSS and JS on GitHub Pages.

## Add a site

Add one line to **`sites.js`**:

```js
{ owner: "Kid", title: "Kid A", url: "https://kida.94me.fyi/", note: "Games and videos", emoji: "🦊", tags: ["Kids"] },
```

- `status: "soon"` shows it as **Coming soon**. Remove it once the site is live.
- `preview: true` shows a live thumbnail of the real site.
- Videos, GitHub repos, Scratch games and chat links work here too (same engine as [samduan](https://github.com/samduan-94me/samduan)).

## New subdomain checklist (e.g. `kida.94me.fyi`)

1. Create the kid's repo from the [kid-home](https://github.com/samduan-94me/kid-home) template.
2. Add a `CNAME` file to that repo containing `kida.94me.fyi`.
3. Turn on Pages for it: **Settings → Pages → main → / (root)**.
4. At the registrar, add DNS: `CNAME` record, name `kida`, value `samduan-94me.github.io`.
5. Tick **Enforce HTTPS** once the certificate is ready.
6. Add the site to `sites.js` here.

## Files

- `sites.js`: content (edit this)
- `app.js`, `style.css`: shared engine and design, identical in the samduan repo
- `CNAME`: `home.94me.fyi`

## DNS for 94me.fyi (all `CNAME` → `samduan-94me.github.io`)

| Name | Repo |
|---|---|
| `home` | samduan-94me/home |
| `samduan` | samduan-94me/samduan |
| `kida`, `kidb`, … | one repo per kid |
