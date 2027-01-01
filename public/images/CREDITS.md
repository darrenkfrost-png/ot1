# Clinic photographs — self-hosted

These images are the clinic's own photographs, copied from
`osteopathyandwellbeing.co.uk/wp-content/uploads/...` and converted to webp
(capped at 1400px) so the site no longer hot-links the WordPress uploads folder.
That folder is retired the moment the clinic's domain points at this host, which
would otherwise break every portrait and treatment photo.

Regenerate with `node scripts/fetch-remote-images.mjs`. Original file names are
kept here so the clinic can supply full-size originals when convenient.

## Treatments (`images/treatments/<id>.webp`)
| id | original |
| --- | --- |
| osteopathy | 2018/02/4590922.jpg |
| swedish-massage | 2018/02/4590924.jpg |
| indian-head-massage | 2023/04/Indian-Head-Mass-pic.webp |
| thai-foot-massage | 2018/02/foot.jpg |
| hot-stone-massage | 2018/02/4590924.jpg |
| sports-massage | 2019/03/57134432-sports-massage-image.jpg |
| acupuncture | 2018/03/needles.jpg |
| hypnotherapy | 2022/06/combined-hypno.webp |
| footcare | 2018/02/4591974.jpg |
| physiotherapy | 2018/02/foot.jpg (parked treatment) |

## Drawn for this site (not photographs)
| file | what it is |
| --- | --- |
| treatments/hot-stones.webp | 3D picture made by `scripts/pictures/hot-stones.py`. The clinic's old site used the Swedish Massage photo here; that file (`hot-stone-massage.webp`) is kept. |
| treatments/digestive-massage.webp | 3D picture made by `scripts/pictures/digestive.py`. Bones: BodyParts3D, CC Attribution 4.0 (credited at the foot of every page). The intestine is modelled by hand and simplified. |

`door-number.webp` and `video/door-number.mp4` (Locations) are 3D pictures made for this site by
`scripts/pictures/door-number.py`, not photographs of the premises.

All say "Illustration" beside the picture. Swap in the clinic's own photo when it sends one.

## Practitioners (`images/people/<id>.webp`)
| id | original |
| --- | --- |
| adrian-hatcher | 2022/03/gm-adrian600-topaz-enhance-6x-faceai-2.webp |
| leon-benning | 2023/04/Leon-Picture.jpg |
| keri-browne | 2025/04/Keri-Picture-1-scaled.jpg |
| clare-rogers | 2022/06/Clare-Rogers.webp |
| magdalena-lius-youard | 2025/04/Magdalena-Pic-1.jpg |
| alexandra-gibson | 2022/06/hypnotherapy-anxiety-insomnia-768x1024.jpg |

The four Unsplash treatment images (therapeutic-massage, thai-oil-massage,
pregnancy-massage, natural-face-lift) and the two Home-page
photos are not self-hosted here — they belong to the image-register item (#16).
