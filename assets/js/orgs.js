/*
 * Skill Ventures — single source of truth for the landing page.
 *
 * To add an organization: append one object to `orgs`. The showcase, hero
 * strands, ecosystem map, navigation chips and footer all render from it.
 *
 * Pipeline stage
 *   service  the headline a closed column leads with (wording from the current site)
 *   bg       the clip that runs behind the closed column
 *   crop     "t" or "tb": hide labels burned into the top (and progress bars at the bottom) of a clip
 *   line, svc, stats, work  what the open column shows (taken from the galaxy version)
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
      { label: "Facebook", url: "https://www.facebook.com/skillventures.sv" },
      { label: "WhatsApp", url: "https://wa.me/8801723099983" }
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
      service: "Image & Video Editing",
      /* box content, as articulated in the galaxy (Universe) version */
      line: "A global, AI-powered image production company helping brands, retailers, agencies and studios scale visual content.",
      svc: ["Image Post-Production", "AI Generation", "AI Fixing", "Virtual Try-On"],
      stats: [["10,000+", "images per day"], ["3M+", "images per year"], ["1,000+", "creative professionals"]],
      work: [{"src": "samples/s_ghost_m.jpg", "after": "samples/s_ghost.jpg", "cap": "Ghost Mannequin"}, {"src": "samples/s_ret_raw.jpg", "after": "samples/s_ret_fin.jpg", "cap": "On-Model Retouch"}, {"src": "samples/s_fix_a.jpg", "after": "samples/s_fix.jpg", "cap": "AI Fixing"}, {"src": "samples/s_tryon_g.jpg", "after": "samples/s_tryon_m.jpg", "cap": "AI Gen & Virtual Try-On"}],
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
      bg: "samples/vid_event.mp4",
      service: "Video Editing & Post-Production",
      /* box content, as articulated in the galaxy (Universe) version */
      line: "Video editing for social media, podcasts, events, brand campaigns, commercials and corporate content, so brands and agencies scale their video output without scaling their in-house team.",
      svc: ["Video Editing", "Color Grading", "Audio & Sound Design", "Motion Graphics & AI"],
      stats: [["Ratio", "any: 16:9 · 9:16 · 1:1 · 4:5"], ["4", "global studios"], ["Free", "test cut"]],
      work: [{"src": "samples/vid_reels.jpg", "mp4": "samples/vid_reels.mp4", "cap": "Reels"}, {"src": "samples/vid_re.jpg", "mp4": "samples/vid_re.mp4", "cap": "Real Estate"}, {"src": "samples/vid_comm.jpg", "mp4": "samples/vid_comm.mp4", "cap": "Commercial"}, {"src": "samples/vid_event.jpg", "mp4": "samples/vid_event.mp4", "cap": "Event"}],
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
      bg: "samples/mv2_comp.mp4",
      service: "Visual Effects & Motion Graphics",
      /* box content, as articulated in the galaxy (Universe) version */
      line: "A VFX studio delivering invisible effects for film, episodic, commercials and music videos, with work on titles like The Gentlemen, Gangs of London and Death in Paradise.",
      svc: ["Compositing", "Match Move", "Clean-up", "Rotoscope"],
      stats: [["Amazon", "certified vendor"], ["Disney", "trusted partner"], ["Netflix", "BBC · Sky · ITV credits"]],
      work: [{"src": "samples/mv2_comp.jpg", "mp4": "samples/mv2_comp.mp4", "crop": "tb", "cap": "Compositing"}, {"src": "samples/mv2_mm.jpg", "mp4": "samples/mv2_mm.mp4", "crop": "tb", "cap": "Match Move"}, {"src": "samples/mv2_clean.jpg", "mp4": "samples/mv2_clean.mp4", "crop": "tb", "cap": "Clean-up"}, {"src": "samples/mv2_roto.jpg", "mp4": "samples/mv2_roto.mp4", "crop": "tb", "cap": "Rotoscope"}],
      art: "mvrk",
      readout: "mvrk.tv",
      name: "MVRK Studios",
      short: "MVRK",
      url: "https://mvrk.tv/vfx",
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
      bg: "samples/al_anim.mp4",
      service: "Architectural & Product Visualization",
      /* box content, as articulated in the galaxy (Universe) version */
      line: "A 3D art outsourcing studio specialising in character animation and hard-surface game assets, building real-time visuals in Unreal Engine and Unity since 2015.",
      svc: ["Game Asset Modeling", "3D Character Animation", "Rigging & Mocap Cleanup", "Architectural Visualization"],
      stats: [["2015", "founded"], ["20", "3D animators"], ["Tesla Note", "anime on Amazon Prime"]],
      work: [{"src": "samples/al_game.jpg", "mp4": "samples/al_game.mp4", "cap": "Game Assets"}, {"src": "samples/al_anim.jpg", "mp4": "samples/al_anim.mp4", "cap": "3D Animation"}, {"src": "samples/al_rig.jpg", "mp4": "samples/al_rig.mp4", "cap": "Character Rigging"}, {"src": "samples/al_viz.jpg", "cap": "Architectural Visualization"}],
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
      bg: "samples/v2_flow.mp4",
      service: "Customized Software Development",
      /* box content, as articulated in the galaxy (Universe) version */
      line: "Manual, paper-based workflows become apps, automation and AI, live today for teams at BAT Bangladesh, Unilever, Grameenphone, Robi and City Bank.",
      svc: ["CRM and workflow automation", "Recruitment automation", "AI services for telcos", "Custom software and AI"],
      stats: [["158,000+", "AI verifications"], ["1,284", "fakes caught"], ["4", "live products"]],
      work: [{"src": "samples/v2_flow.jpg", "mp4": "samples/v2_flow.mp4", "cap": "Workflow Automation"}, {"src": "samples/v2_ai.jpg", "mp4": "samples/v2_ai.mp4", "cap": "EveryAI"}, {"src": "samples/v2_hire.jpg", "mp4": "samples/v2_hire.mp4", "cap": "Recruitment Automation"}, {"src": "samples/v2_fake.jpg", "mp4": "samples/v2_fake.mp4", "cap": "Counterfeit Detection AI"}],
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
      bg: "samples/pl_ads.mp4",
      service: "Search, Content & Performance Marketing",
      /* box content, as articulated in the galaxy (Universe) version */
      line: "Your extended team for paid-ads groundwork. Plus builds and scales ad creative, sources and manages UGC creators, and runs the ad-account chores, at about 70% of the cost of hiring in-house.",
      svc: ["Ad Creative Support: new concepts and winning-ad variations", "UGC Management: creator sourcing, deals and briefs", "Paid Ad Operations: uploads, naming, pixels and A/B tests"],
      stats: [["70%", "more affordable than in-house"], ["7 days", "to your first batch"], ["5,000+", "performance creatives"]],
      work: [{"src": "samples/pl_ads.jpg", "mp4": "samples/pl_ads.mp4", "crop": "t", "cap": "Ad Creative Variations"}, {"src": "samples/pl_ugc.jpg", "mp4": "samples/pl_ugc.mp4", "crop": "t", "cap": "UGC Creators"}, {"src": "samples/pl_ops.jpg", "mp4": "samples/pl_ops.mp4", "cap": "Paid Ad Operations"}, {"src": "samples/pl_hours.jpg", "mp4": "samples/pl_hours.mp4", "cap": "Hours Saved"}],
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
