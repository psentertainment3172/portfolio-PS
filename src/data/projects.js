// ===== PROJECTS: add, edit or delete objects. `category` must match a key in siteConfig.categories. =====
// thumbnail: image path. video: optional mp4 path ("" = none). featured: true = shown in Category Showcase. wide: true = bigger grid tile.
const projects = [
  {title:"Cinematic Showreel",category:"Video Editing",year:"2026",thumbnail:"/assets/projects/p1.svg",video:"",description:"A cinematic video editing project cutting my best work into one sequence.",software:["Premiere Pro","After Effects"],featured:true,wide:true},
  {title:"Street Food Commercial",category:"Video Editing",year:"2026",thumbnail:"/assets/projects/p2.svg",video:"",description:"A 30-second ad with fast rhythm cuts and graded close-ups.",software:["Premiere Pro","DaVinci Resolve"]},
  {title:"Travel Reel",category:"Video Editing",year:"2025",thumbnail:"/assets/projects/p3.svg",video:"",description:"A vertical short-form travel reel edited to the beat.",software:["Premiere Pro"]},
  {title:"Kinetic Type Intro",category:"Motion Graphics",year:"2026",thumbnail:"/assets/projects/p4.svg",video:"",description:"Animated typography title sequence for a YouTube channel.",software:["After Effects","Illustrator"],featured:true},
  {title:"Logo Reveal Pack",category:"Motion Graphics",year:"2025",thumbnail:"/assets/projects/p5.svg",video:"",description:"Five logo animations built from one reusable template.",software:["After Effects"],wide:true},
  {title:"Product Shot Compositing",category:"VFX",year:"2026",thumbnail:"/assets/projects/p6.svg",video:"",description:"CG product integrated into live footage with tracking and lighting match.",software:["Nuke","Blender"],featured:true},
  {title:"Green Screen Roto Study",category:"VFX",year:"2025",thumbnail:"/assets/projects/p7.svg",video:"",description:"Clean keying and rotoscoping on difficult hair and motion blur.",software:["After Effects","DaVinci Resolve"]},
  {title:"Night Drive Score",category:"Music",year:"2026",thumbnail:"/assets/projects/p8.svg",video:"",description:"An original synth score written and mixed for a short film.",software:["FL Studio"],featured:true},
  {title:"Hard-Surface Robot",category:"3D Modeling",year:"2026",thumbnail:"/assets/projects/p9.svg",video:"",description:"A hard-surface robot model, textured and rendered with studio lighting.",software:["Maya","Blender"],featured:true},
  {title:"Product Render Set",category:"3D Modeling",year:"2025",thumbnail:"/assets/projects/p10.svg",video:"",description:"Product models with materials and a clean turntable render.",software:["Blender","Photoshop"]},
];
export default projects;
