# Open Photo AI (OPAI)

<p align="center">
<img src="docs/assets/icon.avif" width="300" alt="Open Photo AI (OPAI)"/>
<br/>
<strong>Open Photo AI</strong> is an open source alternative to the popular photo AI editor.
<br/>
It currently supports the following enhancements:
<br/><br/>
<img src="https://img.shields.io/badge/Object Removal-7C8CF8?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik02LjA3IDIyaDEzLjMzIi8+PHBhdGggZD0iTTQuMDcgMTIgMTQuMDcgMmw2LjY3IDYuNjctMTAgMTBhMi42NyAyLjY3IDAgMCAxLTMuNzcgMEw0LjA3IDE1Ljc3YTIuNjcgMi42NyAwIDAgMSAwLTMuNzdaIi8+PHBhdGggZD0iTTguNzMgNy4zM2w2LjY3IDYuNjciLz48L3N2Zz4="/>
<img src="https://img.shields.io/badge/Denoise-FDEBD3?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjMDAwMDAwIj48cGF0aCBkPSJNMTA2LTM4NnEtNi02LTYtMTR0Ni0xNHE2LTYgMTQtNnQxNCA2cTYgNiA2IDE0dC02IDE0cS02IDYtMTQgNnQtMTQtNlptMC0xNjBxLTYtNi02LTE0dDYtMTRxNi02IDE0LTZ0MTQgNnE2IDYgNiAxNHQtNiAxNHEtNiA2LTE0IDZ0LTE0LTZabTEwNS41IDMzNC41UTIwMC0yMjMgMjAwLTI0MHQxMS41LTI4LjVRMjIzLTI4MCAyNDAtMjgwdDI4LjUgMTEuNVEyODAtMjU3IDI4MC0yNDB0LTExLjUgMjguNVEyNTctMjAwIDI0MC0yMDB0LTI4LjUtMTEuNVptMC0xNjBRMjAwLTM4MyAyMDAtNDAwdDExLjUtMjguNVEyMjMtNDQwIDI0MC00NDB0MjguNSAxMS41UTI4MC00MTcgMjgwLTQwMHQtMTEuNSAyOC41UTI1Ny0zNjAgMjQwLTM2MHQtMjguNS0xMS41Wm0wLTE2MFEyMDAtNTQzIDIwMC01NjB0MTEuNS0yOC41UTIyMy02MDAgMjQwLTYwMHQyOC41IDExLjVRMjgwLTU3NyAyODAtNTYwdC0xMS41IDI4LjVRMjU3LTUyMCAyNDAtNTIwdC0yOC41LTExLjVabTAtMTYwUTIwMC03MDMgMjAwLTcyMHQxMS41LTI4LjVRMjIzLTc2MCAyNDAtNzYwdDI4LjUgMTEuNVEyODAtNzM3IDI4MC03MjB0LTExLjUgMjguNVEyNTctNjgwIDI0MC02ODB0LTI4LjUtMTEuNVptMTQ2IDMzNFEzNDAtMzc1IDM0MC00MDB0MTcuNS00Mi41UTM3NS00NjAgNDAwLTQ2MHQ0Mi41IDE3LjVRNDYwLTQyNSA0NjAtNDAwdC0xNy41IDQyLjVRNDI1LTM0MCA0MDAtMzQwdC00Mi41LTE3LjVabTAtMTYwUTM0MC01MzUgMzQwLTU2MHQxNy41LTQyLjVRMzc1LTYyMCA0MDAtNjIwdDQyLjUgMTcuNVE0NjAtNTg1IDQ2MC01NjB0LTE3LjUgNDIuNVE0MjUtNTAwIDQwMC01MDB0LTQyLjUtMTcuNVptMTQgMzA2UTM2MC0yMjMgMzYwLTI0MHQxMS41LTI4LjVRMzgzLTI4MCA0MDAtMjgwdDI4LjUgMTEuNVE0NDAtMjU3IDQ0MC0yNDB0LTExLjUgMjguNVE0MTctMjAwIDQwMC0yMDB0LTI4LjUtMTEuNVptMC00ODBRMzYwLTcwMyAzNjAtNzIwdDExLjUtMjguNVEzODMtNzYwIDQwMC03NjB0MjguNSAxMS41UTQ0MC03MzcgNDQwLTcyMHQtMTEuNSAyOC41UTQxNy02ODAgNDAwLTY4MHQtMjguNS0xMS41Wk0zODYtMTA2cS02LTYtNi0xNHQ2LTE0cTYtNiAxNC02dDE0IDZxNiA2IDYgMTR0LTYgMTRxLTYgNi0xNCA2dC0xNC02Wm0wLTcyMHEtNi02LTYtMTR0Ni0xNHE2LTYgMTQtNnQxNCA2cTYgNiA2IDE0dC02IDE0cS02IDYtMTQgNnQtMTQtNlptMTMxLjUgNDY4LjVRNTAwLTM3NSA1MDAtNDAwdDE3LjUtNDIuNVE1MzUtNDYwIDU2MC00NjB0NDIuNSAxNy41UTYyMC00MjUgNjIwLTQwMHQtMTcuNSA0Mi41UTU4NS0zNDAgNTYwLTM0MHQtNDIuNS0xNy41Wm0wLTE2MFE1MDAtNTM1IDUwMC01NjB0MTcuNS00Mi41UTUzNS02MjAgNTYwLTYyMHQ0Mi41IDE3LjVRNjIwLTU4NSA2MjAtNTYwdC0xNy41IDQyLjVRNTg1LTUwMCA1NjAtNTAwdC00Mi41LTE3LjVabTE0IDMwNlE1MjAtMjIzIDUyMC0yNDB0MTEuNS0yOC41UTU0My0yODAgNTYwLTI4MHQyOC41IDExLjVRNjAwLTI1NyA2MDAtMjQwdC0xMS41IDI4LjVRNTc3LTIwMCA1NjAtMjAwdC0yOC41LTExLjVabTAtNDgwUTUyMC03MDMgNTIwLTcyMHQxMS41LTI4LjVRNTQzLTc2MCA1NjAtNzYwdDI4LjUgMTEuNVE2MDAtNzM3IDYwMC03MjB0LTExLjUgMjguNVE1NzctNjgwIDU2MC02ODB0LTI4LjUtMTEuNVpNNTQ2LTEwNnEtNi02LTYtMTR0Ni0xNHE2LTYgMTQtNnQxNCA2cTYgNiA2IDE0dC02IDE0cS02IDYtMTQgNnQtMTQtNlptMC03MjBxLTYtNi02LTE0dDYtMTRxNi02IDE0LTZ0MTQgNnE2IDYgNiAxNHQtNiAxNHEtNiA2LTE0IDZ0LTE0LTZabTE0NS41IDYxNC41UTY4MC0yMjMgNjgwLTI0MHQxMS41LTI4LjVRNzAzLTI4MCA3MjAtMjgwdDI4LjUgMTEuNVE3NjAtMjU3IDc2MC0yNDB0LTExLjUgMjguNVE3MzctMjAwIDcyMC0yMDB0LTI4LjUtMTEuNVptMC0xNjBRNjgwLTM4MyA2ODAtNDAwdDExLjUtMjguNVE3MDMtNDQwIDcyMC00NDB0MjguNSAxMS41UTc2MC00MTcgNzYwLTQwMHQtMTEuNSAyOC41UTczNy0zNjAgNzIwLTM2MHQtMjguNS0xMS41Wm0wLTE2MFE2ODAtNTQzIDY4MC01NjB0MTEuNS0yOC41UTcwMy02MDAgNzIwLTYwMHQyOC41IDExLjVRNzYwLTU3NyA3NjAtNTYwdC0xMS41IDI4LjVRNzM3LTUyMCA3MjAtNTIwdC0yOC41LTExLjVabTAtMTYwUTY4MC03MDMgNjgwLTcyMHQxMS41LTI4LjVRNzAzLTc2MCA3MjAtNzYwdDI4LjUgMTEuNVE3NjAtNzM3IDc2MC03MjB0LTExLjUgMjguNVE3MzctNjgwIDcyMC02ODB0LTI4LjUtMTEuNVpNODI2LTM4NnEtNi02LTYtMTR0Ni0xNHE2LTYgMTQtNnQxNCA2cTYgNiA2IDE0dC02IDE0cS02IDYtMTQgNnQtMTQtNlptMC0xNjBxLTYtNi02LTE0dDYtMTRxNi02IDE0LTZ0MTQgNnE2IDYgNiAxNHQtNiAxNHEtNiA2LTE0IDZ0LTE0LTZaIi8+PC9zdmc+"/>
<img src="https://img.shields.io/badge/Face Recovery-F9BE5A?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjMDAwMDAwIj4KICAgIDxwYXRoIGQ9Ik0zNjAtMzkwcS0yMSAwLTM1LjUtMTQuNVQzMTAtNDQwcTAtMjEgMTQuNS0zNS41VDM2MC00OTBxMjEgMCAzNS41IDE0LjVUNDEwLTQ0MHEwIDIxLTE0LjUgMzUuNVQzNjAtMzkwWm0yNDAgMHEtMjEgMC0zNS41LTE0LjVUNTUwLTQ0MHEwLTIxIDE0LjUtMzUuNVQ2MDAtNDkwcTIxIDAgMzUuNSAxNC41VDY1MC00NDBxMCAyMS0xNC41IDM1LjVUNjAwLTM5MFpNNDgwLTE2MHExMzQgMCAyMjctOTN0OTMtMjI3cTAtMjQtMy00Ni41VDc4Ni01NzBxLTIxIDUtNDIgNy41dC00NCAyLjVxLTkxIDAtMTcyLTM5VDM5MC03MDhxLTMyIDc4LTkxLjUgMTM1LjVUMTYwLTQ4NnY2cTAgMTM0IDkzIDIyN3QyMjcgOTNabTAgODBxLTgzIDAtMTU2LTMxLjVUMTk3LTE5N3EtNTQtNTQtODUuNS0xMjdUODAtNDgwcTAtODMgMzEuNS0xNTZUMTk3LTc2M3E1NC01NCAxMjctODUuNVQ0ODAtODgwcTgzIDAgMTU2IDMxLjVUNzYzLTc2M3E1NCA1NCA4NS41IDEyN1Q4ODAtNDgwcTAgODMtMzEuNSAxNTZUNzYzLTE5N3EtNTQgNTQtMTI3IDg1LjVUNDgwLTgwWm0tNTQtNzE1cTQyIDcwIDExNCAxMTIuNVQ3MDAtNjQwcTE0IDAgMjctMS41dDI3LTMuNXEtNDItNzAtMTE0LTExMi41VDQ4MC04MDBxLTE0IDAtMjcgMS41dC0yNyAzLjVaTTE3Ny01ODFxNTEtMjkgODktNzV0NTctMTAzcS01MSAyOS04OSA3NXQtNTcgMTAzWm0yNDktMjE0Wm0tMTAzIDM2WiIvPgo8L3N2Zz4="/>
<br/>
<img src="https://img.shields.io/badge/Colorization-D9698A?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjRkZGRkZGIj48cGF0aCBkPSJNNDQwLTgwcS0zMyAwLTU2LjUtMjMuNVQzNjAtMTYwdi0xNjBIMjQwcS0zMyAwLTU2LjUtMjMuNVQxNjAtNDAwdi0yODBxMC02NiA0Ny0xMTN0MTEzLTQ3aDQ4MHY0NDBxMCAzMy0yMy41IDU2LjVUNzIwLTMyMEg2MDB2MTYwcTAgMzMtMjMuNSA1Ni41VDUyMC04MGgtODBaTTI0MC01NjBoNDgwdi0yMDBoLTQwdjE2MGgtODB2LTE2MGgtNDB2ODBoLTgwdi04MEgzMjBxLTMzIDAtNTYuNSAyMy41VDI0MC02ODB2MTIwWm0wIDE2MGg0ODB2LTgwSDI0MHY4MFptMCAwdi04MCA4MFoiLz48L3N2Zz4="/>
<img src="https://img.shields.io/badge/Light Adjustment-53C0E0?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjZTNlM2UzIj48cGF0aCBkPSJNNDgwLTM2MHE1MCAwIDg1LTM1dDM1LTg1cTAtNTAtMzUtODV0LTg1LTM1cS01MCAwLTg1IDM1dC0zNSA4NXEwIDUwIDM1IDg1dDg1IDM1Wm0wIDgwcS04MyAwLTE0MS41LTU4LjVUMjgwLTQ4MHEwLTgzIDU4LjUtMTQxLjVUNDgwLTY4MHE4MyAwIDE0MS41IDU4LjVUNjgwLTQ4MHEwIDgzLTU4LjUgMTQxLjVUNDgwLTI4MFpNMjAwLTQ0MEg0MHYtODBoMTYwdjgwWm03MjAgMEg3NjB2LTgwaDE2MHY4MFpNNDQwLTc2MHYtMTYwaDgwdjE2MGgtODBabTAgNzIwdi0xNjBoODB2MTYwaC04MFpNMjU2LTY1MGwtMTAxLTk3IDU3LTU5IDk2IDEwMC01MiA1NlptNDkyIDQ5Ni05Ny0xMDEgNTMtNTUgMTAxIDk3LTU3IDU5Wm0tOTgtNTUwIDk3LTEwMSA1OSA1Ny0xMDAgOTYtNTYtNTJaTTE1NC0yMTJsMTAxLTk3IDU1IDUzLTk3IDEwMS01OS01N1ptMzI2LTI2OFoiLz48L3N2Zz4="/>
<img src="https://img.shields.io/badge/Color Balance-C3E88D?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjMDAwMDAwIj48cGF0aCBkPSJNNDgwLTgwcS04MiAwLTE1NS0zMS41dC0xMjcuNS04NlExNDMtMjUyIDExMS41LTMyNVQ4MC00ODBxMC04MyAzMi41LTE1NnQ4OC0xMjdRMjU2LTgxNyAzMzAtODQ4LjVUNDg4LTg4MHE4MCAwIDE1MSAyNy41dDEyNC41IDc2cTUzLjUgNDguNSA4NSAxMTVUODgwLTUxOHEwIDExNS03MCAxNzYuNVQ2NDAtMjgwaC03NHEtOSAwLTEyLjUgNXQtMy41IDExcTAgMTIgMTUgMzQuNXQxNSA1MS41cTAgNTAtMjcuNSA3NFQ0ODAtODBabTAtNDAwWm0tMTc3IDIzcTE3LTE3IDE3LTQzdC0xNy00M3EtMTctMTctNDMtMTd0LTQzIDE3cS0xNyAxNy0xNyA0M3QxNyA0M3ExNyAxNyA0MyAxN3Q0My0xN1ptMTIwLTE2MHExNy0xNyAxNy00M3QtMTctNDNxLTE3LTE3LTQzLTE3dC00MyAxN3EtMTcgMTctMTcgNDN0MTcgNDNxMTcgMTcgNDMgMTd0NDMtMTdabTIwMCAwcTE3LTE3IDE3LTQzdC0xNy00M3EtMTctMTctNDMtMTd0LTQzIDE3cS0xNyAxNy0xNyA0M3QxNyA0M3ExNyAxNyA0MyAxN3Q0My0xN1ptMTIwIDE2MHExNy0xNyAxNy00M3QtMTctNDNxLTE3LTE3LTQzLTE3dC00MyAxN3EtMTcgMTctMTcgNDN0MTcgNDNxMTcgMTcgNDMgMTd0NDMtMTdaTTQ4MC0xNjBxOSAwIDE0LjUtNXQ1LjUtMTNxMC0xNC0xNS0zM3QtMTUtNTdxMC00MiAyOS02N3Q3MS0yNWg3MHE2NiAwIDExMy0zOC41VDgwMC01MThxMC0xMjEtOTIuNS0yMDEuNVQ0ODgtODAwcS0xMzYgMC0yMzIgOTN0LTk2IDIyN3EwIDEzMyA5My41IDIyNi41VDQ4MC0xNjBaIi8+PC9zdmc+"/>
<br/>
<img src="https://img.shields.io/badge/Sharpen-F55951?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjRkZGRkZGIj48cGF0aCBkPSJtODAtMTYwIDQwMC02NDAgNDAwIDY0MEg4MFptMTQ0LTgwaDUxMkw0ODAtNjUwIDIyNC0yNDBabTI1Ni0yMDVaIi8+PC9zdmc+"/>
<img src="https://img.shields.io/badge/Upscale-984E7D?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAtOTYwIDk2MCA5NjAiIHdpZHRoPSIyNHB4IiBmaWxsPSIjZTNlM2UzIj48cGF0aCBkPSJNMTIwLTEyMHYtMzIwaDgwdjE4NGw1MDQtNTA0SDUyMHYtODBoMzIwdjMyMGgtODB2LTE4NEwyNTYtMjAwaDE4NHY4MEgxMjBaIi8+PC9zdmc+"/>
</p>

## 🍴 About this fork

> This is [Joseph Reagle](https://reagle.org/joseph/)'s fork of [vegidio/open-photo-ai](https://github.com/vegidio/open-photo-ai).

**Why it exists.** I use Open Photo AI in a Lightroom-centered HDR workflow on macOS. The fork is where I try out what that workflow needs: color profiles, metadata and Ultra HDR gain maps that survive an export, keyboard shortcuts, a CLI for batches, and lens blur. The aim is to contribute this work back, not to maintain a separate product. Merged so far: [#68](https://github.com/vegidio/open-photo-ai/pull/68), [#69](https://github.com/vegidio/open-photo-ai/pull/69), [#80](https://github.com/vegidio/open-photo-ai/pull/80), [#81](https://github.com/vegidio/open-photo-ai/pull/81).

**Upstream 26.12 changed the picture.** Upstream replaced the Tauri GUI with a native GPUI one and added its own Object Removal. Most branches in this fork were built on the Tauri GUI and the history before it. They are now **reference only**: each feature will be ported onto current upstream `main` if it is wanted, core and CLI first, with any GUI work done in GPUI as a separate step. I am dropping my own LaMa removal in favor of upstream's Dubai.

### Ready now

Small, and each applies cleanly to current upstream `main`:

| Branch | What it does | Upstream |
|---|---|---|
| [`fix-coreml-duplicate-weights`](https://github.com/reagle/open-photo-ai/tree/fix-coreml-duplicate-weights) | CoreML keeps two identical copies of each engine's weights; this hard-links one to the other, roughly halving `engines/` on macOS | [#61](https://github.com/vegidio/open-photo-ai/issues/61) |
| [`cli-help-headings`](https://github.com/reagle/open-photo-ai/tree/cli-help-headings) | `opai --help` grouped under headings and wrapped to the terminal | --- |

### What matters most to me, in order

Built and in daily use on the old base; to be ported if wanted:

1. **Color, metadata and Ultra HDR** ([#63](https://github.com/vegidio/open-photo-ai/issues/63)). ICC profiles kept; EXIF, IPTC and XMP kept and updated to be true of the result; warnings when an export loses any of these; Ultra HDR gain maps kept and carried through the enhancements. It needs a few additions to [rust-sak](https://github.com/vegidio/rust-sak), which would go there first. Several of the items below depend on it.
2. **Lens blur** ([#74](https://github.com/vegidio/open-photo-ai/issues/74)). A lens-based background blur from a depth model, with a matted subject for clean edges, an f-number control and click-to-focus. In my use it gives better results than Lightroom's.
3. **Keyboard shortcuts** ([#60](https://github.com/vegidio/open-photo-ai/issues/60)). Zoom, before/after, and keys for the common editor actions, with a settings page and a shortcut list.
4. **Open photographs from outside the app** ([#64](https://github.com/vegidio/open-photo-ai/issues/64)). Finder "Open With", and `opai --gui photo.jpg`.

### Additions to upstream's Object Removal

Once item 1 is in, these would extend upstream's removal rather than replace it:

- The removal also fills the Ultra HDR gain map, so an HDR photograph stays HDR.
- A fill made from a reduced crop gets the photograph's grain back.
- Masks for the other enhancements (e.g. denoise only the sky), built on upstream's `Mask` type.

### Also built, if there is interest

Each would start with an issue:

- The CLI follows the settings saved in the GUI ([#65](https://github.com/vegidio/open-photo-ai/issues/65)).
- Sharpen tiles held to their input, so Moscow no longer shows a grid and Petersburg no longer mottles flat areas.
- A Restore family for generative restorers (Kazan, PiSA-SR), and a Grain family that adds film grain last.
- The GUI says what is running ("Denoising", "Compiling the model") instead of "Enhancing".
- Batch processing of every opened photograph, with Pause/Resume.
- An info card showing a photograph's metadata, an HDR badge, and File > Open Recent.

Waiting for a view before any work: linear DNG output for camera RAW files ([#66](https://github.com/vegidio/open-photo-ai/issues/66)) and a "match source" export quality ([#67](https://github.com/vegidio/open-photo-ai/issues/67)).

**Models.** Restore, lens blur and the matte use models this fork exports itself (Kazan, Lisbon, Porto, Bilbao). They are local exports and not published anywhere, so anything that needs them waits on a decision about whether and where they would be hosted; see [#72](https://github.com/vegidio/open-photo-ai/issues/72) on licenses.

**Status.** Developed and tested on macOS (Apple silicon) only; Windows and Linux are untested. The old branches, the `integration` merge that combines them for testing, and the notes on how each was built remain in this repository for reference.

## 📝 License

**Open Photo AI** is released under the AGPL-3.0 License. See [LICENSE](LICENSE) for details.
