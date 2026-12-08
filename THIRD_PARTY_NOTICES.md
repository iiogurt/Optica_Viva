# Third-party notices

Optica Viva is released under the [MIT License](LICENSE). It includes or derives from the following third-party material, which remains under its own licence.

## KaTeX

`vendor/katex/` contains KaTeX 0.19.1, © Khan Academy and other contributors, under the MIT License. The full text is in [`vendor/katex/LICENSE`](vendor/katex/LICENSE). The files are copied unchanged from the npm package `katex-0.19.1.tgz` (integrity `sha512-jG8uKntjSEcm2EpQOh0XturpPuuC9r3Sq5HLHdsFdWZT27E672SF19QEi+of0/YeOy15lDgRhKvr5614uRrEfA==`); their SHA-256 sums are in `vendor/katex/SHA256SUMS` and checked by `test/katex.test.mjs`.

## Typefaces

`vendor/fonts/` contains three variable typefaces, each under the SIL Open Font License 1.1 (full texts beside the files): **Fraunces** (© The Fraunces Project Authors, [`LICENSE-Fraunces`](vendor/fonts/LICENSE-Fraunces)), **Inter** (© The Inter Project Authors, [`LICENSE-Inter`](vendor/fonts/LICENSE-Inter)) and **JetBrains Mono** (© The JetBrains Mono Project Authors, [`LICENSE-JetBrainsMono`](vendor/fonts/LICENSE-JetBrainsMono)). The files are copied unchanged from the npm packages `@fontsource-variable/fraunces` 5.3.0 (integrity `sha512-9BYGySn4AHEJdgp9Z28tQ3X+laJMEOITXkQarZXeloWQZDq5oOvXJ3kDA8c7MGIfpogIaZfjrQBqmda8POOCKA==`), `@fontsource-variable/inter` 5.3.0 (`sha512-OupL48va4JNofb97w6NYeF9S7W/kHNKM0Er8Dem5nqi4jeOLrVJDoE8tZEpnMJmtkvNbB1EIPPwHcdkF6b1oUA==`) and `@fontsource-variable/jetbrains-mono` 5.3.0 (`sha512-F32xpS2NsGYoQi2ADSkKTgpJj7ozajsGgDJ8woTnqjmIB+dxDIqImjl4pXZVEExu8UFZ2ndhmX18EBS/hdz3Lw==`); their SHA-256 sums are in `vendor/fonts/SHA256SUMS` and checked by `test/fonts.test.mjs`.

## EBU Tech 3355 (TLCI-2012)

The tables in `js/lib/tlcidata.js` are transcribed from the appendices of EBU Tech 3355, *Method for the assessment of the colorimetric properties of luminaires: the Television Lighting Consistency Index (TLCI-2012) and the Television Luminaire Matching Factor (TLMF-2013)* (European Broadcasting Union, Geneva, March 2017): the CIE 1931 colour-matching functions, the Planckian and daylight loci, the daylight vectors, the ColorChecker reflectances (from E. W. Taylor, BBC Research Department Report 1988/2) and the EBU standard camera responsivities and matrix (from EBU Tech 3353). The document, freely downloadable from the EBU, carries no licence statement; the project owner approved including the tables (2026-11-18). ColorChecker is a registered trademark of its owner.

## Sekonic measurement (test fixture)

`test/tlci.test.mjs` contains one spectrum measured with a Sekonic C-7000 and the meter's reported indices, from a file attached to [colour-science issue #974](https://github.com/colour-science/colour/issues/974) by a participant in that discussion. It is used only as reference data in a test.

## colour-science datasets

The tables in `js/lib/colordata.js` and `js/lib/cesdata.js` were generated from the datasets of the [colour-science](https://github.com/colour-science/colour) Python package (`cesdata.js` from version 0.4.6). They reproduce the CIE publications CIE 15:2018 (including the CIE 1964 10° standard observer), CIE 13.3-1995 and CIE 224:2017 (the 99 colour evaluation samples, which ANSI/IES TM-30 also uses). The reference values in `test/csf.test.mjs` for Barten's (1999) contrast-sensitivity model, and the model's default constants as ported in `js/lib/csf.js`, are likewise taken from the package's `colour.contrast.barten1999` module and its tests. The reference values in `test/colour.test.mjs` for the CIE 2017 fidelity index and TM-30 are quoted from the same package's test suite, which computed them with the official CIE TC1-90 and IES TM-30-18 spreadsheets. The colour-science licence:

```
BSD 3-Clause License

Copyright 2013 Colour Developers
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Published physical data

The CIE 1951 scotopic luminous efficiency function in `js/lib/purkinje.js` was taken from the Colour & Vision Research Laboratory database (cvrl.org, `scvle.csv`).

Glass Sellmeier coefficients (SCHOTT AG data sheets; Malitson 1965), CIE colorimetric tables, and other constants cited on each laboratory page are factual reference data. Their sources are credited where they are used.

The SCHOTT, OHARA and CDGM glass catalogue in `js/lib/glasscat.js` is generated from the [refractiveindex.info database](https://github.com/polyanskiy/refractiveindex.info-database), which places its data in the public domain (CC0 1.0); it reproduces the makers' published Zemax catalogues (SCHOTT 2017-01-20b, OHARA 2017-11-30, CDGM 2022-06).

The thermal constants in `js/lib/thermal.js` (SCHOTT's D₀, D₁, D₂, E₀, E₁, λ_TK and expansion coefficients, and Crystran's dn/dT and expansion of CaF₂ and fused silica) come from the same refractiveindex.info database (CC0 1.0), which compiles the SCHOTT Zemax catalogue 2017-01-20b and the Crystran handbook (2023).

The optical constants of silicon in `js/lib/sidata.js` (n and k at 300 K, 300–1200 nm) are M. A. Green's, *Self-consistent optical parameters of intrinsic silicon at 300 K including temperature coefficients*, Sol. Energy Mater. Sol. Cells 92, 1305–1310 (2008), taken from the same refractiveindex.info database (Si/Green-2008, CC0 1.0); the project owner approved including the table (2026-12-02).

The optical constants of aluminium, silver and gold at 550 nm in `js/lib/polab.js` (three n, k pairs) are interpolated from A. D. Rakić, Appl. Opt. 34, 4755 (1995) and P. B. Johnson & R. W. Christy, Phys. Rev. B 6, 4370 (1972), as compiled by the refractiveindex.info database (Al/Rakic, Ag/Johnson, Au/Johnson; CC0 1.0).

The zodiacal-light brightness in `js/lib/nightsky.js` is Table 16 of Ch. Leinert et al., "The 1997 reference of diffuse night sky brightness", A&AS 127, 1 (1998), factual measurement data, transcribed as in the data file of the [m4opt](https://github.com/m4opt/m4opt) project and checked against the paper's ecliptic-pole value.

The Biogon prescription in `js/lib/raytrace.js` is Example 2 of L. Bertele, US patent 2,721,499 (1955), an expired patent; the Hubble Space Telescope and JWST values are published design data (credited on the ray-tracer page). The JWST prescription traced on the field-dependent PSF page (`jwst` in `js/lib/raytrace.js`: mirror radii, conic constants and vertex positions) is taken from Table 2 of M. W. McElwain et al., “The James Webb Space Telescope Mission: Optical Telescope Element Design, Development, and Performance”, *Publ. Astron. Soc. Pac.* 135, 058001 (2023), [doi:10.1088/1538-3873/acada0](https://doi.org/10.1088/1538-3873/acada0), published under the Creative Commons Attribution 3.0 licence; the position of JWST's field (NIRCam's V2/V3 reference positions) is from STScI's JWST User Documentation, *NIRCam Apertures*.

## Photographs in *Phenomena in the wild* (`img/gallery/`)

Resized and converted to WebP; otherwise unchanged.

| File | Credit | Licence | Source |
|---|---|---|---|
| `hubble-m100-1993.webp` | NASA | Public domain | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Improvement_in_Hubble_images_after_SMM1.jpg) |
| `webb-first-deep-field.webp` | NASA, ESA, CSA and STScI | Public domain | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Webb%27s_First_Deep_Field.jpg) |
| `eht-m87.webp` (cropped to a square) | Event Horizon Telescope Collaboration | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87.jpg), ESO eso1907a |
| `green-flash.webp` | Aleksandar Cikota/ESO | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Green_flash_at_sunset_(greenflash-20161212-cc).jpg) |
