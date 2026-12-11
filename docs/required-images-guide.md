# Sree Bathira Kaali Amman Kovil — Required Images Specification

**Destination Directory:** `apps/client/public/images/`  
All images dropped into this folder are automatically served statically at `/images/<filename>` across the Member Application and Admin Dashboard.

---

## 1. System & Branding (Core)

| # | Filename | Aspect Ratio | Recommended Size | Where It Appears | Detailed Description & Visual Guidelines |
|---|---|:---:|:---:|---|---|
| **1** | `temple-logo.png` | **1:1** (Square) | `512 × 512 px`<br>(PNG, Transparent Background) | Sticky Top Header, Login & Register brand cards, Favicon | **Emblem of Sree Bathira Kaali Amman** — Traditional sacred golden/saffron insignia featuring a divine Trishula (Trident) adorned with a Bilva/Lotus motif and sacred Kumkum/Vibhuti accents, or an ornate Temple Kalasam silhouette. Clean vector icon. |
| **2** | `default-temple-banner.jpg` | **16:9** (Landscape) | `1280 × 720 px`<br>(JPG/WEBP) | Fallback cover when an event is published without photos (SRS 3.1) | **Sanctum Sanctorum of Sree Bathira Kaali Amman Kovil** — Ornate golden temple gopuram illuminated with morning sunlight, or sacred brass lamps (Kuthu Vilakku) glowing with marigold and jasmine garlands. |
| **3** | `temple-upi-qr.png` | **1:1** (Square) | `800 × 800 px`<br>(PNG/JPG) | Kanikai Contribution Scan & Pay screen | **Official Temple UPI QR Code Card** — Crisp high-resolution QR code issued to *"Sree Bathira Kaali Amman Kovil Trust"* (`templetrust@upi`) with trust logo printed at the center. |

---

## 2. Devotee & Transaction Verification

| # | Filename | Aspect Ratio | Recommended Size | Where It Appears | Detailed Description & Visual Guidelines |
|---|---|:---:|:---:|---|---|
| **4** | `sample-avatar.jpg` | **1:1** (Square) | `400 × 400 px`<br>(JPG/PNG) | Header profile avatar, Member Profile screen | **Devotee Portrait** — Friendly South Indian devotee with sacred tilak/vibhuti on forehead, wearing traditional attire (Veshti / Saree) on a soft neutral background. |
| **5** | `default-avatar.png` | **1:1** (Square) | `256 × 256 px`<br>(PNG, Transparent/Warm BG) | Default profile picture for new members before photo upload | **Minimalist Devotee Silhouette** — Neutral outline icon in warm sandalwood/amber tone. |
| **6** | `sample-upi-receipt.jpg` | **9:16** (Portrait / Phone Screen) | `1080 × 1920 px`<br>(JPG/PNG) | Kanikai proof upload preview & Admin verification drawer | **UPI Payment Receipt Screenshot** — GPay / PhonePe / Paytm transaction success screen showing beneficiary as *"Sree Bathira Kaali Amman Kovil Trust"*, amount (e.g. ₹1,001), green tick, and 12-digit UTR reference. |
 
---

## 3. Temple Festivals & Events (Hero Banner & Cards)

| # | Filename | Aspect Ratio | Recommended Size | Where It Appears | Detailed Description & Visual Guidelines |
|---|---|:---:|:---:|---|---|
| **7** | `event-shivaratri.jpg` | **16:9** (Landscape) | `1200 × 675 px`<br>(JPG/WEBP) | Darshan Feed Hero Banner & Event Detail | **Maha Shivaratri Night Pooja** — Shiva Lingam sanctum adorned with sacred Bilva leaves, Chandanam, Vibhuti, fresh red rose garlands, and divine brass Deeparadhana flames in dark atmospheric temple lighting. |
| **8** | `event-karthigai.jpg` | **16:9** (Landscape) | `1200 × 675 px`<br>(JPG/WEBP) | Events list (Upcoming festivals) | **Karthigai Deepam Festival of Lights** — Sree Bathira Kaali Amman Kovil temple towers and courtyards illuminated by hundreds of traditional clay oil lamps (diyas/aghal vilakku) at twilight. |
| **9** | `event-pradosham.jpg` | **16:9** (Landscape) | `1200 × 675 px`<br>(JPG/WEBP) | Events list (Cancelled event demonstration) | **Pradosham Nandi Abhishekam** — Stone Nandi statue decorated with fresh sandalwood paste and flower garlands in the temple mandapam. |
| **10** | `event-deepavali.jpg` | **16:9** (Landscape) | `1200 × 675 px`<br>(JPG/WEBP) | Events list (Past festival archive) | **Deepavali Special Deeparadhana** — Goddess deity resplendent in shimmering golden kavacham, silk vastram, and fragrant jasmine garlands under brass temple chandeliers. |

---

## 4. Vertical Scroll Photo Gallery (Event-Based Albums & Full-Screen Lightbox)

The gallery is designed as a clean, continuous **vertical scrolling stream** of event-based photo albums (SRS Section 4):

| # | Filename | Aspect Ratio | Recommended Size | Event Album | Detailed Description & Visual Guidelines |
|---|---|:---:|:---:|---|---|
| **11** | `gallery-chithirai-ther.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Brahmotsavam` | **Sree Bathira Kaali Amman Kovil Chithirai Ther Thiruvizha** — Grand towering carved wooden temple chariot (Ther/Rath) being pulled through crowded temple streets by thousands of joyous devotees holding thick coir ropes. |
| **12** | `gallery-navaratri-alankaram.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Navaratri` | **Sree Bathira Kaali Amman Raja Rajeshwari Alankaram** — Majestic deity adorned in regal silk saree, studded gold crown (kireetam), and intricate gold jewellery surrounded by traditional stepped Navaratri Kolu dolls. |
| **13** | `gallery-aadi-paalkudam.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Aadi Velli` | **Aadi Velli 108 Paal Kudam Procession** — Women devotees in auspicious yellow/red sarees carrying brass milk pots decorated with neem leaves and turmeric on their heads entering the sanctum. |
| **14** | `gallery-milk-abhishekam.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Aadi Velli` | **Sacred Panchamirtham & Milk Abhishekam** — Head priest performing holy milk bath on the presiding deity with white conch shell (shankha), surrounded by camphor smoke. |
| **15** | `gallery-shivaratri-aarti.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Shivaratri` | **Maha Shivaratri Yamam Deeparadhana** — Multi-tiered brass aarti lamp (108 Deepam) burning brightly in the sanctum with priests chanting Vedic mantras. |
| **16** | `gallery-karthigai-vilakku.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Deepam` | **1,008 Vilakku Pooja** — Devotees seated in temple corridors lighting traditional brass five-wick lamps during the sacred Karthigai month. |
| **17** | `gallery-annadhanam-seva.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Annadhanam` | **Sree Bathira Kaali Amman Kovil Annadhanam Seva Mandapam** — Devotees and visiting pilgrims seated in long rows being served piping hot sacred meals (sambar rice, payasam) on fresh green banana leaves. |
| **18** | `gallery-kumbhabhishekam.jpg` | **16:9** or **4:3** | `1200 × 750 px` | `Brahmotsavam` | **Maha Kumbhabhishekam Sanctum Tower** — Priests pouring consecrated holy water from gold/copper kalasams atop the towering Rajagopuram with flower showers and aerial view of pilgrims. |

---

### 📥 Summary of File Checklist

```
apps/client/public/images/
├── temple-logo.png                    (1:1, 512x512)
├── default-temple-banner.jpg          (16:9, 1280x720)
├── temple-upi-qr.png                  (1:1, 800x800)
├── sample-avatar.jpg                  (1:1, 400x400)
├── default-avatar.png                 (1:1, 256x256)
├── sample-upi-receipt.jpg             (9:16, 1080x1920)
├── event-shivaratri.jpg               (16:9, 1200x675)
├── event-karthigai.jpg                (16:9, 1200x675)
├── event-pradosham.jpg                (16:9, 1200x675)
├── event-deepavali.jpg                (16:9, 1200x675)
├── gallery-chithirai-ther.jpg         (16:9, 1200x750)
├── gallery-navaratri-alankaram.jpg    (16:9, 1200x750)
├── gallery-aadi-paalkudam.jpg         (16:9, 1200x750)
├── gallery-milk-abhishekam.jpg        (16:9, 1200x750)
├── gallery-shivaratri-aarti.jpg       (16:9, 1200x750)
├── gallery-karthigai-vilakku.jpg      (16:9, 1200x750)
├── gallery-annadhanam-seva.jpg        (16:9, 1200x750)
└── gallery-kumbhabhishekam.jpg        (16:9, 1200x750)
```
