/*
 * Skill Ventures — single source of truth for the landing page.
 *
 * To add an organization: append one object to `orgs`. The showcase, hero
 * strands, ecosystem map, navigation chips and footer all render from it.
 *
 * Pipeline stage
 *   service  the label under the column in the strip below the columns
 *   art      which line-art animation the stage shows (see assets/js/pipeline.js)
 *   readout  the small status chip in the stage's top-right corner
 *
 * Brand colours
 *   color   primary brand colour (sampled from the organization's own logo)
 *   accent  lighter tint used for text and thin lines on the dark background
 *   deep    dark tone used for the panel's background atmosphere
 *   ink     text colour that sits on top of `color` (buttons, tags)
 *   Colours are taken from each organization's logo or website theme.
 */
window.SV = {
  group: {
    name: "Skill Ventures",
    color: "#b77cdb",
    email: "support@skill.ventures",
    url: "https://skill.ventures/",
    social: [
      { label: "LinkedIn", url: "https://www.linkedin.com/company/skill-ventures/" },
      { label: "Instagram", url: "https://www.instagram.com/skillventures.sv" },
      { label: "Facebook", url: "https://www.facebook.com/skillventures.sv" }
    ]
  },

  disciplines: [
    { id: "creative", label: "Creative production" },
    { id: "visual", label: "Visualization" },
    { id: "tech", label: "Technology" },
    { id: "growth", label: "Digital growth" }
  ],

  orgs: [
    {
      id: "skill-graphics",
      service: "Image Editing",
      art: "graphics",
      readout: "skillgraphics.biz",
      name: "Skill Graphics",
      short: "Graphics",
      url: "https://skillgraphics.biz/",
      domain: "skillgraphics.biz",
      discipline: "creative",
      statement: "Image and video post-production, with AI-powered creative production built in.",
      services: ["Image Editing", "Video Editing"],
      logo: "logos/skill-graphics.png",
      logoH: 54,
      color: "#783293", accent: "#c58be0", deep: "#1d0d26", ink: "#ffffff",
      media: [
        { type: "image", src: "samples/s_tryon_m.jpg", ratio: "480/596", alt: "On-model fashion image produced by Skill Graphics" },
        { type: "image", src: "samples/s_fix.jpg", ratio: "480/597", alt: "Retouched product image of a leather bag" }
      ]
    },
    {
      id: "skill-videos",
      service: "Video Editing",
      art: "videos",
      readout: "skillvideos.biz",
      name: "Skill Videos",
      short: "Videos",
      url: "https://www.skillvideos.biz/",
      domain: "skillvideos.biz",
      discipline: "creative",
      statement: "Video production, editing and motion — from raw footage to ready-to-publish.",
      services: ["Video Editing", "Post-Production"],
      logo: "logos/skill-videos.png",
      logoH: 76,
      color: "#d0de41", accent: "#dfe96f", deep: "#1c1f08", ink: "#14160a",
      media: [
        { type: "video", src: "samples/vid_event.mp4", poster: "samples/vid_event.jpg", ratio: "9/16", alt: "Event film sample by Skill Videos" },
        { type: "video", src: "samples/vid_reels.mp4", poster: "samples/vid_reels.jpg", ratio: "9/16", alt: "Vertical reel sample by Skill Videos" }
      ]
    },
    {
      id: "mvrk",
      service: "Visual Effects",
      art: "mvrk",
      readout: "mvrk.tv",
      name: "MVRK Studios",
      short: "MVRK",
      url: "https://mvrk.tv/",
      domain: "mvrk.tv",
      discipline: "creative",
      statement: "Visual effects, motion graphics and creative production for screen.",
      services: ["Visual Effects", "Motion Graphics"],
      logo: "logos/mvrk.png",
      logoH: 64,
      color: "#d22538", accent: "#ff6b78", deep: "#27090d", ink: "#ffffff",
      media: [
        { type: "video", src: "samples/mv2_comp.mp4", poster: "samples/mv2_comp.jpg", ratio: "4/5", alt: "Compositing breakdown by MVRK Studios" },
        { type: "video", src: "samples/mv2_roto.mp4", poster: "samples/mv2_roto.jpg", ratio: "4/5", alt: "Rotoscoping breakdown by MVRK Studios" }
      ]
    },
    {
      id: "auleek",
      service: "Visualization",
      art: "auleek",
      readout: "auleek.com",
      name: "AULEEK",
      short: "AULEEK",
      url: "https://auleek.com/",
      domain: "auleek.com",
      discipline: "visual",
      statement: "Architectural and product visualization, rendered before anything is built.",
      services: ["Architectural & Product Visualization", "Data Analytics & Visualization"],
      logo: "logos/auleek.png",
      logoH: 58,
      /* auleek.com theme: primary #fff, secondary #000; logo is black and white. */
      color: "#f2f2f2", accent: "#ffffff", deep: "#141414", ink: "#000000",
      media: [
        { type: "image", src: "samples/al_viz.jpg", ratio: "480/600", alt: "Architectural visualization of a residential tower by AULEEK" },
        { type: "video", src: "samples/al_anim.mp4", poster: "samples/al_anim.jpg", ratio: "4/5", alt: "3D animation sample by AULEEK" }
      ]
    },
    {
      id: "v2",
      service: "Software",
      art: "v2",
      readout: "v2.ltd",
      name: "V2 Technologies",
      short: "V2",
      url: "https://v2.ltd/",
      domain: "v2.ltd",
      discipline: "tech",
      statement: "Customized software, and data turned into something teams can read.",
      services: ["Customized Software Development", "Data Analytics & Visualization"],
      logo: "logos/v2.png",
      logoH: 68,
      color: "#0d7fa4", accent: "#4fc3e8", deep: "#061c25", ink: "#ffffff",
      media: [
        { type: "video", src: "samples/v2_flow.mp4", poster: "samples/v2_flow.jpg", ratio: "4/5", alt: "Workflow automation interface by V2 Technologies" },
        { type: "video", src: "samples/v2_ai.mp4", poster: "samples/v2_ai.jpg", ratio: "4/5", alt: "AI product interface by V2 Technologies" }
      ]
    },
    {
      id: "plus",
      service: "Digital Marketing",
      art: "plus",
      readout: "plusonlinemarketing.com",
      name: "Plus Online Marketing",
      short: "Plus",
      url: "https://plusonlinemarketing.com/",
      domain: "plusonlinemarketing.com",
      discipline: "growth",
      statement: "Search, content, websites and performance marketing that compound.",
      services: ["Search Engine Optimization", "Content Marketing", "Website Design & Development", "Performance Marketing"],
      logo: "logos/plus.png",
      logoH: 46,
      color: "#01b14e", accent: "#4ee08a", deep: "#04200f", ink: "#03170b",
      media: [
        { type: "video", src: "samples/pl_ads.mp4", poster: "samples/pl_ads.jpg", ratio: "4/5", alt: "Ad creative variations by Plus Online Marketing" },
        { type: "video", src: "samples/pl_ugc.mp4", poster: "samples/pl_ugc.jpg", ratio: "4/5", alt: "Creator-style ad by Plus Online Marketing" }
      ]
    }
  ],

  /* Where two organizations' published services overlap. Not a workflow. */
  links: [
    { a: "skill-graphics", b: "skill-videos", label: "Video editing" },
    { a: "skill-videos", b: "mvrk", label: "Motion" },
    { a: "mvrk", b: "auleek", label: "CGI & 3D" },
    { a: "auleek", b: "v2", label: "Visualization" },
    { a: "v2", b: "plus", label: "Web development" },
    { a: "plus", b: "skill-graphics", label: "Campaign content" }
  ],

  /* x / y are percentages on assets/img/world-dots.png */
  locations: [
    { city: "Dhaka", country: "Bangladesh", code: "DAC", tz: "Asia/Dhaka", x: 73.9, y: 40.2,
      address: ["House #112, Road #06", "Mohakhali DOHS", "Dhaka, Bangladesh"] },
    { city: "Singapore", country: "Singapore", code: "SIN", tz: "Asia/Singapore", x: 78.5, y: 54.6,
      address: ["151 Chin Swee Road", "#02-24 Manhattan House", "Singapore 169876"] },
    { city: "Sharjah", country: "United Arab Emirates", code: "SHJ", tz: "Asia/Dubai", x: 64.0, y: 41.0,
      address: ["Business Center", "Sharjah Publishing City Free Zone", "United Arab Emirates"] },
    { city: "New York", country: "United States", code: "NYC", tz: "America/New_York", x: 28.9, y: 27.4,
      address: ["2248 Broadway, #1619", "New York, NY 10024", "United States"] }
  ]
};
