// ===== SITE CONFIG: edit this one file to customize text, colors, links and categories. =====
// Images/videos live in /public/assets/... and are referenced as "/assets/...".
export default {
  name: "Your Name",                              // nav, footer, browser tab
  logo: "",                                       // e.g. "/assets/icons/logo.svg"; empty = name as text logo
  profileImage: "/assets/images/profile.svg",     // replace the file or change the path
  seoDescription: "Portfolio of a video editor, motion designer, VFX artist, music producer and 3D artist.",
  theme: {
    accent: "#C6FF00",                            // dark-mode accent color
    background: "#080808",                        // dark-mode background
    font: "'Bricolage Grotesque', system-ui, sans-serif", // also edit the <link> in index.html for a new Google font
  },
  hero: {
    line1: "CRAFTING VISUALS.", line2: "CREATING IMPACT.",
    subtitle: "Video Editor | Motion Designer | VFX Artist | 3D Artist",
    video: "",                                    // e.g. "/assets/videos/hero.mp4" (optional looping background)
    poster: "/assets/images/hero.svg",
    availability: "Available for new projects",
  },
  cta: "Let's Talk",
  nav: [{label:"Home",href:"#home"},{label:"Work",href:"#work"},{label:"About",href:"#about"},{label:"Services",href:"#services"},{label:"Contact",href:"#contact"}],
  email: "hello@example.com",
  // Optional: paste a Formspree (or similar) endpoint URL. Empty = form opens the visitor's email app instead.
  formEndpoint: "",
  socials: [
    {label:"Instagram",url:"https://instagram.com/yourhandle"},{label:"YouTube",url:"https://youtube.com/@yourhandle"},
    {label:"Behance",url:"https://behance.net/yourhandle"},{label:"LinkedIn",url:"https://linkedin.com/in/yourhandle"},
  ],
  // "key" must match the category used in data/projects.js.
  categories: [
    {key:"Video Editing",title:"Video Editing",blurb:"Cinematic edits, ads, YouTube videos, reels and short films, cut for story and rhythm."},
    {key:"Motion Graphics",title:"Motion Graphics",blurb:"Kinetic typography, logo animation, titles and transitions that move with purpose."},
    {key:"VFX",title:"Visual Effects",blurb:"Compositing, rotoscoping, tracking and CG integration that sit naturally in the shot."},
    {key:"Music",title:"Music & Sound Design",blurb:"Original music, sound effects, mixing and scores that carry the emotion of a scene."},
    {key:"3D Modeling",title:"3D Modeling",blurb:"Hard-surface and character models, texturing, lighting and renders."},
  ],
  about: {
    intro: "I am a visual storyteller passionate about transforming ideas into engaging visual experiences. From cinematic video editing to motion graphics, visual effects, sound design, and 3D modeling, I enjoy exploring every aspect of digital creativity.",
    philosophy: "Every frame should earn its place. I start from the feeling a piece should leave behind, then choose pacing, sound and imagery to deliver it.",
    approach: "I plan around the story first, build fast rough cuts to test it, then refine motion, color and sound until the details disappear into the whole.",
    experience: [
      {year:"2026",text:"Freelance video editor and motion designer (edit this)"},
      {year:"2025",text:"Award or festival selection (edit this)"},
      {year:"2024",text:"Started creating professional work across five disciplines (edit this)"},
    ],
  },
};
