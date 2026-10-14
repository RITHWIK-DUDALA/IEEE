# Guide: How to Restore Team Member Pictures Exactly as Before

This document contains the exact code snippets, configuration, and step-by-step instructions needed to restore the 3D team photo carousels and member headshots across the website when you are ready to display them again.

---

## 1. File Asset Location
All team headshot files are already safely stored in the `public/pics/` folder:

```
public/pics/
├── DHANYASHRI.webp           # R. K. Dhanyashri (WIE Chair)
├── TULASI.webp               # Tulasi Byrapuneni (WIE Vice Chair)
├── ISHA.webp                 # Isha Dutta (WIE Secretary)
├── SPOORTHI BANDARU.webp     # Sujana Spoorthi Bandaru (WIE Treasurer)
├── SANGAMITHRA.webp          # Sangamithra A. C. (WIE Webmaster)
├── Varshini.webp             # Ramavarshini Nagarajan (IAS Chair)
├── HARI.webp                 # R. Hari Narayanan (IAS Vice Chair)
├── harika.webp               # Dasari Sri Harika (IAS Secretary)
├── IMG-20251211-WA0158.webp  # Shreeya Khanal (IAS Treasurer)
├── HARSHA.webp               # Harshavardhan Reddy (IAS Webmaster)
├── chair_comsoc.webp         # P. Varthini (ComSoc Chair)
├── vicechair_comsoc.webp     # Kailash Kumar (ComSoc Vice Chair)
├── secretary_comsoc.webp     # Shanmugavadivu M. (ComSoc Secretary)
├── tresurer_comsoc.webp      # S. S. Pranava Sri (ComSoc Treasurer)
└── webmaster_comsoc.webp     # Sudharsan K. (ComSoc Webmaster)
```

---

## 2. Re-enabling Image Paths in `src/data/team.ts`

Open [`src/data/team.ts`](file:///c:/Users/LENOVO/OneDrive/Desktop/IEECS/src/data/team.ts) and add back the `image:` properties for each member:

```ts
  // WIE
  { society: 'WIE', role: 'Chair', name: 'R. K. Dhanyashri', image: '/pics/DHANYASHRI.webp' },
  { society: 'WIE', role: 'Vice Chair', name: 'Tulasi Byrapuneni', image: '/pics/TULASI.webp' },
  { society: 'WIE', role: 'Secretary', name: 'Isha Dutta', image: '/pics/ISHA.webp' },
  { society: 'WIE', role: 'Treasurer', name: 'Sujana Spoorthi Bandaru', image: '/pics/SPOORTHI BANDARU.webp' },
  { society: 'WIE', role: 'Webmaster', name: 'Sangamithra A. C.', image: '/pics/SANGAMITHRA.webp' },

  // IAS
  { society: 'IAS', role: 'Chair', name: 'Ramavarshini Nagarajan', image: '/pics/Varshini.webp' },
  { society: 'IAS', role: 'Vice Chair', name: 'R. Hari Narayanan', image: '/pics/HARI.webp' },
  { society: 'IAS', role: 'Secretary', name: 'Dasari Sri Harika', image: '/pics/harika.webp' },
  { society: 'IAS', role: 'Treasurer', name: 'Shreeya Khanal', image: '/pics/IMG-20251211-WA0158.webp' },
  { society: 'IAS', role: 'Webmaster', name: 'Harshavardhan Reddy', image: '/pics/HARSHA.webp' },

  // ComSoc
  { society: 'ComSoc', role: 'Chair', name: 'P. Varthini', image: '/pics/chair_comsoc.webp' },
  { society: 'ComSoc', role: 'Vice Chair', name: 'Kailash Kumar', image: '/pics/vicechair_comsoc.webp' },
  { society: 'ComSoc', role: 'Secretary', name: 'Shanmugavadivu M.', image: '/pics/secretary_comsoc.webp' },
  { society: 'ComSoc', role: 'Treasurer', name: 'S. S. Pranava Sri', image: '/pics/tresurer_comsoc.webp' },
  { society: 'ComSoc', role: 'Webmaster', name: 'Sudharsan K.', image: '/pics/webmaster_comsoc.webp' },
```

*(For new members or other societies, add photos to `public/pics/filename.webp` and link `image: '/pics/filename.webp'`.)*

---

## 3. Restoring the 3D Cylinder Photo Carousel on `/team`

Open [`src/app/team/TeamView.tsx`](file:///c:/Users/LENOVO/OneDrive/Desktop/IEECS/src/app/team/TeamView.tsx):

1. **Add Imports**:
```tsx
import CircularCarousel from "@/components/CircularCarousel";
import { getAvatarDataUrl } from "@/lib/avatar";
```

2. **Replace the Right Column (lines ~75-130)** with the 3D rotating cylinder:
```tsx
          {/* Team Carousel (Right 40%) */}
          <div className="w-full lg:w-[40%] flex-shrink-0">
            {filteredTeam.length > 0 ? (
              <div className="w-full h-[560px] relative bg-transparent overflow-hidden">
                <CircularCarousel
                  key={activeSociety}
                  items={filteredTeam.map((member) => ({
                    src: member.image || getAvatarDataUrl(member.name, member.society),
                    alt: member.name,
                    title: member.name,
                    subtitle: member.role
                  }))}
                  preset="cylinder"
                  intro="rise"
                  cardWidth={260}
                  aspectRatio={1}
                  speed={14}
                  captions={true}
                  gap={20}
                  tilt={-5}
                  curve={1}
                  perspective={2500}
                  autoplay="drift"
                  interval={3}
                  direction="left"
                  momentum={0.6}
                  snap={true}
                  pauseOnHover={true}
                  focusOnClick={true}
                  draggable={true}
                  parallax={0.3}
                  stretch={0.5}
                  fadeColor="#0B0912"
                  depthFade={0.55}
                  innerShade={0.6}
                  cornerRadius={12}
                />
              </div>
            ) : (
              <div className="w-full h-[560px] flex items-center justify-center border border-white/5 bg-white/5 rounded-2xl backdrop-blur-sm">
                <p className="text-white/60 font-medium text-center px-4">No team members to display.</p>
              </div>
            )}
          </div>
```

---

## 4. Restoring the Liquid Photo Carousel on Homepage (`src/app/page.tsx`)

Open [`src/app/page.tsx`](file:///c:/Users/LENOVO/OneDrive/Desktop/IEECS/src/app/page.tsx):

1. **Add Imports at the top**:
```tsx
import FlexCarousel from "@/components/FlexCarousel";
import { teamData } from "@/data/team";
import { getAvatarDataUrl } from "@/lib/avatar";
```

2. **Replace `<TeamPreview />` under Section 5 ("Meet the Team")** with:
```tsx
          {/* Interactive Carousel */}
          <div className="w-full h-[600px] relative mt-12 bg-transparent overflow-hidden rounded-2xl">
            <FlexCarousel
              items={[...teamData].sort((a, b) => {
                const order = ['SB', 'CS', 'WIE', 'PES', 'ComSoc', 'SPS', 'IAS', 'CASS', 'IES', 'CIS'];
                const idxA = order.indexOf(a.society);
                const idxB = order.indexOf(b.society);
                return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
              }).map((member) => ({
                src: member.image || getAvatarDataUrl(member.name, member.society),
                alt: member.name,
                title: member.name,
                subtitle: `${member.role} (${member.society})`
              }))}
              preset="liquid"
              intro="rise"
              cardHeight={0.6}
              gap={16}
              squeeze={0.1}
              focusOnClick
              captions
              fit="portrait"
              radius={8}
              lensWidth={1.1}
              lensHeight={1.1}
              tilt={62}
              roundness={1}
              bend={0.34}
              reach={0.38}
              curl="twist"
              dispersion={0.45}
              liquid={0}
              followCursor={false}
              autoplay={false}
              interval={4}
              captureWheel
            />
          </div>
```

---

## 5. Fallback Behavior
The code uses `member.image || getAvatarDataUrl(member.name, member.society)`. If a member does not have a photo yet, the system automatically renders an SVG badge with their initials and society gradient.
