export const channel = 'https://www.youtube.com/@Evwithyogesh';
export const instagram = 'https://www.instagram.com/evwithyogesh/';
export const subscribe = 'https://urlgeni.us/youtube/channel/uEQ_cy';
export const links = [['Home','/'],['Calculator','/calculator/'],['Videos / Shorts','/videos/'],['EV Buying Checklist','/checklist/'],['About Me','/about/']];
export const checklist = [
  ['Verify the battery health report', 'Ask for a dated OEM diagnostic or a compatible OBD state-of-health reading for the specific vehicle.'],
  ['Check battery warranty', 'Confirm remaining years and kilometres, coverage limits, and whether ownership transfer is allowed.'],
  ['Inspect the underbody', 'Have a qualified technician inspect the battery enclosure for dents, scrapes, corrosion or repairs.'],
  ['Review service records', 'Match VIN, odometer and invoices. Ask about recalls, repairs and pending software updates.'],
  ['Test AC charging', 'Connect the included charger or a compatible AC unit and confirm the car starts and sustains charging.'],
  ['Test DC charging', 'Check connector compatibility and look for faults during a public fast-charge session.'],
  ['Drive your usual route', 'Observe Wh/km and state-of-charge change in realistic traffic with climate control on.'],
  ['Inspect tyres and alignment', 'Check tread, sidewalls, tyre age and uneven wear. Include replacement costs in your budget.'],
  ['Check braking and regeneration', 'Confirm consistent braking and that regeneration settings work during the test drive.'],
  ['Test climate and electronics', 'Run AC, cameras, sensors, lights, infotainment, windows and both keys.'],
  ['Check the 12 V battery', 'Ask for a recent health check and confirm replacement history on used cars.'],
  ['Confirm home charging feasibility', 'Get a qualified installer to check wiring, earthing, parking access and the installation quote.'],
  ['Get an itemised on-road quote', 'Compare insurance, charger installation, accessories, financing and any recurring fees.'],
  ['Check documents and transfers', 'Match VIN on the car and documents, then confirm registration, insurance and app account transfer.'],
  ['Complete PDI before acceptance', 'Record condition, included equipment and open issues in writing before signing delivery paperwork.']
];

export const brand = 'EV With Yogesh';
export const logo = {image:'/ev-with-yogesh-logo.webp',icon:'/ev-with-yogesh-icon.png'};
export const metadata = {
  title: brand+' | Real-World Indian EV Data',
  icons:{icon:logo.icon},
  description: 'Real-world EV reviews, range and savings calculators, and a free EV buying checklist.'
};
export const profiles = [
  {platform:'YouTube',url:channel,handle:'@Evwithyogesh',image:'/youtube-avatar.jpg'},
  {platform:'Instagram',url:instagram,handle:'@evwithyogesh',image:'/instagram-avatar.jpg'}
];
export const stats=[
  {value:'375K+',label:'Total Views',icon:'youtube',url:channel},
  {value:'102+',label:'Real-World Videos',icon:'play',url:'/videos/'},
  {value:'10,000+ km',label:'Personal EV Driven',icon:'distance'},
  {value:'100%',label:'Unbiased & Owner-Tested',icon:'verified'}
];
export const hero = {
  tag:'Real-World Indian EV Data',
  headline:['Real-World EV Reviews.','Real Ownership Data.','No Marketing Hype.'],
  description:'Tested on Indian roads in real heat & traffic. Dashboard readings, OBD battery health checks, and honest ownership costs.',
  image:'/xev.webp',alt:'Silver Mahindra XEV 9S driving on a tree-lined road',
  credit:'Mahindra XEV 9S · Photo by autoX',
  source:'https://www.autox.com/reviews/car-reviews/mahindra-xev-9s-first-drive-review-mass-appeal-122427/',
  telemetry:[['10,000+ km','Logged'],['Real Range','Tested'],['0%','Paid Bias']]
};
export const checklistPage={
  title:checklist.length+'-Point EV Buying Checklist',
  description:'Take this checklist to the showroom or use it during a used EV inspection.',
  banner:'Nayi ya used EV lene ja rahe ho? Showroom jaane se pehle yeh checklist zaroor check karein. Isme OBD SOH, PDI aur hidden costs cover kiye gaye hain.',
  url:'/checklist/',pdf:'/ev-buying-checklist.pdf',text:'/ev-buying-checklist.txt'
};
export const about={
  url:'/about/',
  pageTitle:'About Me',
  portrait:{image:'/yogesh-portrait.webp',alt:'Yogesh, founder of EV With Yogesh',width:854,height:1280},
  introduction:'I am Yogesh, Founder and Creator of EV With Yogesh.',
  story:[
    'I started this channel after noticing a major gap in the Indian EV space: most buyers are held back by fear, confusion, and half-truths. People worry that electric vehicles are too expensive, might break down mid-journey, suffer from poor resale value, or require costly battery replacements. At the same time, many existing EV owners lack clear guidance on how to drive and charge their vehicles properly to keep the battery healthy for 8 to 10 years.',
    'Instead of relying on company brochures or studio reviews, I document the unfiltered ground reality.',
    'As a daily EV owner driving my Mahindra XEV 9S across real Indian highways, dense city traffic, and peak summer heat—relying entirely on public charging infrastructure—I face the exact same charging hurdles, service realities, and range questions that you do.',
    "At EV With Yogesh, I don't ask you to take my word for it. Every review, range test, and battery guide is backed by unedited dashboard footage, live OBD diagnostics, and timestamped service bills—so you can verify the numbers yourself and make the right decision with complete confidence."
  ],
  title:'Why Trust Yogesh?',
  description:'Yogesh is an EV owner who shares hands-on testing and ownership data from Indian roads.',
  promises:['No paid promotion changes our verdict.','Every number comes from a real car on a real road.','If we don’t know it, we test it before answering.']
};
export const footer={
  labels:['Home','EV Calculators','Videos & Shorts Library','EV Buying Checklist','About Me'],
  bio:'India’s honest EV testing & ownership hub. Real dashboard numbers, battery engineering, and practical buying advice in simple language.',
  contact:'Confused between two EVs or worried about battery health? Drop your question for our next video.',
  copyright:'© 2026 EV With Yogesh. Drive Electric. Drive Smart. Drive With Real Data.'
};
export const media={
  embedBase:'https://www.youtube-nocookie.com/embed/',
  watchBase:'https://www.youtube.com/watch?v=',
  shortsBase:'https://www.youtube.com/shorts/',
  topics:['All topics','Range & efficiency','Charging & battery','Ownership & costs','Buying & comparisons','Reviews & features'],
  libraryFormats:[['all','All uploads'],['video','Long-form'],['short','Shorts']],
  featuredFormats:[['video','Long-Form Deep Dives'],['short','60-Sec Quick Shorts']]
};
export const outsideTab={target:'_blank',rel:'noopener noreferrer'};

export const questions = {
  url:'/ask/',
  title:'Ask Yogesh a Question',
  description:'Have a question about EV range, charging, battery health, or buying an EV? Send it to Yogesh.',
  delivery:{
    // Add the confirmed FormSubmit alias here to keep the recipient address out of the page source.
    recipient:process.env.NEXT_PUBLIC_DOUBT_FORM_RECIPIENT || '',
    endpoint:'https://formsubmit.co/',
    emailjs:{
      serviceId:process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
      templateId:process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
      publicKey:process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''
    },
    subject:'New EV question from EV With Yogesh'
  }
};
