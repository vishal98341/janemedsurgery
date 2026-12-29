/* JaneMED Surgical India: site data and page templates.
   Used by build.mjs to create every page, and by the browser for menus, chat and filters.
   Editable content (blog, gallery, surgeons, testimonials, founder) lives in /content and is edited at /admin. */
const WA = "https://wa.me/917900170669";
const WA_TXT = "+91 79001 70669";
const EMAIL = "info@janemedsurgical.com";

/* ================= DATA ================= */
const CATS = {
  ffs:{name:"Facial Feminisation", long:"Facial Feminisation Surgery", short:"FFS", img:"ffs.jpg", hero:"ffs-wide.jpg",
    blurb:"Forehead, nose, jaw, chin, cheeks and lips, planned as one face.",
    what:"Facial Feminisation Surgery (FFS) is a group of procedures that soften and reshape facial features usually read as masculine. Most patients combine several procedures, planned together so the result looks balanced rather than altered.",
    who:"Trans women and transfeminine people, and anyone seeking a softer facial balance. Your surgeon reviews photographs and, where needed, scans to decide which areas to address.",
    procs:["ffs-forehead","ffs-rhinoplasty","ffs-jaw","ffs-chin","ffs-cheeks","ffs-lips","ffs-eyelids","ffs-facelift","ffs-neck-lift","ffs-hairline"]},
  vaginoplasty:{name:"Vaginoplasty", long:"Vaginoplasty", short:"Vaginoplasty", img:"vagino.jpg", hero:"vagino.jpg",
    blurb:"Penile inversion, peritoneal pull-through, sigmoid colon and more.",
    what:"Vaginoplasty is gender-affirming genital surgery that creates a vulva and, in most techniques, a vaginal canal. Several techniques exist. They differ mainly in which tissue lines the canal, so the right one depends on your anatomy, goals and medical history.",
    who:"Trans women and transfeminine people who have decided on genital surgery. Readiness criteria, hormone history and any letters of support are discussed during your assessment.",
    procs:["vag-penile-inversion","vag-ppv","vag-hybrid-ppv","vag-sigmoid","vag-jejunum","vag-zero-depth"]},
  breast:{name:"Breast Surgery", long:"Breast Surgery", short:"Breast", img:"breast.jpg", hero:"breast.jpg",
    blurb:"Augmentation, uplift, reduction and reconstruction.",
    what:"Breast surgery changes the size, shape or position of the breasts. It includes gender-affirming augmentation as well as cosmetic and reconstructive procedures.",
    who:"Anyone considering breast augmentation, an uplift, a reduction or reconstruction. Implant type, size and placement are chosen with your surgeon.",
    procs:["breast-augmentation","breast-uplift","breast-reduction","breast-reconstruction"]},
  body:{name:"Body Contouring", long:"Body Contouring", short:"Body", img:"body.jpg", hero:"theatre-crop.jpg",
    blurb:"360° liposuction, tummy tuck, belt lipectomy, BBL, fat grafting, facelift and neck lift.",
    what:"Body contouring reshapes the waist, hips, abdomen, arms and buttocks through fat removal, fat transfer, skin tightening or implants. 360° liposuction is often part of other body procedures, such as a tummy tuck or belt lipectomy. For gender-affirming body feminisation, several procedures are often combined.",
    who:"Patients seeking a different body shape, or body feminisation alongside other gender-affirming care. A stable weight and good general health matter for safe results.",
    procs:["body-liposuction","body-tummy-tuck","body-belt-lipectomy","body-arm-lift","body-bbl","body-fat-grafting","body-butt-implants","body-hip-implants","ffs-facelift","ffs-neck-lift"]},
  hair:{name:"Hair Transplant", long:"Hair Transplant", short:"Hair", img:"hair.jpg", hero:"hair-team.jpg",
    blurb:"FUE and FUT methods, including hairline restoration.",
    what:"Hair transplant moves hair follicles from a dense donor area to thinning areas or to a new hairline. JaneMED offers both FUE and FUT methods.",
    who:"Patients with hair loss, or those lowering and rounding the hairline as part of facial feminisation.",
    procs:["hair-fue","hair-fut","ffs-hairline"]}
};
const CAT_ORDER = ["ffs","vaginoplasty","breast","body","hair"];

/* Procedure / technique pages (template B) */
const PROCS = {
 "ffs-forehead":{cat:"ffs",name:"Forehead Contouring",short:"Brow ridge reduction and brow shaping.",
  suit:"Often considered when a prominent brow ridge or forehead is a main reason the face reads as masculine. Many patients combine it with a brow lift or hairline advancement.",
  how:"The surgeon works through an incision along the hairline or across the scalp. Where the bone is thick, the brow ridge is smoothed down. Where the frontal sinus sits behind it, the front wall of the sinus may be removed, reshaped and set back in a better position. The brows can be lifted at the same time.",
  rec:"Swelling and bruising around the eyes are common for the first week or two. Numbness of the scalp is expected and usually improves over months. Your plan states how long you stay in Mumbai before you are cleared to fly.",
  risk:"Numbness, a visible scar, hair thinning along the incision, asymmetry and, rarely, sinus problems.",
  q:"Will my frontal sinus need to be reconstructed, and how do you assess that?"},
 "ffs-rhinoplasty":{cat:"ffs",name:"Rhinoplasty",short:"Reshaping the nose to suit a softer face.",
  suit:"For patients who want a smaller or more refined nose. In FFS, the nose is usually planned together with the forehead so the two balance.",
  how:"The surgeon reshapes bone and cartilage, either through incisions inside the nose (closed) or with a small incision across the skin between the nostrils (open). A hump can be reduced, the tip refined and the angle between nose and lip adjusted.",
  rec:"A splint is usually worn for about a week. Most visible swelling settles within weeks, though the tip can take many months to reach its final shape.",
  risk:"Changes in breathing, asymmetry, prolonged swelling and, in some cases, the need for a revision.",
  q:"How will you balance the nose with the rest of my facial plan?"},
 "ffs-jaw":{cat:"ffs",name:"Jaw Contouring",short:"Narrowing and softening the lower jaw.",
  suit:"For a wide or angular jawline. Often combined with chin surgery so the whole lower face is shaped together.",
  how:"Through incisions inside the mouth, the surgeon reduces the angle and outer surface of the lower jaw. Where a large chewing muscle adds width, it may also be reduced. There are usually no visible scars.",
  rec:"Swelling in the lower face can be significant for the first few weeks. A soft diet is usually advised at first.",
  risk:"Numbness of the lower lip and chin, asymmetry and infection.",
  q:"How much width can safely be reduced in my case?"},
 "ffs-chin":{cat:"ffs",name:"Chin Surgery",short:"Reshaping the height, width and projection of the chin.",
  suit:"For a chin that is tall, wide or square. It can also bring a chin forward or back to balance the profile.",
  how:"Through an incision inside the lower lip, the chin bone is either reshaped directly or cut and repositioned (a sliding genioplasty) and fixed with small plates. Implants are an option when more projection is needed.",
  rec:"Swelling and tightness for the first weeks, with a soft diet at first.",
  risk:"Numbness of the lip and chin, asymmetry and, with implants, the risk of shift or infection.",
  q:"Do you recommend reshaping the bone or using an implant for me, and why?"},
 "ffs-cheeks":{cat:"ffs",name:"Cheek Augmentation & Reduction",short:"Implants, fat grafting, cheek reduction and buccal fat removal.",
  suit:"For patients wanting fuller, higher cheekbones, or a slimmer lower cheek. The right option depends on your bone structure and soft tissue.",
  how:"Fullness can be added with implants placed through small incisions inside the mouth, or with your own fat (fat grafting). A slimmer lower face may involve buccal fat removal or, where the cheekbones are wide, cheek reduction.",
  rec:"Swelling usually settles over a few weeks. Some grafted fat is naturally reabsorbed, which your surgeon plans for.",
  risk:"Asymmetry, implant shift or infection, and over-hollowing if too much buccal fat is removed.",
  q:"Is my cheek shape better suited to implants, fat grafting or reduction?"},
 "ffs-lips":{cat:"ffs",name:"Lip Contouring",short:"Lip lift and lip augmentation.",
  suit:"For a long space between the nose and upper lip, or thin lips. A shorter upper lip and more visible lip is often read as more feminine.",
  how:"An upper lip lift removes a small strip of skin just under the nose, shortening the upper lip and turning it slightly out. Volume can be added with fat grafting or other methods discussed with your surgeon.",
  rec:"Swelling for one to two weeks. The scar under the nose fades over several months.",
  risk:"A visible scar, asymmetry and changes in lip movement.",
  q:"Where will the scar sit and how visible is it likely to be?"},
 "ffs-eyelids":{cat:"ffs",name:"Blepharoplasty",short:"Eyelid surgery to refresh and open the eyes.",
  suit:"For excess skin or fat on the upper or lower eyelids. Often combined with a brow lift or forehead contouring.",
  how:"Excess skin and fat are removed through incisions hidden in the natural crease of the upper lid, or just below the lashes or inside the lower lid.",
  rec:"Bruising and swelling for one to two weeks. Stitches are usually removed after about a week.",
  risk:"Dry or irritated eyes, temporary difficulty closing the eyes fully, and asymmetry.",
  q:"Should my eyelids be treated together with my brow?"},
 "ffs-facelift":{cat:"ffs",name:"Facelift",short:"Including the MACS lift and face rejuvenation.",
  suit:"For sagging in the lower face and jowls. A MACS lift is a shorter-scar facelift that may suit patients with milder changes.",
  how:"Through incisions in front of and behind the ears, the deeper tissues of the face are lifted and repositioned, and loose skin is removed. The approach depends on how much lift is needed.",
  rec:"Swelling and bruising for two to three weeks, with tightness that settles over the following months.",
  risk:"Bleeding under the skin, nerve injury that is usually temporary, scarring and changes to the hairline near the ears.",
  q:"Would a MACS lift or a fuller facelift suit me better?"},
 "ffs-neck-lift":{cat:"ffs",name:"Neck Lift",short:"Tightening loose skin and bands in the neck.",
  suit:"For loose neck skin, vertical neck bands or fullness under the chin. Often combined with a facelift.",
  how:"Through small incisions under the chin and behind the ears, the neck muscles are tightened, excess fat can be removed and loose skin is lifted.",
  rec:"A compression garment is often worn for the first days. Swelling and bruising usually settle over two to three weeks.",
  risk:"Bleeding under the skin, temporary numbness, nerve injury that is usually temporary, and scarring.",
  q:"Do I need a neck lift on its own, or together with a facelift?"},
 "ffs-hairline":{cat:"ffs",name:"Hairline Restoration",short:"Lowering and rounding the hairline.",
  suit:"For a high or receding hairline, or the M-shaped corners that are often read as masculine.",
  how:"The hairline can be moved forward surgically, often at the same time as forehead contouring, or reshaped with a hair transplant. Sometimes both are combined.",
  rec:"After surgical advancement, the incision heals over a few weeks. After a transplant, new hair grows over months, with the full result at around a year.",
  risk:"A visible scar, shock hair loss near the incision, and grafts that do not all grow.",
  q:"Is surgical advancement or a transplant better for my hairline?"},

 "vag-penile-inversion":{cat:"vaginoplasty",name:"Penile Inversion Vaginoplasty",short:"The most widely performed technique.",
  suit:"Often the first option considered when there is enough penile and scrotal skin to line the canal. Hair removal from the graft area is usually needed before surgery.",
  how:"Penile skin is used to line the vaginal canal, often with additional skin grafts from the scrotum. The clitoris is created from part of the glans with its nerve supply, and the labia from scrotal and penile skin.",
  rec:"Recovery includes an inpatient stay with a catheter, a period in Mumbai for reviews and wound care, and a lifelong dilation routine to maintain depth.",
  risk:"Wound healing problems, narrowing of the canal, urinary issues, changes in sensation and, rarely, a fistula between the vagina and rectum.",
  q:"Is there enough tissue for this technique in my case?"},
 "vag-ppv":{cat:"vaginoplasty",name:"Peritoneal Pull-Through Vaginoplasty",short:"Peritoneum lines the upper canal (PPV).",
  suit:"Often considered when there is limited penile or scrotal skin, for example after puberty blockers, or when a patient wants greater depth.",
  how:"The outer structures are created as in penile inversion. The difference is the lining of the canal: tissue from the peritoneum, the membrane lining the abdominal cavity, is brought down to line the upper part. This part of the operation is usually done through small keyhole incisions in the abdomen.",
  rec:"Recovery includes an inpatient stay, a period in Mumbai for reviews and wound care, and a lifelong dilation routine to maintain depth.",
  risk:"As well as the general risks of genital surgery, PPV involves keyhole access to the abdomen, which adds risks related to abdominal surgery.",
  q:"Why do you recommend PPV for me rather than another technique?"},
 "vag-hybrid-ppv":{cat:"vaginoplasty",name:"Hybrid PPV",short:"Skin and peritoneum combined.",
  suit:"Considered when skin alone may not give the depth wanted, but a full peritoneal lining is not needed.",
  how:"Penile and scrotal skin line the lower part of the canal and peritoneal flaps line the upper part. The keyhole abdominal step is similar to PPV.",
  rec:"Similar to PPV: an inpatient stay, a period in Mumbai and lifelong dilation.",
  risk:"Combines the risks of penile inversion with those of keyhole abdominal surgery.",
  q:"How do you decide how much skin and how much peritoneum to use?"},
 "vag-sigmoid":{cat:"vaginoplasty",name:"Sigmoid Colon Vaginoplasty",short:"A segment of colon lines the canal.",
  suit:"Often considered when there is little skin available, or as a revision after a previous vaginoplasty.",
  how:"A segment of the sigmoid colon, with its own blood supply, is moved to form the vaginal canal. This involves abdominal surgery, by keyhole or open approach. The lining produces its own moisture.",
  rec:"A longer hospital stay than skin-only techniques, as bowel surgery is involved. Dilation is still needed, though usually less intensively over time.",
  risk:"The risks of bowel surgery, mucus discharge, odour and, less commonly, prolapse.",
  q:"What does bowel surgery add to my recovery and risks?"},
 "vag-jejunum":{cat:"vaginoplasty",img:"hero-recovery.jpg",highlight:"JaneMED's team has successfully performed jejunum vaginoplasty, the first time this technique was performed in India.",name:"Jejunum Vaginoplasty",short:"A segment of small intestine lines the canal.",
  suit:"A less widely performed technique, considered in selected cases, for example where other tissue is not suitable.",
  how:"A segment of the jejunum (part of the small intestine) is moved with its blood supply to form the canal. Like sigmoid vaginoplasty, it involves abdominal surgery and creates a self-lubricating lining.",
  rec:"An inpatient stay similar to other bowel techniques, then reviews in Mumbai and a dilation routine.",
  risk:"The risks of bowel surgery, discharge and changes in the lining over time.",
  q:"How many jejunum vaginoplasties has the team performed, and with what outcomes?"},
 "vag-zero-depth":{cat:"vaginoplasty",name:"Zero-Depth Vaginoplasty",short:"Vulvoplasty without a canal.",
  suit:"For patients who do not want a vaginal canal, or for whom a canal is not advisable for health reasons.",
  how:"The vulva, labia and clitoris are created without a vaginal canal. The operation is shorter and there is no dilation afterwards.",
  rec:"Usually a shorter recovery than full-depth techniques, with no lifelong dilation.",
  risk:"Wound healing problems, urinary issues and changes in sensation. Adding depth later is possible but more complex.",
  q:"If I want depth in future, what would that involve?"},

 "breast-augmentation":{cat:"breast",name:"Breast Augmentation",short:"Implants or fat transfer to add volume.",
  suit:"For patients wanting larger or fuller breasts, including as part of gender affirmation. Where relevant, surgeons often recommend a period of hormone therapy first, so natural development is taken into account.",
  how:"Implants are placed through an incision under the breast fold, around the areola or in the armpit, either above or below the chest muscle. Fat transfer is an option for a smaller increase.",
  rec:"A support bra is worn for several weeks, and heavy lifting is avoided while you heal.",
  risk:"Hardening around the implant (capsular contracture), rupture, changes in nipple sensation, and the possibility of future surgery, as implants are not lifetime devices.",
  q:"Which implant size, type and placement suit my chest?"},
 "breast-uplift":{cat:"breast",name:"Breast Uplift",short:"Mastopexy to lift and reshape.",
  suit:"For breasts that have dropped, or nipples that point downward. It can be combined with implants to add volume.",
  how:"Skin is removed and the breast tissue reshaped, with the nipple moved higher. Scars run around the areola and sometimes down to, and along, the breast fold.",
  rec:"A support bra for several weeks. Scars fade gradually over many months.",
  risk:"Scarring, changes in nipple sensation and asymmetry.",
  q:"Do I need an implant as well as a lift?"},
 "breast-reduction":{cat:"breast",name:"Breast Reduction",short:"Removing tissue for a smaller, lighter breast.",
  suit:"For large breasts that cause discomfort, such as neck or back pain, or that feel out of proportion.",
  how:"Breast tissue, fat and skin are removed and the breast is reshaped, with the nipple moved higher.",
  rec:"A support bra for several weeks. Most people return to light activity within a couple of weeks.",
  risk:"Scarring, changes in nipple sensation, asymmetry and possible effects on breastfeeding.",
  q:"How small can I safely go?"},
 "breast-reconstruction":{cat:"breast",name:"Breast Reconstruction",short:"Rebuilding the breast after surgery or for congenital differences.",
  suit:"After mastectomy, or for differences such as underdeveloped or uneven breasts.",
  how:"Reconstruction can use implants, your own tissue moved from another area, or both. It is often done in stages.",
  rec:"Depends on the method. Using your own tissue usually means a longer recovery than implants alone.",
  risk:"Infection, implant problems, and healing issues at both the breast and any donor area.",
  q:"Which reconstruction method suits my situation, and how many stages will it take?"},

 "body-liposuction":{cat:"body",name:"360° Liposuction",short:"Circumferential liposuction, also part of tummy tuck and belt lipectomy.",
  suit:"For stubborn fat that does not respond to diet and exercise. It is a shaping procedure, not a weight-loss treatment. 360° liposuction is also commonly combined with other body procedures, such as a tummy tuck or belt lipectomy.",
  how:"Fat is removed through small incisions using thin tubes. 360° liposuction treats the abdomen, flanks and back together to define the waist from every angle. The fat removed can be used for fat grafting or a Brazilian butt lift.",
  rec:"A compression garment is worn for several weeks. Swelling settles gradually, and the final shape shows after a few months.",
  risk:"Uneven contours, fluid collections, numbness and, rarely, blood clots.",
  q:"Should my liposuction be combined with a tummy tuck or other procedure?"},
 "body-tummy-tuck":{cat:"body",name:"Tummy Tuck",short:"Abdominoplasty with muscle repair.",
  suit:"For loose skin on the abdomen, often after pregnancy or weight loss, and for separated stomach muscles.",
  how:"Excess skin and fat are removed through a low incision across the abdomen and, where needed, the muscles are repaired. An extended tummy tuck continues the incision around the flanks.",
  rec:"You walk slightly bent at first. Drains and a compression garment are common. Lifting is limited for several weeks.",
  risk:"Fluid collections, wound healing problems (higher in smokers), a long scar and blood clots.",
  q:"Do I need muscle repair or an extended tummy tuck?"},
 "body-belt-lipectomy":{cat:"body",name:"Belt Lipectomy",short:"Removing loose skin around the whole waist.",
  suit:"Usually after major weight loss, when loose skin hangs around the abdomen, flanks and back.",
  how:"Skin and fat are removed in a band around the body, which also lifts the buttocks and outer thighs.",
  rec:"A longer recovery than a tummy tuck, with drains, a compression garment and limited activity for several weeks.",
  risk:"Wound healing problems, fluid collections, a long scar and blood clots.",
  q:"Is my weight stable enough for this surgery now?"},
 "body-bbl":{cat:"body",name:"Brazilian Butt Lift",short:"Your own fat, moved to the buttocks and hips (BBL).",
  suit:"For more volume and curve in the buttocks and hips, for patients with enough fat to harvest. Often part of body feminisation.",
  how:"Fat is removed by liposuction, prepared and injected into the buttocks and hips. Safety guidance is to inject only into the layer above the muscle, which reduces the risk of a serious complication called fat embolism.",
  rec:"Sitting directly on the buttocks is limited for a period, and a compression garment is worn. Some of the grafted fat is naturally reabsorbed.",
  risk:"Fat embolism (rare but serious), uneven results, fat loss over time and the risks of liposuction.",
  q:"How do you make sure fat is injected only above the muscle?"},
 "body-arm-lift":{cat:"body",name:"Arm Lift",short:"Brachioplasty to remove loose upper-arm skin.",
  suit:"For loose skin and fat on the upper arms, often after weight loss or with age.",
  how:"Excess skin and fat are removed through an incision along the inner arm, and the remaining skin is tightened. Liposuction may be added to refine the shape.",
  rec:"Compression sleeves are worn for several weeks, and heavy lifting is avoided while you heal.",
  risk:"A visible scar along the inner arm, swelling, wound healing problems and changes in skin sensation.",
  q:"Where will my scar sit, and how visible is it likely to be?"},
 "body-fat-grafting":{cat:"body",name:"Fat Grafting",short:"Your own fat, moved to add volume where you want it.",
  suit:"For patients who want to add volume to the face, breasts, hips or buttocks using their own tissue instead of implants.",
  how:"Fat is removed by liposuction, purified and injected in small amounts into the area being treated. It is often combined with 360° liposuction, so the same procedure slims one area and adds shape to another.",
  rec:"Swelling settles over a few weeks. Some of the grafted fat is naturally reabsorbed, so more than one session is sometimes needed.",
  risk:"Loss of some grafted fat, lumps or small cysts, asymmetry and the risks of liposuction.",
  q:"How much of the grafted fat is likely to stay in my case?"},
 "body-butt-implants":{cat:"body",name:"Butt Implants",short:"Silicone implants for buttock shape.",
  suit:"For patients who want more buttock volume but do not have enough fat for a BBL.",
  how:"Soft silicone implants are placed within or under the buttock muscle through an incision hidden in the crease between the buttocks.",
  rec:"Sitting and some movements are limited for several weeks while you heal.",
  risk:"Infection, wound separation, implant shift and discomfort when sitting.",
  q:"Would implants, fat or a combination suit me best?"},
 "body-hip-implants":{cat:"body",name:"Hip Implants",short:"Customised and 3-D designed implants for the hip line.",
  suit:"For patients who want a wider hip line, particularly where fat grafting alone cannot give the shape they want.",
  how:"Implants, including customised and 3-D designed options, are placed at the side of the hips through small incisions. They can be combined with fat grafting to blend the contour.",
  rec:"A compression garment and limited activity for several weeks.",
  risk:"Infection, implant shift, visible implant edges and fluid collections.",
  q:"What are the long-term considerations with hip implants?"},

 "hair-fue":{cat:"hair",name:"FUE Hair Transplant",short:"Follicular unit extraction.",
  suit:"For hair loss or hairline reshaping, for patients with a good donor area at the back and sides of the head.",
  how:"Individual follicles are removed one by one from the donor area with a tiny punch and placed into small openings in the area being treated. It leaves very small dot scars rather than a line.",
  rec:"Small scabs fall away within about two weeks. Transplanted hairs usually shed, then new growth starts after a few months, with the full result at around a year.",
  risk:"Grafts that do not all grow, temporary shedding of existing hair, and visible thinning of the donor area if over-harvested.",
  q:"How many grafts do I need, and can my donor area supply them?"},
 "hair-fut":{cat:"hair",name:"FUT Hair Transplant",short:"Follicular unit transplantation, the strip method.",
  suit:"For patients who need many grafts in one session, or who prefer not to shave the donor area.",
  how:"A thin strip of scalp is removed from the back of the head and divided into grafts under magnification. The donor area is closed, leaving a fine linear scar hidden by surrounding hair.",
  rec:"The donor area heals over a couple of weeks. Growth follows the same pattern as FUE, with the full result at around a year.",
  risk:"A linear scar, tightness or numbness at the donor site, and grafts that do not all grow.",
  q:"Is FUT or FUE better for my hair type and goals?"}
};
const PROC_ALIAS = {ppv:"vag-ppv","ffs-face-neck":"ffs-facelift"};

const COUNTRIES = {
  australia:{name:"Australia",tz:"Sydney and Melbourne are 4.5 hours ahead of Mumbai, or 5.5 hours during daylight saving. Perth is 2.5 hours ahead.",
    call:"An evening call in Sydney falls in Mumbai's afternoon, so most consultations fit after your working day.",
    fly:"Direct flights to India operate from some Australian cities, and many patients connect through Singapore, Kuala Lumpur or a Gulf hub."},
  uk:{name:"the United Kingdom",short:"UK",tz:"Mumbai is 5.5 hours ahead of the UK in winter and 4.5 hours ahead during British Summer Time.",
    call:"A morning call in London is early afternoon in Mumbai, which suits most consultations.",
    fly:"Several airlines fly nonstop between London and Mumbai, so the journey can be a single long-haul flight."},
  usa:{name:"the United States",short:"USA",tz:"Mumbai is 9.5 to 10.5 hours ahead of New York and 12.5 to 13.5 hours ahead of Los Angeles, depending on daylight saving.",
    call:"An early-morning call on the East Coast, or an evening call on the West Coast, usually lands in Mumbai's working day.",
    fly:"Nonstop flights to Mumbai operate from the New York area, and many patients connect through Europe or the Gulf."},
  canada:{name:"Canada",tz:"Mumbai is 9.5 to 10.5 hours ahead of Toronto and 12.5 to 13.5 hours ahead of Vancouver, depending on daylight saving.",
    call:"Early mornings in Toronto or evenings in Vancouver are the easiest times for a video consultation.",
    fly:"Most patients reach Mumbai with one connection, through Europe, the Gulf or Delhi."},
  europe:{name:"Europe",tz:"Mumbai is 4.5 hours ahead of Central European Time, and 3.5 hours ahead in summer.",
    call:"A morning call in Paris, Berlin or Amsterdam is afternoon in Mumbai.",
    fly:"Frankfurt, Paris, Amsterdam and other European hubs have nonstop flights to Mumbai."}
};

const FOUNDER = (__DATA.founder && __DATA.founder.show) ? __DATA.founder : null;

const SURGEONS = __DATA.surgeons;
const docCard = d => `<article class="doc"><div class="ph"><img src="${A(d.photo)}" alt="${esc(d.name||d.role)}" loading="lazy"></div><span class="role">${d.role}</span>${d.name?`<h4>${esc(d.name)}</h4>`:""}<span class="deg">${d.degrees}</span>${d.exp?`<span class="deg">${d.exp}</span>`:""}</article>`;

const TESTI = __DATA.testimonials;

const HOSPITALS = [
  {n:"KMS Hospital", logo:"h-kms.jpg", facts:["Advanced operation theatres","24/7 emergency services","ICU / CCU","Comprehensive diagnostic facilities","Patient-friendly amenities"]},
  {n:"Global Hospitals", logo:"h-global.jpg", facts:["Multi-specialty hospital","Experienced specialist teams","A friendly, supportive patient environment"]},
  {n:"Fortis Healthcare", logo:"h-fortis.png", facts:["Named Best Hospital Chain and Best Hospital for Patient Care at the Economic Times Healthworld Hospital Awards 2020"]},
  {n:"Reliance Hospital", logo:"h-reliance.png", facts:["Full-time specialist system","First hospital in India with a three-room intra-operative MRI suite (IMRIS)"]}
];

const JOURNEY10 = [
  ["Tell us your goals","You fill in the consultation form or message us on WhatsApp.","You and a JaneMED patient coordinator.","Share the procedure you are considering, your country and a rough timeframe."],
  ["Virtual consultation","A video, phone or email consultation, from home.","Your coordinator and, where relevant, the surgeon.","Ask every question you have. No travel is needed at this stage."],
  ["Medical assessment","The surgeon reviews your history, photographs and any reports.","Your surgeon.","Send records securely and answer health questions honestly."],
  ["Personal treatment plan","A written plan of the procedures recommended for you.","Your surgeon and coordinator.","Read the plan, ask about alternatives and risks."],
  ["Treatment estimate","An individual estimate based on your plan.","Your coordinator.","Check what is and is not included before you commit."],
  ["Travel to India","You book flights and arrive in Mumbai on the agreed date.","You, with your coordinator confirming arrival details.","Arrange your visa and bring your documents and medications."],
  ["Hospital & surgery","Pre-operative tests, admission and your surgery.","Surgeon, anaesthetist and hospital nursing team.","Follow fasting and pre-op instructions."],
  ["Recovery","Inpatient care, then recovery in Mumbai before you fly.","Hospital team, then your coordinator.","Rest, attend reviews and follow aftercare instructions."],
  ["Post-op follow-up","In-person review before you leave.","Your surgeon.","Fly home only after your surgeon clears you to travel."],
  ["Return home","Remote follow-up by video or message.","Your surgeon and coordinator.","Share progress photos and report any concerns early."]
];

const FAQ = [
  ["Can I consult online, and do I need to visit before surgery?","Yes. Your first consultation happens by video, phone or email, so you do not need to travel to start. The surgeon reviews your history and photographs remotely and tells you whether anything needs to be checked in person when you arrive."],
  ["How long must I stay, and where?","It depends on the procedures in your plan. Your treatment plan sets out the expected hospital stay and the time to stay in Mumbai afterwards before you are reviewed for travel. Your coordinator can help with recovery accommodation."],
  ["Who meets me at the airport?","Tell your coordinator your flight details. They confirm what arrival support is arranged for you as part of your plan."],
  ["How does payment work and what does the estimate include?","Your individual estimate lists what is covered, such as surgeon, hospital, anaesthesia and stay, and what is not. Payment terms are explained before you confirm. If something is not on the estimate, ask before you travel."],
  ["Can I bring a companion or combine procedures?","Many patients travel with a companion, who may need their own visa. Combining procedures is sometimes possible and is decided by your surgeon based on safety."],
  ["When can I fly home, and what if I have a problem afterwards?","You fly home only after your surgeon clears you to travel. After you return, follow-up continues remotely, and you can contact your coordinator if anything worries you."],
  ["Is JaneMED a hospital?","JaneMED is a medical travel facilitator based in Navi Mumbai. Your surgery is performed by JaneMED's own experienced surgeons at our affiliated hospitals, and we coordinate your care before, during and after surgery."],
  ["Is there a waiting list?","No. You can book your surgery for whenever suits you. If you book 4 months or more in advance, you get an extra 5% off your treatment."],
  ["Which visa do I need?","Most patients travel on India's e-Medical Visa, applied for online at least 4 days before arrival. Up to two companions can travel on e-Medical Attendant Visas. Rules can change, so always check the official Government of India website. <a href=\"#visa\">Read our e-Visa guide</a>."]
];

const CASES = [
  {cat:"face", img:"ba-face.jpg", pos:"center 30%", proc:"Facial feminisation (FFS)", goal:"Softer facial features", tl:"Shared in consultation"},
  {cat:"breast", img:"ba-breast.jpg", proc:"Breast augmentation", goal:"Fuller breast shape", tl:"Shared in consultation"},
  {cat:"body", img:"ba-tummy.jpg", proc:"Extended tummy tuck", goal:"Flatter abdomen", tl:"Shared in consultation"}
];

const SOCIALS = [
  {k:"ig", name:"Instagram", handle:"@janemedsurgical", url:"https://www.instagram.com/janemedsurgical/", icon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>`},
  {k:"yt", name:"YouTube", handle:"@janemedsurgical", url:"https://www.youtube.com/@janemedsurgical/", icon:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-4.8.5-4.8s0-3.2-.5-4.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>`},
  {k:"fb", name:"Facebook", handle:"JaneMED Surgical India", url:"https://www.facebook.com/JaneMEDSURGICALINDIA", icon:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5V12h2.8v9.8H14V12h2.8l.4-3.5H14z"/></svg>`},
  {k:"tw", name:"X (Twitter)", handle:"@JaneMED26Qv7", url:"https://x.com/JaneMED26Qv7", icon:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`}
];
const socialIcons = () => SOCIALS.map(x=>`<a class="${x.k}" href="${x.url}" target="_blank" rel="noopener" aria-label="JaneMED on ${x.name}">${x.icon}</a>`).join("");
const socialCards = () => `<div class="grid g2">${SOCIALS.map(x=>`<a class="social-card ${x.k}" href="${x.url}" target="_blank" rel="noopener"><span class="ico">${x.icon}</span><div><b>${x.name}</b><span class="h">${x.handle}</span></div><span class="ar">↗</span></a>`).join("")}</div>`;

/* Running ad banners (from JaneMED's campaigns) */
const ADS = [
  ["ad1.jpg","vag-jejunum","Jejunum vaginoplasty, successfully performed at JaneMED for the first time in India"],
  ["ad9.jpg","vag-ppv","Highly experienced PPV team"],
  ["ad11.jpg","ffs","Advanced cosmetic and facial surgeries"],
  ["ad5.jpg","body-liposuction","360° liposuction"],
  ["ad8.jpg","surgeons","Highly experienced board-certified surgeons"],
  ["ad2.jpg","body-tummy-tuck","Extended tummy tuck, before and after"],
  ["ad3.jpg","breast-augmentation","Breast augmentation, before and after"],
  ["ad4.jpg","body-arm-lift","Arm lift surgery, before and after"],
  ["ad7.jpg","body-fat-grafting","Fat grafting"],
  ["ad10.jpg","dentistry","Hair transplant and dental procedures"],
  ["ad6.jpg","gallery","JaneMED patients and care team"]
];

const GALLERY = __DATA.gallery;

const DENTAL = [
  ["Dental implants","Replace missing teeth with a titanium post and a fixed crown. Often done in two stages a few months apart while the bone heals."],
  ["Crowns & bridges","Restore damaged teeth or bridge a gap left by a missing tooth, in ceramic or zirconia."],
  ["Veneers & smile makeover","Thin porcelain or composite facings that change the shape, colour and alignment of front teeth."],
  ["Root canal treatment","Saves an infected or badly decayed tooth by cleaning and sealing the root canals."],
  ["Teeth whitening","Professional in-clinic whitening for a brighter smile in a single visit."],
  ["Full-mouth rehabilitation","A complete plan combining implants, crowns and other treatments to rebuild your bite and smile."],
  ["Clear aligners","Removable clear trays that straighten teeth gradually, with check-ups that can continue remotely."],
  ["Dentures","Full or partial removable dentures, including implant-supported options for a more secure fit."]
];

const TRAVEL = {
  mumbai:{title:"In Mumbai", lede:"Easy half-day and day trips while you are in the city.", items:[
    ["Gateway of India & Colaba","Mumbai's waterfront landmark, with cafés, markets and the heritage Taj hotel nearby.","In South Mumbai",null],
    ["Marine Drive","A sweeping seafront promenade, best at sunset. Flat and easy for a gentle walk.","In South Mumbai",null],
    ["Elephanta Caves","Rock-cut temple caves on an island in the harbour. Around an hour by ferry from the Gateway of India, with many steps to climb.","1 hr by ferry","UNESCO site"],
    ["Chhatrapati Shivaji Maharaj Terminus","A grand Victorian Gothic railway station that is still in daily use.","In South Mumbai","UNESCO site"],
    ["Kala Ghoda","Mumbai's art district, with galleries, museums and design shops.","In South Mumbai",null],
    ["Sanjay Gandhi National Park","Forest, lakes and the ancient Kanheri Caves, inside the city limits.","Northern suburbs",null]]},
  maharashtra:{title:"Around Maharashtra", lede:"Hill stations, beaches, wine country and some of India's most remarkable caves.", items:[
    ["Lonavala & Khandala","Twin hill stations in the Western Ghats, with valleys, waterfalls and cooler air.","About 2 hrs by road",null],
    ["Alibaug","Relaxed beaches and seafood across the harbour from Mumbai.","Ferry and road, about 2 hrs",null],
    ["Pune","A lively, historic city with the Aga Khan Palace and Shaniwar Wada.","About 3 hrs by expressway",null],
    ["Nashik","India's wine country, with vineyards, tastings and riverside temples.","About 4 hrs by road",null],
    ["Mahabaleshwar","A hill station known for strawberries, viewpoints and forest walks.","About 5 to 6 hrs by road",null],
    ["Ajanta & Ellora Caves","Extraordinary rock-cut caves with ancient paintings and sculpture, near Chhatrapati Sambhajinagar (Aurangabad).","About 1 hr by flight","UNESCO site"]]},
  india:{title:"Across India", lede:"Short domestic flights from Mumbai open up the rest of the country.", items:[
    ["Goa","Beaches, Portuguese-era churches and a slower pace of life.","About 1 hr by flight",null],
    ["Jaipur","Rajasthan's Pink City, with Amber Fort, palaces and bazaars.","About 2 hrs by flight",null],
    ["Udaipur","The City of Lakes, with palaces on the water.","About 1.5 hrs by flight",null],
    ["Agra & the Taj Mahal","Fly to Delhi, then travel on by road or train to see the Taj Mahal.","Flight via Delhi","UNESCO site"],
    ["Kerala","Backwaters, houseboats and green hills in India's far south.","About 2 hrs by flight to Kochi",null]]}
};

const FLAGS = {
  GB:["United Kingdom",`<svg viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" stroke="#C8102E" stroke-width="2.4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>`],
  US:["United States",`<svg viewBox="0 0 38 20"><rect width="38" height="20" fill="#B22234"/><path d="M0,2.3h38M0,5.4h38M0,8.5h38M0,11.5h38M0,14.6h38M0,17.7h38" stroke="#fff" stroke-width="1.54"/><rect width="15.2" height="10.8" fill="#3C3B6E"/><g fill="#fff"><circle cx="2.5" cy="2" r=".6"/><circle cx="6" cy="2" r=".6"/><circle cx="9.5" cy="2" r=".6"/><circle cx="13" cy="2" r=".6"/><circle cx="4.2" cy="4.3" r=".6"/><circle cx="7.7" cy="4.3" r=".6"/><circle cx="11.2" cy="4.3" r=".6"/><circle cx="2.5" cy="6.6" r=".6"/><circle cx="6" cy="6.6" r=".6"/><circle cx="9.5" cy="6.6" r=".6"/><circle cx="13" cy="6.6" r=".6"/><circle cx="4.2" cy="8.9" r=".6"/><circle cx="7.7" cy="8.9" r=".6"/><circle cx="11.2" cy="8.9" r=".6"/></g></svg>`],
  CA:["Canada",`<svg viewBox="0 0 40 20"><rect width="40" height="20" fill="#fff"/><rect width="10" height="20" fill="#D52B1E"/><rect x="30" width="10" height="20" fill="#D52B1E"/><path d="M20 3l1.2 2.4 1.6-.6-.5 3.6 2.2-2 .5 1.2 2.2-.4-.8 2.4 1 .5-3.6 2.8.4 1.3-3.4-.4.1 3.5h-1.6l.1-3.5-3.4.4.4-1.3-3.6-2.8 1-.5-.8-2.4 2.2.4.5-1.2 2.2 2-.5-3.6 1.6.6z" fill="#D52B1E"/></svg>`],
  AU:["Australia",`<svg viewBox="0 0 40 20"><rect width="40" height="20" fill="#012169"/><g transform="scale(.333)"><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" stroke="#C8102E" stroke-width="2.4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></g><g fill="#fff"><circle cx="10" cy="15.5" r="1.6"/><circle cx="30" cy="16.5" r="1"/><circle cx="26" cy="9" r="1"/><circle cx="30" cy="3.5" r="1"/><circle cx="34" cy="8" r="1"/><circle cx="32" cy="11" r=".6"/></g></svg>`],
  NZ:["New Zealand",`<svg viewBox="0 0 40 20"><rect width="40" height="20" fill="#012169"/><g transform="scale(.333)"><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" stroke="#C8102E" stroke-width="2.4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></g><g fill="#CC142B" stroke="#fff" stroke-width=".4"><circle cx="30" cy="16.5" r="1.1"/><circle cx="26" cy="9" r="1"/><circle cx="30" cy="3.8" r="1"/><circle cx="34" cy="8" r="1"/></g></svg>`],
  IE:["Ireland",`<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#169B62"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#FF883E"/></svg>`],
  DE:["Germany",`<svg viewBox="0 0 5 3"><rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#DD0000"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>`],
  FR:["France",`<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>`],
  NL:["Netherlands",`<svg viewBox="0 0 9 6"><rect width="9" height="2" fill="#AE1C28"/><rect y="2" width="9" height="2" fill="#fff"/><rect y="4" width="9" height="2" fill="#21468B"/></svg>`],
  EU:["Europe",`<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#003399"/><g fill="#FFCC00">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(15+6*Math.sin(a)).toFixed(2)}" cy="${(10-6*Math.cos(a)).toFixed(2)}" r=".9"/>`}).join("")}</g></svg>`]
};
const flag = c => FLAGS[c] ? `<span class="flag" title="${FLAGS[c][0]}" role="img" aria-label="${FLAGS[c][0]}">${FLAGS[c][1]}</span>` : "";
const COUNTRY_FLAG = {australia:"AU",uk:"GB",usa:"US",canada:"CA",europe:"EU"};

/* Offer + WhatsApp hours */
const OFFER_TXT = "No waiting lists. Book your surgery whenever suits you, and get an extra 5% off when you book 4 months or more in advance.";
const offerStrip = () => `<div class="offer"><span class="pct">5<small>%</small></span><div class="tx"><b>No waiting lists. Book early, save 5%.</b><span class="d">Book your surgery whenever suits you. Book 4 months or more in advance and get an extra 5% off.</span></div><a class="btn btn-primary btn-sm" href="#consult">Book now ${arrow}</a></div>`;
const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>`;
function waStatus(){
  const now=new Date(); const m=(now.getUTCHours()*60+now.getUTCMinutes()+330)%1440; const on=m>=600&&m<1260;
  const fmt=d=>d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
  const base=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate(),4,30)); const end=new Date(base.getTime()+11*3600e3);
  let tz=""; try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(_){}
  const local = (tz && tz!=="Asia/Calcutta" && tz!=="Asia/Kolkata") ? `In your time zone: ${fmt(base)} to ${fmt(end)}` : "";
  return {on, local};
}
const waHours = (title="Talk to us now on WhatsApp") => { const w=waStatus(); return `<div class="wahours" data-title="${esc(title)}"><div class="row"><span class="wa-ico">${WA_ICON}</span><div><b>${title}</b><span class="lt">Available 10:00 am to 9:00 pm IST</span></div></div><div class="row"><span class="st ${w.on?"on":""}"><i></i>${w.on?"Online now":"Offline now. We reply from 10:00 am IST"}</span>${w.local?`<span class="lt">${w.local}</span>`:""}</div><div class="btn-row full"><a class="btn btn-wa" href="${WA}?text=${encodeURIComponent("Hi JaneMED, I'd like to talk about my surgery.")}" target="_blank" rel="noopener">${w.on?"Connect now on WhatsApp":"Message us on WhatsApp"}</a></div></div>`; };

/* Recovery apartment video */
const VIDEO_ID = "ZQiq-H12CPU";
const videoBlock = (cap="Watch: our recovery apartment") => `<div class="stack"><div class="vid"><button class="vplay" data-yt="${VIDEO_ID}" aria-label="Play video: ${cap}"><img src="${A("g-care1.jpg")}" alt="" loading="lazy"><span class="pbtn">▶</span><span class="vcap">${cap}</span></button></div><a class="link" href="https://www.youtube.com/watch?v=${VIDEO_ID}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div>`;

/* ================= HELPERS ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const A = f => !f ? "" : /^(\/|https?:|data:)/.test(f) ? f : "/assets/" + (__DATA.webp.includes(f.replace(/\.(jpe?g)$/i,".webp")) ? f.replace(/\.(jpe?g)$/i,".webp") : f);
const arrow = `<span class="arr" aria-hidden="true">→</span>`;
const crumbs = (...a) => `<nav class="crumbs" aria-label="Breadcrumb">${a.map(x=> Array.isArray(x)?`<a href="#${x[1]}">${x[0]}</a>`:`<span>${x}</span>`).join("<span>/</span>")}</nav>`;
const tickIcon = `<svg viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 9.2l2.3 2.3 4.7-4.9" stroke="currentColor" stroke-width="1.5"/></svg>`;
const planeIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z" transform="rotate(90 12 12)"/></svg>`;
const procHref = id => "#" + id;

const ctaBand = (h="Ready to discuss your surgical journey?", p="You don't need to travel to India for the first conversation. Start with a virtual consultation.", btn="Book a Virtual Consultation") => `
<section class="band tight"><div class="wrap"><div class="cta">
  <div class="stack"><span class="eyebrow">Start from home</span><h2>${h}</h2><p>${p}</p></div>
  <div class="btn-row full"><a class="btn btn-primary" href="#consult">${btn} ${arrow}</a></div>
</div></div></section>`;

const quoteCard = t => `<figure class="quote"><span class="qm" aria-hidden="true">“</span><blockquote>${esc(t.q)}</blockquote><figcaption class="who"><img src="${A(t.img)}" alt="" width="44" height="44" loading="lazy"><div><b>${esc(t.n)}</b><span class="ctry">${t.c&&FLAGS[t.c]?`${flag(t.c)} ${FLAGS[t.c][0]}`:"JaneMED patient"}</span></div></figcaption></figure>`;
const catCard = k => { const c=CATS[k]; return `<a class="cat" href="#${k}"><div class="img"><img src="${A(c.img)}" alt="" loading="lazy"></div><h3>${c.name}</h3><p>${c.blurb}</p><span class="go">Explore ${arrow}</span></a>`; };
const faqList = items => `<div class="faq">${items.map(([q,a])=>`<details><summary>${q}<span>+</span></summary><div class="a">${a}</div></details>`).join("")}</div>`;
const tileList = ids => `<div class="tiles">${ids.map(id=>{const p=PROCS[id];return `<a class="tile" href="${procHref(id)}"><div><h4>${p.name}</h4><p>${p.short}</p></div><span class="ar">→</span></a>`}).join("")}</div>`;
const linkCards = list => `<div class="grid g4">${list.map(x=>`<a class="card" href="#${x[1]}"><h4>${x[0]}</h4>${x[2]?`<p class="small muted">${x[2]}</p>`:""}<span class="link" style="margin-top:auto">Read ${arrow}</span></a>`).join("")}</div>`;

const pageHero = ({eyebrow, crumb, title, lede, img, pos, btns=true, estimate=false, wide=false, primary="Book a Virtual Consultation"}) => `
<section class="page-hero ${img?"":"solo"} ${wide?"wide":""}"><div class="wrap">
  <div class="stack-lg">
    ${crumb||""}
    <div class="stack">${eyebrow?`<span class="eyebrow">${eyebrow}</span>`:""}<h1>${title}</h1>${lede?`<p class="lede">${lede}</p>`:""}</div>
    ${btns?`<div class="btn-row full"><a class="btn btn-primary" href="#consult">${primary} ${arrow}</a>${estimate?`<a class="btn btn-ghost" href="#consult" data-estimate>Request a Treatment Estimate</a>`:""}</div>`:""}
  </div>
  ${img?`<div class="ph-img"><img src="${A(img)}" alt="" ${pos?`style="object-position:${pos}"`:""}></div>`:""}
</div></section>`;

/* ================= PAGES ================= */
const P = {};

P.home = () => `
<section class="hero"><div class="wrap">
  <div class="hero-head">
    <span class="eyebrow">Gender-affirming & plastic surgery</span>
    <h1>Specialised surgical care in India, <em>exclusively for international patients</em></h1>
  </div>
  <div class="hero-visual" aria-hidden="true">
    <svg class="flight" viewBox="0 0 300 200" fill="none"><path d="M6 190 C 60 60, 180 10, 296 30" stroke="currentColor" stroke-width="1.4"/></svg>
    <div class="arch-line"></div>
    <div class="arch"><img src="${A("hero-ffs.jpg")}" alt=""></div>
    <div class="bubble"><img src="${A("hero-recovery.jpg")}" alt=""><span><b>Recovery support</b>in Mumbai</span></div>
    <div class="pass">
      <div class="pass-top"><span>Your surgical journey</span><span>JM · 01</span></div>
      <div class="pass-route"><div><small>From</small><b>Your home</b></div><div class="track">${planeIcon}</div><div class="to"><small>To</small><b>Mumbai</b><div class="code">BOM</div></div></div>
      <div class="perf"></div>
      <div class="pass-meta"><div><small>Step 01</small>Virtual consultation</div><div><small>Where</small>Video call</div></div>
    </div>
  </div>
  <div class="hero-body">
    <p class="lede">Gender-affirming, facial, breast, body and hair procedures, with coordinated support for patients travelling from around the world. From your first consultation to follow-up at home.</p>
    <div class="btn-row full"><a class="btn btn-primary" href="#consult">Book a Virtual Consultation ${arrow}</a><a class="btn btn-ghost" href="#home" data-jump="procedures">Explore Procedures</a></div>
    <div class="proof"><div class="avatars">${TESTI.slice(0,4).map(t=>`<img src="${A(t.img)}" alt="">`).join("")}</div><span>Trusted by patients who travelled from around the world</span></div>
  </div>
</div></section>
<section class="ads" aria-label="JaneMED surgery highlights"><div class="ads-track">${[...ADS,...ADS].map((a,i)=>`<a class="ad" href="#${a[1]}" ${i>=ADS.length?'aria-hidden="true" tabindex="-1"':''}><img src="${A(a[0])}" alt="${i<ADS.length?a[2]:""}" width="1040" height="383"></a>`).join("")}</div></section>
<div class="trust"><div class="wrap">
  ${["International patients","Virtual consultations","Experienced surgical team","Hospital-based care","Pre & post-op support"].map(t=>`<div>${tickIcon}${t}</div>`).join("")}
</div></div>
<div class="wrap" style="padding-top:28px">${offerStrip()}</div>

<section class="band" id="procedures"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Surgery</span><h2>Find the procedure you are considering</h2></div><a class="link" href="#consult">Not sure? Ask a coordinator ${arrow}</a></div>
  <div class="rail">${CAT_ORDER.map(catCard).join("")}</div>
  <div class="rail-hint">Swipe to see all five ${arrow}</div>
  <div class="grid g3" style="margin-top:36px">
    <a class="dest" href="#mommy-makeover" style="text-decoration:none"><div class="meta"><span class="chip u">Package</span></div><h3>Mommy Makeover</h3><p>Breast and tummy procedures combined in one planned trip, after pregnancy.</p><span class="link">See the package ${arrow}</span></a>
    <a class="dest" href="#dentistry" style="text-decoration:none"><div class="meta"><span class="chip">Also at JaneMED</span></div><h3>Dentistry</h3><p>Implants, crowns, veneers and smile makeovers, on their own or alongside your surgery.</p><span class="link">Explore dentistry ${arrow}</span></a>
    <a class="dest" href="#travelindia" style="text-decoration:none"><div class="meta"><span class="chip">Before or after treatment</span></div><h3>Travel India</h3><p>Ideas for Mumbai, Maharashtra and beyond, planned safely around your recovery.</p><span class="link">Explore Travel India ${arrow}</span></a>
  </div>
</div></section>

<section class="band soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Why JaneMED</span><h2>Why patients choose JaneMED</h2></div></div>
  <div class="grid g5">
    ${[["Our own specialist surgeons","Experienced senior surgeons focused on gender-affirming and plastic surgery."],["International coordination","One coordinator guides you before, during and after your trip."],["Personalised plans","Every plan is built from your goals and a clinical assessment."],["Hospital-based treatment","Surgery takes place in established, fully equipped affiliated hospitals."],["Post-operative support","Recovery care in Mumbai, then remote follow-up once you are home."]].map((w,i)=>`<div class="why"><span class="n">0${i+1}</span><h4>${w[0]}</h4><p>${w[1]}</p></div>`).join("")}
  </div>
</div></section>

<section class="band"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">International patients</span><h2>Travelling to India for surgery?</h2><p class="lede">Six stages, each one coordinated. You always know what comes next.</p></div><a class="btn btn-ghost" href="#journey">Plan My Surgical Journey ${arrow}</a></div>
  <div class="steps">
    ${[["Virtual consultation","Talk to us from home."],["Treatment planning","A written plan from your surgeon."],["Travel planning","Visa, flights and where you stay."],["Hospital & surgery","In an established affiliated hospital."],["Recovery","Supported recovery in Mumbai."],["Follow-up","Remote reviews once you are home."]].map((s,i)=>`<div class="step"><span class="num">0${i+1}</span><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join("")}
  </div>
</div></section>

<section class="band soft"><div class="wrap feature">
  <div class="duo"><div class="ph"><img src="${A("theatre-crop.jpg")}" alt="JaneMED surgical team in the operating theatre" loading="lazy"></div><div class="ph"><img src="${A("hair-team.jpg")}" alt="Hair transplant team at work" loading="lazy" style="object-position:30% 50%"></div></div>
  <div class="stack-lg"><div class="stack"><span class="eyebrow">Our team</span><h2>Operated by our own experienced surgeons</h2><p class="lede">Every surgery is performed by JaneMED's own team of plastic surgeons, gynaecologists and laparoscopic surgeons, each focused on their own speciality.</p></div>
    <div style="display:flex;padding-left:12px">${SURGEONS.slice(0,7).map(d=>`<img src="${A(d.photo)}" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:3px solid var(--soft);margin-left:-12px">`).join("")}</div>
    <div class="btn-row"><a class="btn btn-ghost" href="#surgeons">Meet our surgeons ${arrow}</a></div></div>
</div></section>

<section class="band"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Affiliated hospitals</span><h2>Affiliated with leading hospitals in Mumbai</h2></div><a class="btn btn-ghost" href="#hospitals">Explore our hospitals ${arrow}</a></div>
  <div class="affil" style="margin-bottom:22px">${tickIcon}<div><b>Our own surgeons, in trusted hospitals</b><p>JaneMED is affiliated with these hospitals only. Every surgery is performed by JaneMED's own surgeons, using the hospital's operating theatres, ICU and nursing care.</p></div></div>
  <div class="grid g4">${HOSPITALS.map(h=>`<a class="card" href="#hospitals"><div class="hosp-logo"><img src="${A(h.logo)}" alt="${h.n} logo" loading="lazy"></div><h4>${h.n}</h4><p class="small muted">${h.facts[0]}</p></a>`).join("")}</div>
</div></section>

<section class="band soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Results</span><h2>Real patients. Real journeys.</h2></div><a class="btn btn-ghost" href="#results">View results ${arrow}</a></div>
  <div class="rail r3">${CASES.map(caseCard).join("")}</div>
  <p class="disclaimer" style="margin-top:16px">Individual results vary. Images shown with patient consent, for information only.</p>
</div></section>

<section class="band"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Patient stories</span><h2>Hear from patients who made the journey</h2></div><a class="btn btn-ghost" href="#stories">All stories ${arrow}</a></div>
  <div class="grid g3">${TESTI.slice(0,3).map(quoteCard).join("")}</div>
</div></section>

<section class="band soft"><div class="wrap grid g2" style="gap:48px;align-items:start">
  <div class="stack-lg"><div class="stack"><span class="eyebrow">Why India</span><h2>Why patients travel to India for surgery</h2></div>
    <ul class="ticks"><li><b>Lower cost.</b> The same procedure often costs far less than in the UK, US, Canada or Australia.</li><li><b>Highly qualified surgeons.</b> Board-certified specialists, many with decades of experience and international training.</li><li><b>No waiting lists.</b> Book whenever suits you, and save 5% by booking 4 months ahead.</li></ul>
    <div class="pills">${Object.entries(COUNTRIES).map(([k,c])=>`<a class="pill" href="#from-${k}" style="display:inline-flex;gap:8px;align-items:center">${flag(COUNTRY_FLAG[k])} From ${(c.short||c.name).replace(/^the /,"")}</a>`).join("")}</div>
    <div><a class="btn btn-ghost" href="#whyindia">Read more ${arrow}</a></div></div>
  <div class="stack"><span class="eyebrow">International patient FAQ</span>${faqList([FAQ[0],FAQ[1],FAQ[5],FAQ[3]])}<a class="link" href="#faq">All questions ${arrow}</a></div>
</div></section>
${latestPosts()}
<section class="band tight"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Follow us</span><h2>Follow our patients' journeys</h2><p class="lede">Patient stories, behind-the-scenes moments and updates from Mumbai.</p></div><a class="link" href="#gallery">Open the gallery ${arrow}</a></div>
  ${socialCards()}
</div></section>
${ctaBand()}`;

function caseCard(c){ return `<a class="case" href="#results" data-c="${c.cat}"><div class="img"><img src="${A(c.img)}" alt="${c.proc} before and after" loading="lazy" ${c.pos?`style="object-position:${c.pos}"`:""}></div><div class="meta"><div><b>Procedure</b>${c.proc}</div><div><b>Patient goal</b>${c.goal}</div><div><b>Timeline</b>${c.tl}</div></div></a>`; }

/* Template A — category hub */
function hub(k){
  const c=CATS[k];
  const ba = {ffs:CASES[0],breast:CASES[1],body:CASES[2]}[k];
  return `
${pageHero({crumb:crumbs(["Home","home"],["Surgery","home"],c.short), eyebrow:"Surgery in Mumbai, India", title:`${c.long} in India`, lede:c.blurb+" Planned with an experienced surgeon and coordinated for international patients.", img:c.hero, estimate:true})}
<section class="band tight soft"><div class="wrap grid g2" style="gap:40px">
  <div class="stack"><h2>What is ${k==="ffs"?"FFS":c.long.toLowerCase()}?</h2><p class="muted">${c.what}</p></div>
  <div class="stack"><h2>Who is it for?</h2><p class="muted">${c.who}</p></div>
</div></section>
<section class="band tight"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Procedures</span><h2>${c.short} procedures</h2><p class="lede">Open any procedure for how it works, recovery and risks.</p></div></div>
  ${tileList(c.procs)}
  ${(k==="breast"||k==="body")?`<a class="spot" href="#mommy-makeover" style="margin-top:28px"><div class="ph"><img src="${A("body.jpg")}" alt="" loading="lazy"></div><div class="tx"><span class="eyebrow">Package</span><h3 style="font-size:1.6rem">Mommy Makeover</h3><p>Combine breast and tummy procedures after pregnancy, in one trip with one package estimate.</p><span class="link" style="color:#fff">See the package ${arrow}</span></div></a>`:""}
  ${c.procs.filter(id=>PROCS[id].highlight && PROCS[id].cat===k).map(id=>`<a class="spot" href="#${id}" style="margin-top:28px"><div class="ph"><img src="${A(PROCS[id].img)}" alt="" loading="lazy"></div><div class="tx"><span class="eyebrow">A first in India</span><h3 style="font-size:1.6rem">${PROCS[id].name}</h3><p>${PROCS[id].highlight}</p><span class="link" style="color:#fff">Read about this technique ${arrow}</span></div></a>`).join("")}
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Your plan</span><h2>How we build your individual plan</h2></div></div>
  <div class="grid g3">
    <div class="card"><span class="tag">Step 1</span><h3>Share your goals</h3><p class="muted small">Tell us what you want to change and send photographs or reports securely.</p></div>
    <div class="card"><span class="tag">Step 2</span><h3>Surgeon assessment</h3><p class="muted small">Your surgeon reviews your history and discusses options with you by video.</p></div>
    <div class="card"><span class="tag">Step 3</span><h3>Written plan & estimate</h3><p class="muted small">You receive the recommended procedures, expected stay and an individual estimate.</p></div>
  </div>
</div></section>
<section class="band tight"><div class="wrap feature">
  <div class="stack"><span class="eyebrow">Your surgeon</span><h2>Operated by experienced senior surgeons</h2><p class="muted">Every procedure is performed by one of JaneMED's own senior surgeons at an affiliated hospital. You meet your surgeon by video before you plan any travel.</p><a class="link" href="#surgeons">Meet our surgeons ${arrow}</a></div>
  ${ba?caseCard(ba):`<div class="card"><h3>Results</h3><p class="muted small">Consented before-and-after cases for this category are shared privately during your consultation.</p><a class="link" href="#results">See published results ${arrow}</a></div>`}
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Recovery</span><h2>Recovery timeline</h2><p class="lede">Exact timings depend on your procedures and are set out in your plan.</p></div></div>
  <div class="grid g4">
    <div class="card"><span class="tag">01 · Hospital</span><h4>Inpatient care</h4><p class="small muted">Monitoring, pain management and nursing care after surgery.</p></div>
    <div class="card"><span class="tag">02 · In Mumbai</span><h4>Supported recovery</h4><p class="small muted">Rest nearby, with dressing changes and check-ups as advised.</p></div>
    <div class="card"><span class="tag">03 · Cleared to fly</span><h4>Travel review</h4><p class="small muted">You fly home only after your surgeon confirms it is safe.</p></div>
    <div class="card"><span class="tag">04 · At home</span><h4>Remote follow-up</h4><p class="small muted">Video reviews and a coordinator to contact with any concern.</p></div>
  </div>
</div></section>
<section class="band tight"><div class="wrap grid g2" style="gap:40px;align-items:start">
  <div class="stack"><span class="eyebrow">Risks & considerations</span><h2>Know the risks before you decide</h2><p class="muted">All surgery carries risk, including bleeding, infection, reactions to anaesthesia, scarring, and results that differ from what you hoped for. Your surgeon explains the specific risks of your procedures, how they are reduced and what happens if a complication occurs.</p><a class="link" href="#safety">Our approach to safety ${arrow}</a></div>
  <div class="stack"><span class="eyebrow">FAQs</span>${faqList([FAQ[0],FAQ[1],FAQ[5]])}</div>
</div></section>
${ctaBand(`Discuss ${c.short} with our team`, "Your first conversation happens from home, by video, phone or email.")}`;
}
CAT_ORDER.forEach(k => P[k] = () => hub(k));

/* Template B — procedure / technique */
function procPage(id){
  const p=PROCS[id], c=CATS[p.cat];
  const sibs = c.procs.filter(x=>x!==id);
  const qs = [p.q,"Why do you recommend this for me, and what are the alternatives?","How often do you perform this procedure?","How long will I stay in hospital and in Mumbai?","What happens if I have a complication after I return home?"];
  return `
${pageHero({crumb:crumbs(["Surgery","home"],[c.short,p.cat],p.name), eyebrow:`${c.long} · Mumbai, India`, title:p.name, lede:`${p.short} How it works, who it may suit and what recovery involves. Suitability is always decided in consultation with your surgeon.`, estimate:true, img:p.img})}
<section class="band tight" style="padding-top:0"><div class="wrap proc">
  <nav class="toc" aria-label="On this page"><span class="eyebrow lbl">On this page</span><a href="#${id}" data-jump="s-suit">Suitability</a><a href="#${id}" data-jump="s-how">How it works</a><a href="#${id}" data-jump="s-rec">Recovery</a><a href="#${id}" data-jump="s-risk">Risks</a><a href="#${id}" data-jump="s-q">Questions</a><a href="#${p.cat}">Compare ${p.cat==="vaginoplasty"?"techniques":"procedures"} →</a></nav>
  <article>
    ${p.highlight?`<section><div class="spot" style="grid-template-columns:1fr"><div class="tx"><span class="eyebrow">A first in India</span><p style="font-size:1.05rem">${p.highlight}</p></div></div></section>`:""}
    <section id="s-suit"><h2>Who may be suitable</h2><p class="muted">${p.suit}</p><div class="note">Suitability is decided through clinical assessment with your surgeon, not by choosing from this page.</div></section>
    <section id="s-how"><h2>How it works</h2><p class="muted">${p.how}</p></section>
    <section id="s-rec"><h2>Recovery</h2><p class="muted">${p.rec}</p><p class="muted">You fly home only after your surgeon clears you to travel. Follow-up then continues by video, with your coordinator as your point of contact.</p></section>
    <section id="s-risk"><h2>Risks & considerations</h2><p class="muted">As well as the general risks of any surgery, such as bleeding, infection and reactions to anaesthesia, specific risks include: ${p.risk.charAt(0).toLowerCase()+p.risk.slice(1)}</p><p class="muted">Your surgeon explains how likely each one is in your case and how it is managed. <a class="link" href="#safety">Safety & quality</a></p></section>
    <section id="s-q"><h2>Questions to ask your surgeon</h2><ul class="ticks">${qs.map(q=>`<li>${q}</li>`).join("")}</ul></section>
  </article>
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Related</span><h2>Other ${c.short} ${p.cat==="vaginoplasty"?"techniques":"procedures"}</h2></div><a class="link" href="#${p.cat}">${c.long} overview ${arrow}</a></div>
  ${tileList(sibs)}
</div></section>
${ctaBand(`Is ${p.name.toLowerCase()} right for you?`, "That is decided in consultation with the surgeon. Start with a virtual consultation from home.", "Book Consultation")}`;
}

/* Country pages */
function countryPage(k){
  const c=COUNTRIES[k], nm=c.short||c.name, disp=c.name.replace(/^the /,"");
  return `
${pageHero({crumb:crumbs(["International Patients","international"],`From ${nm}`), eyebrow:`${flag(COUNTRY_FLAG[k])} International patients · ${disp}`, title:`Surgery in India from ${c.name}`, lede:`What to plan when you travel from ${c.name} to Mumbai for surgery: consultation times, flights, visas and follow-up once you are home.`, img:"consult.jpg", wide:true})}
<section class="band tight soft"><div class="wrap grid g3">
  <div class="card"><span class="tag">Time zone</span><h3>Consulting across time zones</h3><p class="muted small">${c.tz} ${c.call}</p></div>
  <div class="card"><span class="tag">Flights</span><h3>Getting to Mumbai</h3><p class="muted small">${c.fly} Mumbai's international airport code is BOM. Your coordinator confirms the best arrival date for your surgery.</p></div>
  <div class="card"><span class="tag">Visa</span><h3>e-Medical Visa</h3><p class="muted small">Most patients travel on India's e-Medical Visa, applied for online at least 4 days before arrival. Up to two companions can travel on e-Medical Attendant Visas. Check current rules for your nationality on the official site.</p><a class="link" href="#visa">Our e-Visa guide ${arrow}</a></div>
</div></section>
<section class="band tight"><div class="wrap grid g2" style="gap:40px;align-items:start">
  <div class="stack"><span class="eyebrow">Before you fly</span><h2>Prepare at home</h2><ul class="ticks"><li>Speak to your GP or family doctor before you travel, so they can support your recovery when you return.</li><li>Check whether your travel insurance covers elective surgery abroad. Many standard policies do not.</li><li>Bring your treatment plan, medical reports, medication list and, where relevant, hormone history.</li><li>Plan time off work for your full stay, including recovery in Mumbai.</li></ul></div>
  <div class="stack"><span class="eyebrow">Once you are home</span><h2>Follow-up from ${disp}</h2><p class="muted">Follow-up continues by video and message, scheduled around your time zone. Bring copies of your surgical notes home for your local doctor. If you notice signs that worry you, contact your local doctor or emergency services first, then let your coordinator know.</p><a class="link" href="#recovery">Recovery & aftercare ${arrow}</a></div>
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Plan the rest of your trip</span><h2>More for international patients</h2></div></div>
  ${linkCards([["Your Journey","journey","Ten steps from first message to home."],["Travel & Accommodation","travel","Where you stay in hospital and after."],["Surgery Costs","costs","What shapes your individual estimate."],["International FAQ","faq","Answers to the questions we hear most."]])}
</div></section>
${ctaBand(`Planning surgery from ${disp}?`,"Start with a virtual consultation, scheduled at a time that suits you.")}`;
}

/* Resource guides */

/* International patients */
P.international = () => `
${pageHero({crumb:crumbs(["Home","home"],"International Patients"), eyebrow:"International patients", title:"Surgery in India, coordinated from your first message", lede:"JaneMED is a medical travel facilitator in Navi Mumbai. We guide trans, nonbinary and gender-diverse patients, and anyone seeking plastic surgery, through every step of travelling to India for treatment.", img:"consult.jpg", wide:true})}
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">What the programme covers</span><h2>One coordinator, from first call to follow-up</h2></div></div>
  <div class="grid g3">
    <div class="card"><span class="tag">Before</span><h3>Before you travel</h3><p class="muted small">Virtual consultation, medical review, your written plan and individual estimate, and help planning dates.</p></div>
    <div class="card"><span class="tag">During</span><h3>While you are in Mumbai</h3><p class="muted small">Hospital admission, surgery with one of our own senior surgeons at an affiliated hospital, inpatient care and recovery support.</p></div>
    <div class="card"><span class="tag">After</span><h3>After you return</h3><p class="muted small">Travel clearance from your surgeon, then remote follow-up and a coordinator you can reach.</p></div>
  </div>
</div></section>
<section class="band tight"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Plan each part of your trip</span><h2>Everything to know before you go</h2></div></div>
  ${linkCards([["Your Journey","journey","The ten steps from first message to home."],["Why India","whyindia","Expertise, hospitals, connectivity and cost."],["Travel & Accommodation","travel","Where you stay in hospital and after."],["Visa & Travel","visa","Medical visas, documents and timing."],["Recovery & Aftercare","recovery","Care in hospital, in Mumbai and at home."],["Surgery Costs","costs","What shapes your individual estimate."],["International FAQ","faq","Answers to the questions we hear most."],["Patient Stories","stories","From patients who made the trip."]])}
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">By country</span><h2>Travelling from</h2></div></div>
  <div class="pills">${Object.entries(COUNTRIES).map(([k,c])=>`<a class="pill" href="#from-${k}">${(c.short||c.name).replace(/^the /,"")} →</a>`).join("")}</div>
</div></section>
${ctaBand()}`;

P.journey = () => `
${pageHero({crumb:crumbs(["International Patients","international"],"Your Journey"), eyebrow:"International patients", title:"Your surgical journey in India, carefully coordinated", lede:"An unfamiliar trip becomes a clear sequence. Here is everything that happens, who is involved and what you need to do.", img:"hero-ffs.jpg", primary:"Plan My Surgical Journey"})}
<section class="band tight soft"><div class="wrap grid g3">
  <div class="card phase"><h4>Before you travel</h4><ul class="checks"><li>Online consultation</li><li>Medical history review</li><li>Procedure planning</li><li>Cost estimate</li><li>Surgery scheduling</li></ul></div>
  <div class="card phase"><h4>When you arrive</h4><ul class="checks"><li>Arrival support</li><li>Accommodation</li><li>Hospital admission</li><li>Surgery</li><li>Post-operative care</li></ul></div>
  <div class="card phase"><h4>After surgery</h4><ul class="checks"><li>Recovery support</li><li>Follow-up review</li><li>Travel clearance</li><li>Remote follow-up at home</li></ul></div>
</div></section>
<section class="band tight"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Ten steps, start to finish</span><h2>Open any step to see the detail</h2></div></div>
  <div class="tl">${JOURNEY10.map((s,i)=>`<details ${i===0?"open":""}><summary><span class="num">${String(i+1).padStart(2,"0")}</span><h4>${s[0]}</h4><span class="pm">+</span></summary><div class="body"><div><b>What happens</b>${s[1]}</div><div><b>Who is involved</b>${s[2]}</div><div><b>What you do</b>${s[3]}</div></div></details>`).join("")}</div>
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Plan each part of your trip</span><h2>Supporting guides</h2></div></div>
  ${linkCards([["Travel & Accommodation","travel"],["Visa & Travel","visa"],["Recovery & Aftercare","recovery"],["International FAQ","faq"]])}
</div></section>
${ctaBand("Start with a conversation from home","No travel needed for the first conversation.")}`;

P.whyindia = () => `
${pageHero({crumb:crumbs(["International Patients","international"],"Why India"), eyebrow:"International patients", title:"Why choose India for your surgery", lede:"Two reasons stand out for most of our patients: the cost, and the surgeons.", img:"theatre-crop.jpg", wide:true})}
<section class="band tight soft"><div class="wrap grid g2">
  <div class="card" style="padding:30px"><span class="tag">01 · Cost</span><h2 style="font-size:1.9rem">Pay far less for the same procedure</h2><ul class="ticks"><li>Procedures often cost a fraction of the price in the UK, US, Canada or Australia.</li><li>The difference comes from currency exchange and lower local costs, not lower standards.</li><li>One individual estimate covers what is included, so there are no surprises.</li><li>Book 4 months or more ahead and save an extra 5%.</li></ul></div>
  <div class="card" style="padding:30px"><span class="tag">02 · Surgeons</span><h2 style="font-size:1.9rem">Highly qualified, highly experienced surgeons</h2><ul class="ticks"><li>Board-certified specialists, with MCh, DNB, FRCS and fellowship qualifications.</li><li>Decades of experience: some of our surgeons have practised for over 30 years.</li><li>Many trained or completed fellowships abroad.</li><li>Every surgery is performed by JaneMED's own surgeons.</li></ul><a class="link" href="#surgeons">Meet our surgeons ${arrow}</a></div>
</div></section>
<section class="band tight"><div class="wrap grid g4">
  ${[["No waiting lists","Book your surgery whenever suits you, without the long waits many patients face at home."],["Leading hospitals","Modern operating theatres, ICUs and diagnostics at our affiliated hospitals."],["English-speaking care","Consultations, coordination and follow-up in English, with one coordinator throughout."],["Easy to reach","Mumbai has nonstop and one-stop flights from many countries, and plenty to see nearby."]].map((x,i)=>`<div class="why"><span class="n">0${i+3}</span><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join("")}
</div></section>
<section class="band tight" style="padding-top:0"><div class="wrap">${offerStrip()}</div></section>
${ctaBand()}`;

P.travel = () => `
${pageHero({crumb:crumbs(["International Patients","international"],"Travel & Accommodation"), eyebrow:"International patients", title:"Travel & accommodation", lede:"Where you stay during your treatment, from the hospital room to recovery in Mumbai.", img:"hero-recovery.jpg"})}
<section class="band tight soft"><div class="wrap grid g2" style="gap:40px;align-items:start">
  <div class="stack"><span class="eyebrow">In hospital</span><h2>Inpatient accommodation</h2><p class="muted">Partner hospitals offer a range of inpatient rooms. During your stay you can expect:</p>
    <ul class="ticks"><li>A nurse call system, available at any time</li><li>Adjustable beds with bed rails</li><li>Pain management</li><li>Telephone access</li><li>Interpreters and support for special needs</li><li>A calm space where recovery feels more like home</li></ul></div>
  <div class="stack"><span class="eyebrow">After discharge</span><h2>Recovery apartment or hotel</h2><p class="muted">After you leave hospital, you stay in Mumbai for reviews before you are cleared to fly. You recover either in JaneMED's recovery apartment or in a nearby hotel, depending on our staff availability. Your coordinator confirms exactly what support is arranged for you, such as airport transfers, meals and caregiver help.</p>
    ${videoBlock()}
    <div class="note">Ask your coordinator to list every service included in your estimate before you book flights.</div></div>
</div></section>
${ctaBand()}`;

P.visa = () => `
${pageHero({crumb:crumbs(["International Patients","international"],"e-Visa"), eyebrow:"International patients", title:"India e-Visa for medical treatment", lede:"Most international patients travel on India's e-Medical Visa, which you apply for online. Rules can change, so always confirm on the official Government of India website before you apply.", btns:false})}
<section class="band tight soft"><div class="wrap grid g2">
  <div class="card"><span class="tag">For the patient</span><h3>e-Medical Visa</h3><ul class="ticks"><li>For medical treatment in India</li><li>Apply online, with no embassy visit</li><li>Triple entry, valid for 60 days from the date of arrival</li></ul></div>
  <div class="card"><span class="tag">For companions</span><h3>e-Medical Attendant Visa</h3><ul class="ticks"><li>For up to two people travelling with you</li><li>Granted against the patient's e-Medical Visa</li><li>Same 60-day validity and triple entry</li></ul></div>
</div></section>
<section class="band tight"><div class="wrap grid g2" style="gap:44px;align-items:start">
  <div class="stack-lg"><div class="stack"><span class="eyebrow">How to apply</span><h2>Four steps</h2></div>
    <ol class="olist">
      <li><b>Get your hospital letter</b><span>Your JaneMED coordinator arranges a letter from the hospital in India where you will be treated.</span></li>
      <li><b>Apply online</b><span>Apply on the official portal at least 4 days before you arrive. Upload your photo, passport page and hospital letter, and pay the fee online.</span></li>
      <li><b>Wait for approval</b><span>Your Electronic Travel Authorisation (ETA) is sent by email. Check that its status shows "GRANTED" before you travel.</span></li>
      <li><b>Travel to Mumbai</b><span>Carry a printed copy of your ETA. Your fingerprints and photo are taken at immigration when you land.</span></li>
    </ol></div>
  <div class="stack-lg">
    <div class="card"><span class="eyebrow">Documents</span><ul class="checks"><li>Passport valid for at least 6 months from your arrival date, with 2 blank pages</li><li>A recent front-facing photo on a white background</li><li>A scan of your passport's photo page</li><li>A letter from the hospital in India</li></ul></div>
    <div class="card"><span class="eyebrow">Good to know</span><ul class="checks"><li>An e-Visa cannot be extended or converted to another visa</li><li>You can use an e-Visa up to three times in a calendar year</li><li>Travel on the same passport you used to apply</li><li>Use only the official website. Other sites charge extra fees.</li></ul></div>
  </div>
</div></section>
<section class="band tight soft"><div class="wrap grid g2" style="align-items:center;gap:28px">
  <div class="stack"><span class="eyebrow">Official source</span><h2>Apply on the Government of India portal</h2><p class="muted">e-Visa helpline (24x7): +91 11 2430 0666 · indian-evisa@gov.in</p></div>
  <div class="btn-row full"><a class="btn btn-primary" href="https://indianvisaonline.gov.in/evisa/" target="_blank" rel="noopener">indianvisaonline.gov.in ↗</a></div>
</div></section>
${ctaBand()}`;

P.recovery = () => `
${pageHero({crumb:crumbs(["International Patients","international"],"Recovery & Aftercare"), eyebrow:"International patients", title:"Recovery & aftercare", lede:"Care continues at every stage: before surgery, in hospital, before you fly and once you are home."})}
<section class="band tight soft"><div class="wrap grid g4">
  ${[["Before surgery","Pre-operative tests, anaesthetic review and clear instructions on fasting and medications."],["In hospital","Monitoring, pain management and nursing care, with interpreters where needed."],["Before flying home","Reviews in Mumbai, wound care and a final check. You fly only after your surgeon clears you."],["Once home","Video follow-up, progress photo reviews and a coordinator to contact with concerns."]].map((x,i)=>`<div class="card"><span class="tag">0${i+1}</span><h4>${x[0]}</h4><p class="small muted">${x[1]}</p></div>`).join("")}
</div></section>
<section class="band tight"><div class="wrap grid g2" style="gap:36px;align-items:center"><div class="stack"><span class="eyebrow">Where you recover</span><h2>Our recovery apartment</h2><p class="muted">After discharge, you recover in JaneMED's recovery apartment or a nearby hotel, depending on our staff availability, with our team close by.</p></div>${videoBlock()}</div></section>
<section class="band tight" style="padding-top:0"><div class="wrap"><div class="note" style="max-width:72ch">If you notice signs that worry you after returning home, such as fever, increasing pain, swelling or bleeding, contact your local doctor or emergency services first, then let your JaneMED coordinator know.</div></div></section>
${ctaBand()}`;

/* About */
P.about = () => `
${pageHero({crumb:crumbs(["Home","home"],"Who We Are"), eyebrow:"Who we are", title:"Safe, affirming access to surgery, with someone beside you at every step", lede:"JaneMED Surgical India is a medical travel facilitator in Navi Mumbai, specialising in gender-affirming surgery for trans, nonbinary and gender-diverse people, and in plastic and cosmetic surgery, exclusively for international patients.", img:"g-care3.jpg"})}
${FOUNDER?`<section class="band tight"><div class="wrap founder"><div class="ph"><img src="${A(FOUNDER.photo)}" alt="${esc(FOUNDER.name)}"></div><div class="stack-lg"><div class="stack"><span class="eyebrow">Our founder</span><h2>${esc(FOUNDER.name)}</h2><span class="tag">${esc(FOUNDER.role||"")}</span></div>${String(FOUNDER.bio||"").split(/\n\s*\n/).filter(Boolean).map(b=>`<p class="muted">${esc(b.trim())}</p>`).join("")}</div></div></section>`:""}
<section class="band tight soft"><div class="wrap grid g2" style="gap:48px">
  <div class="stack"><span class="eyebrow">Who we are</span><h2>A trusted team, coordinated for you</h2><p class="muted">We bring together our own experienced surgeons, fully equipped affiliated hospitals and inclusive care teams, helping clients from all over the world access high-quality, compassionate care. Whether you are seeking top surgery, bottom surgery, facial feminisation or masculinisation, body feminisation or another gender-affirming procedure, we make the process smooth, safe and empowering.</p><p class="muted">Many of our clients come back to us again, and we understand how much this journey means. We would be honoured to be part of yours.</p></div>
  <div class="stack"><span class="eyebrow">Our mission</span><h2>Breaking down barriers to care</h2><p class="muted">Our mission is to give trans, nonbinary and gender-diverse people safe, affirming and accessible pathways to gender-affirming surgery in Mumbai, at an affordable price made possible by currency exchange and purchasing power parity.</p><p class="muted">At the heart of what we do is respect for each client's identity, autonomy and lived experience. With us, you are never a number. You are an individual and a friend.</p></div>
</div></section>
<section class="band tight"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Our surgical team</span><h2>The specialists behind your care</h2></div><a class="link" href="#surgeons">All surgeons ${arrow}</a></div>
  <div class="rail">${SURGEONS.slice(0,5).map(docCard).join("")}</div>
</div></section>
<section class="band tight soft"><div class="wrap">${linkCards([["Our Surgeons","surgeons"],["Affiliated Hospitals","hospitals"],["Patient Care Team","careteam"],["Safety & Quality","safety"]])}</div></section>
${ctaBand()}`;


P.surgeons = () => `
${pageHero({crumb:crumbs(["About","about"],"Our Surgeons"), eyebrow:"Our surgeons", title:"Our own team of experienced surgeons", lede:"Every surgery is performed by JaneMED's own surgeons: plastic surgeons, a gynaecologist, laparoscopic surgeons and a dentist, with decades of combined experience.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap">
  <div class="grid g4">${SURGEONS.map(docCard).join("")}</div>
</div></section>
<section class="band tight soft"><div class="wrap grid g2" style="gap:40px;align-items:start">
  <div class="stack"><span class="eyebrow">What our surgeons share</span><h2>Experience you can ask about</h2><ul class="ticks"><li>Many years of experience in their specialities</li><li>International training, fellowships and education</li><li>Current techniques and technology</li><li>A patient-first approach, with personal consultations and clear medical advice</li></ul></div>
  <div class="stack"><span class="eyebrow">Meet your surgeon before you travel</span><h2>Know who will operate</h2><p class="muted">Your surgeon reviews your case and, where relevant, joins your video consultation, so you know who will operate before you book a flight.</p><div><a class="btn btn-primary" href="#consult">Book a consultation ${arrow}</a></div></div>
</div></section>`;

P.hospitals = () => `
${pageHero({crumb:crumbs(["About","about"],"Affiliated Hospitals"), eyebrow:"Affiliated hospitals", title:"Affiliated with leading hospitals in Mumbai", lede:"JaneMED is affiliated with established, fully equipped hospitals, including some of India's best-known healthcare brands.", img:"theatre-crop.jpg", wide:true})}
<section class="band tight" style="padding-top:0"><div class="wrap"><div class="affil">${tickIcon}<div><b>We are affiliated with the hospitals only. The surgeons are our own.</b><p>Every surgery is performed by JaneMED's own surgeons. Our affiliated hospitals provide the operating theatres, ICU, diagnostics and nursing care.</p></div></div></div></section>
<section class="band tight soft"><div class="wrap stack-lg">
  ${HOSPITALS.map(h=>`<article class="card hosp"><div class="hosp-logo"><img src="${A(h.logo)}" alt="${h.n} logo" loading="lazy"></div><div class="stack"><span class="tag">Affiliated hospital</span><h3>${h.n}</h3><ul class="ticks">${h.facts.map(f=>`<li>${f}</li>`).join("")}</ul></div></article>`).join("")}
  <p class="small muted">Which hospital you are treated at depends on your procedure, and is confirmed in your treatment plan.</p>
</div></section>
${ctaBand()}`;

P.careteam = () => `
${pageHero({crumb:crumbs(["About","about"],"Patient Care Team"), eyebrow:"About", title:"Your patient care team", lede:"Surgery is one day. Your coordinator is with you for the whole journey.", img:"consult.jpg", wide:true})}
<section class="band tight soft"><div class="wrap grid g3">
  ${[["Patient coordinator","Your single point of contact, from the first message through to follow-up at home."],["Surgeon","Assesses you, builds your plan, performs your surgery and clears you to fly."],["Hospital team","Anaesthetists and nursing staff who care for you during your stay."]].map(x=>`<div class="card"><h3>${x[0]}</h3><p class="muted small">${x[1]}</p></div>`).join("")}
</div></section>
${ctaBand()}`;

P.safety = () => `
${pageHero({crumb:crumbs(["About","about"],"Safety & Quality"), eyebrow:"About", title:"Safety & quality", lede:"How safety is managed at every stage. No surgery is risk-free, and we will always tell you so."})}
<section class="band tight soft"><div class="wrap grid g3">
  ${[["Pre-operative assessment","Medical history, tests and a review of whether surgery is right for you."],["Anaesthesia","Delivered and monitored by qualified anaesthetists in hospital."],["Infection control","Hospital-standard sterile theatres and post-operative wound care."],["Monitoring","Close observation after surgery, with ICU facilities available at our affiliated hospitals."],["Emergency support","Partner hospitals provide 24/7 emergency services."],["Follow-up","Reviews before you fly and remote follow-up once home."]].map(x=>`<div class="card"><h4>${x[0]}</h4><p class="small muted">${x[1]}</p></div>`).join("")}
</div></section>
${ctaBand()}`;

/* Results */
P.results = () => `
${pageHero({crumb:crumbs(["Home","home"],"Results"), eyebrow:"Results", title:"Before & after", lede:"A small number of carefully chosen cases, each shown with written patient consent. More cases are shared privately during your consultation.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter results">${[["all","All"],["face","Face"],["breast","Breast"],["body","Body"],["hair","Hair"],["ga","Gender affirmation"]].map((f,i)=>`<button data-f="${f[0]}" aria-pressed="${i===0}">${f[1]}</button>`).join("")}</div>
  <div class="grid g3" id="cases">${CASES.map(caseCard).join("")}</div>
  <p class="disclaimer" style="margin-top:16px">Individual results vary. Shown with patient consent, for information only.</p>
</div></section>
${ctaBand()}`;

P.stories = () => `
${pageHero({crumb:crumbs(["Results","results"],"Patient Stories"), eyebrow:"Results", title:"Patient stories", lede:"In their own words. Video stories are published on our YouTube channel.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap stack-lg">
  <div class="grid g3">${TESTI.map(quoteCard).join("")}</div>
  <div><a class="btn btn-ghost" href="https://www.youtube.com/@janemedsurgical/" target="_blank" rel="noopener">Watch stories on YouTube ↗</a></div>
</div></section>
${ctaBand()}`;

P.testimonials = () => `
${pageHero({crumb:crumbs(["Results","results"],"Testimonials"), eyebrow:"Results", title:"Testimonials", lede:"What patients say about their care with JaneMED.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap grid g2">${TESTI.map(quoteCard).join("")}</div></section>
${ctaBand()}`;

/* Resources */
P.faq = () => `
${pageHero({crumb:crumbs(["Resources","guides"],"International Patient FAQ"), eyebrow:"Resources", title:"International patient FAQ", lede:"Straight answers to the questions we hear most. Ask us anything that is not covered here."})}
<section class="band tight soft"><div class="wrap" style="max-width:880px">${faqList(FAQ)}</div></section>
${ctaBand()}`;

P.costs = () => `
${pageHero({crumb:crumbs(["Resources","guides"],"Surgery Costs"), eyebrow:"Resources", title:"Surgery costs", lede:"Every estimate is individual. Here is what shapes yours.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap grid g2" style="gap:40px;align-items:start">
  <div class="stack-lg"><div class="pills">${["Procedure","Complexity","Number of procedures","Hospital","Anaesthesia","Recovery needs","Accommodation","Investigations"].map(x=>`<span class="pill">${x}</span>`).join("")}</div>
  <p class="muted">We do not publish "starting from" prices, because they rarely match what a patient actually pays. Once your surgeon has reviewed your case, you receive a written estimate listing what is included, so you can compare it properly.</p></div>
  <div class="stack-lg">${offerStrip()}<div class="card stack"><span class="eyebrow">Next step</span><h3>Request an individual treatment estimate</h3><p class="muted small">Tell us the procedure you are considering. Your coordinator replies with the next steps.</p><a class="btn btn-primary" href="#consult" data-estimate>Request a Treatment Estimate ${arrow}</a></div></div>
</div></section>
${ctaBand()}`;


/* Contact & consultation */
const copyLine = (v,label) => `<div class="copyline"><code>${v}</code><button class="copybtn" data-copy="${v}" aria-label="Copy ${label}">Copy</button></div>`;
P.contact = () => `
${pageHero({crumb:crumbs(["Home","home"],"Contact"), eyebrow:"Contact", title:"Talk to JaneMED", lede:"The quickest way to start is the consultation form. For anything else, reach us directly.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap stack-lg">${waHours()}<div class="grid g3">
  <div class="card"><span class="tag">WhatsApp · 10 am to 9 pm IST</span>${copyLine(WA_TXT,"WhatsApp number")}<a class="link" href="${WA}" target="_blank" rel="noopener">Open WhatsApp ↗</a></div>
  <div class="card"><span class="tag">Email</span>${copyLine(EMAIL,"email address")}</div>
  <div class="card"><span class="tag">Office</span><p>E-109, APMC Market Yard<br>Vashi, Navi Mumbai 400705<br>Maharashtra, India</p><a class="link" href="https://maps.google.com/?q=APMC+Market+Yard+Vashi+Navi+Mumbai" target="_blank" rel="noopener">Open in Maps ↗</a></div>
</div>
<div class="stack"><span class="eyebrow">Follow us</span>${socialCards()}</div></div></section>
${ctaBand()}`;

P.consult = () => `
${pageHero({crumb:crumbs(["Home","home"],"Book a Virtual Consultation"), eyebrow:"Book a virtual consultation", title:"Start your consultation", lede:"No travel needed for the first conversation. A patient coordinator reads every enquiry and replies by email or WhatsApp to arrange your call.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap" style="margin-bottom:24px">${waHours("Prefer to talk now? Connect on WhatsApp")}</div><div class="wrap grid g2" style="gap:32px;align-items:start" id="consultGrid">
  <div id="formWrap">
  <form class="form" id="cform" novalidate>
    <div class="fgroup"><span class="eyebrow">About you</span>
      <div class="frow"><div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div></div>
      <div class="frow"><div class="field"><label for="f-country">Country</label><select id="f-country" name="country" required><option value="">Select</option>${["Australia","United Kingdom","United States","Canada","Ireland","New Zealand","Germany","France","Netherlands","Other European country","India","Other"].map(c=>`<option>${c}</option>`).join("")}</select></div>
      <div class="field"><label for="f-phone">Phone / WhatsApp</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="Include country code"></div></div>
    </div>
    <div class="fgroup"><span class="eyebrow">What and when</span>
      <div class="field"><span class="flabel">Which procedure are you interested in?</span><div class="chips">${["FFS","Vaginoplasty","Breast","Body","Hair","Other"].map((p,i)=>`<input type="radio" name="proc" id="p${i}" value="${p}"><label for="p${i}">${p}</label>`).join("")}</div></div>
      <div class="field"><span class="flabel">Preferred consultation method</span><div class="chips">${["Video","Phone","Email"].map((p,i)=>`<input type="radio" name="method" id="m${i}" value="${p}" ${i===0?"checked":""}><label for="m${i}">${p}</label>`).join("")}</div></div>
      <div class="field"><label for="f-time">Preferred timeframe</label><select id="f-time" name="time"><option value="">Select</option><option>Within 3 months</option><option>3 to 6 months</option><option>6 to 12 months</option><option>Just researching</option></select></div>
      <div class="field"><span class="flabel">Have you had previous surgery?</span><div class="chips"><input type="radio" name="prev" id="pv1" value="Yes"><label for="pv1">Yes</label><input type="radio" name="prev" id="pv2" value="No"><label for="pv2">No</label></div></div>
    </div>
    <div class="fgroup"><span class="eyebrow">Your health</span>
      <div class="field"><label for="f-cond">Medical conditions (if any)</label><textarea id="f-cond" name="cond" rows="3" placeholder="For example diabetes, high blood pressure, allergies or current medications. Write &quot;None&quot; if there are none."></textarea></div>
    </div>
    <div class="fgroup"><span class="eyebrow">Records (optional)</span>
      <p class="note"><b>Have medical reports or photos?</b> You can share them with your patient coordinator once they reply to your request.</p>
      <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="msg" rows="4" placeholder="Anything you would like the surgeon to know"></textarea></div>
    </div>
    <div class="fgroup"><label class="consent"><input type="checkbox" id="f-consent" required><span>I agree to the <a class="link" href="#privacy">privacy policy</a> and to being contacted about my enquiry.</span></label>
      <input id="f-website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" hidden>
      <p class="err" id="ferr" role="alert" hidden></p>
      <button class="btn btn-primary" type="submit">Request Consultation ${arrow}</button></div>
  </form></div>
  <aside class="stack-lg">
    <div class="card"><span class="eyebrow">What happens next</span><ul class="checks"><li>Your coordinator reads your enquiry</li><li>We arrange a video, phone or email consultation</li><li>Your surgeon reviews your case</li><li>You receive a written plan and estimate</li></ul></div>
    ${offerStrip()}
    <div class="card"><span class="eyebrow">WhatsApp</span><p class="small muted">10:00 am to 9:00 pm IST</p>${copyLine(WA_TXT,"WhatsApp number")}</div>
  </aside>
</div></section>`;

P.legal = () => `
${pageHero({crumb:crumbs(["Home","home"],"Legal"), eyebrow:"Legal", title:"Legal information", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap">${linkCards([["Privacy policy","privacy","How we use and protect your information."],["Terms of use","terms","The terms that apply to this website and our services."],["Medical disclaimer","disclaimer","What the information on this website is, and is not."]])}</div></section>`;

P.privacy = () => `
${pageHero({crumb:crumbs(["Legal","legal"],"Privacy policy"), eyebrow:"Legal", title:"Privacy policy", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap"><div class="prose">
  <h2>What we collect</h2><p>When you contact us, we collect the details you choose to share, such as your name, email, phone or WhatsApp number, country, the procedure you are interested in, any medical conditions, and any medical reports or photos you send.</p>
  <h2>How we use it</h2><p>We use your information only to respond to your enquiry, arrange your consultation and coordinate your care. Medical files are shared only with the surgeons, dentists and hospitals involved in your treatment.</p>
  <h2>How long we keep it</h2><p>We keep your information only as long as we need it to provide your care and meet our legal obligations.</p>
  <h2>Cookies and analytics</h2><p>With your permission, we use Google Analytics and Microsoft Clarity to understand how visitors use this website, such as which pages are viewed, how far people scroll and which contact buttons are tapped. Clarity also records anonymised replays of clicks and scrolling; it masks text you type into forms. This sets cookies in your browser. We do not use advertising cookies. If you decline, no analytics cookies are set. You can change your choice at any time with the "Cookie settings" link at the bottom of every page.</p>
  <h2>Your choices</h2><p>You can ask us to see, correct or delete your information at any time by emailing ${EMAIL}.</p>
  <p class="small">Final wording to be reviewed by JaneMED's legal adviser.</p>
</div></div></section>`;

P.terms = () => `
${pageHero({crumb:crumbs(["Legal","legal"],"Terms of use"), eyebrow:"Legal", title:"Terms of use", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap"><div class="prose">
  <h2>Our service</h2><p>JaneMED Surgical India coordinates surgical, dental and related treatment in India for international patients. Treatment is performed by JaneMED's own surgeons at our affiliated hospitals.</p>
  <h2>Estimates and bookings</h2><p>Every estimate is individual and confirmed in writing before you travel. The 5% early-booking discount applies when surgery is booked 4 months or more in advance.</p>
  <h2>Using this website</h2><p>The content of this website, including text and images, belongs to JaneMED Surgical India and may not be copied without permission.</p>
  <p class="small">Final wording to be reviewed by JaneMED's legal adviser.</p>
</div></div></section>`;

P.disclaimer = () => `
${pageHero({crumb:crumbs(["Legal","legal"],"Medical disclaimer"), eyebrow:"Legal", title:"Medical disclaimer", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap"><div class="prose">
  <p>Content on this website is general information and is not medical advice. It does not replace a consultation with a qualified surgeon or doctor.</p>
  <p>Suitability for any procedure is decided by a surgeon after clinical assessment. All surgery carries risk, and individual results vary. Before-and-after images are shown with patient consent, for information only.</p>
  <p>If you have a medical emergency, contact your local emergency services.</p>
</div></div></section>`;

P["laser-eye"] = () => `
${pageHero({crumb:crumbs(["Home","home"],"Laser Eye Surgery"), eyebrow:"Other treatments · Mumbai, India", title:"Laser eye surgery", lede:"Freedom from glasses and contact lenses, with experienced eye surgeons in Mumbai. On its own, or planned around your other treatment.", estimate:true})}
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Treatments</span><h2>Vision correction options</h2><p class="lede">Your eye surgeon recommends the right option after testing your eyes.</p></div></div>
  <div class="grid g4">${[["LASIK","A thin flap is created in the cornea and a laser reshapes the tissue beneath it. Vision usually improves within a day or two."],["SMILE","A keyhole technique that corrects vision through a tiny incision, without a flap."],["PRK","Surface laser treatment without a flap. Often suits thinner corneas, with a slightly longer recovery."],["Implantable lenses (ICL)","A lens placed inside the eye, for high prescriptions or corneas not suited to laser."]].map(d=>`<div class="dest"><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join("")}</div>
</div></section>
<section class="band tight"><div class="wrap grid g3">
  <div class="card"><span class="tag">Who it suits</span><h3>Is it right for you?</h3><ul class="ticks"><li>Usually over 18, with a prescription that has been stable for about a year</li><li>Healthy eyes and enough corneal thickness, checked with scans</li></ul></div>
  <div class="card"><span class="tag">Recovery</span><h3>What to expect</h3><ul class="ticks"><li>A check-up the day after treatment</li><li>Avoid rubbing your eyes, swimming and eye make-up for a period</li><li>Your eye surgeon tells you when it is safe to fly</li></ul></div>
  <div class="card"><span class="tag">Risks</span><h3>Know the risks</h3><ul class="ticks"><li>Dry eyes, usually temporary</li><li>Glare or halos at night</li><li>Under- or over-correction and, rarely, infection</li></ul></div>
</div></section>
${ctaBand("Thinking about laser eye surgery?","Send us your current prescription and start with a virtual consultation.")}`;

P["mommy-makeover"] = () => `
${pageHero({crumb:crumbs(["Surgery","home"],"Mommy Makeover"), eyebrow:"Package · Mumbai, India", title:"Mommy Makeover", lede:"Restore your shape after pregnancy by combining breast and body procedures in one planned trip, with one recovery and one package estimate.", img:"body.jpg", estimate:true})}
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Build your package</span><h2>Combine what you need</h2><p class="lede">Most packages combine a breast procedure with a tummy tuck and liposuction. Your surgeon recommends the right combination for you.</p></div></div>
  <div class="combo">
    <div class="dest"><span class="chip">Breast</span><h3>Restore the breasts</h3><p>Lift, augmentation, lift with implants, or reduction.</p><div class="pills">${["breast-uplift","breast-augmentation","breast-reduction"].map(id=>`<a class="pill" href="#${id}">${PROCS[id].name}</a>`).join("")}</div></div>
    <div class="plus" aria-hidden="true">+</div>
    <div class="dest"><span class="chip">Tummy</span><h3>Flatten the tummy</h3><p>A tummy tuck removes loose skin and repairs the stomach muscles that separate in pregnancy.</p><div class="pills"><a class="pill" href="#body-tummy-tuck">Tummy Tuck</a></div></div>
    <div class="plus" aria-hidden="true">+</div>
    <div class="dest"><span class="chip">Waist & body</span><h3>Reshape the waist</h3><p>360° liposuction defines the waist. The fat can be grafted to the hips or buttocks.</p><div class="pills">${["body-liposuction","body-fat-grafting","body-bbl"].map(id=>`<a class="pill" href="#${id}">${PROCS[id].name}</a>`).join("")}</div></div>
  </div>
</div></section>
<section class="band tight"><div class="wrap grid g3">
  <div class="card"><span class="tag">Who it suits</span><h3>Is it right for you?</h3><ul class="ticks"><li>You have finished having children</li><li>Usually at least 6 months after giving birth, and a few months after you stop breastfeeding</li><li>Your weight is stable and you are in good general health</li></ul></div>
  <div class="card"><span class="tag">Why combine</span><h3>One trip, one recovery</h3><ul class="ticks"><li>A single package estimate</li><li>One stay in Mumbai and one recovery period</li><li>Your surgeon decides, for safety, whether everything is done in one operation or two stages</li></ul></div>
  <div class="card"><span class="tag">Recovery</span><h3>Plan help at home</h3><ul class="ticks"><li>Recovery is longer than for a single procedure</li><li>You can't lift young children for several weeks, so plan help at home</li><li>Your plan sets out the time in hospital and in Mumbai</li></ul></div>
</div></section>
<section class="band tight" style="padding-top:0"><div class="wrap">${offerStrip()}</div></section>
${ctaBand("Get your Mommy Makeover estimate","Tell us what you'd like to change. Your surgeon recommends the right combination and you receive one package estimate.","Request My Estimate")}`;

P.dentistry = () => `
${pageHero({crumb:crumbs(["Home","home"],"Dentistry"), eyebrow:"Dentistry in Mumbai, India", title:"Dental treatment, coordinated for international patients", lede:"Implants, crowns, veneers and full smile makeovers with experienced dentists in Mumbai. On their own, or planned alongside your surgery.", img:"dental.jpg", wide:true, estimate:true})}
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Treatments</span><h2>Dental treatments we can arrange</h2></div></div>
  <div class="grid g4">${DENTAL.map(d=>`<div class="dest"><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join("")}</div>
</div></section>
<section class="band tight" style="padding-bottom:0"><div class="wrap feature">${(()=>{const d=SURGEONS.find(x=>x.role==="Dentist");return `<div style="max-width:300px">${docCard(d)}</div><div class="stack"><span class="eyebrow">Your dentist</span><h2>Treatment by a qualified dental specialist</h2><p class="muted">Your treatment is planned and carried out by our dentist, who holds a BDS and an MDS (Master of Dental Surgery).</p></div>`})()}</div></section>
<section class="band tight"><div class="wrap grid g2" style="gap:44px;align-items:start">
  <div class="stack-lg"><div class="stack"><span class="eyebrow">How it works</span><h2>From X-ray to new smile</h2></div>
    <ol class="olist">
      <li><b>Send your X-rays and photos</b><span>A recent panoramic X-ray (OPG), if you have one, helps the dentist plan accurately.</span></li>
      <li><b>Virtual consultation</b><span>The dentist reviews your case by video and explains the options.</span></li>
      <li><b>Written plan and estimate</b><span>You receive the recommended treatment, the number of visits and an individual estimate.</span></li>
      <li><b>Treatment in Mumbai</b><span>Your coordinator schedules appointments around your stay, with follow-up once you are home.</span></li>
    </ol></div>
  <div class="stack-lg">
    <div class="card"><span class="eyebrow">Combining with surgery</span><p class="muted">Dental work is usually scheduled before surgery or once you have recovered. Your surgeon and dentist agree the timing together.</p></div>
    <div class="card"><span class="eyebrow">Planning your trip</span><p class="muted">Some treatments, such as implants, are often done in two stages a few months apart while the bone heals. Your dentist tells you in advance if your plan needs a second visit.</p></div>
  </div>
</div></section>
${ctaBand("Planning dental treatment in India?","Send your X-rays and start with a virtual consultation.")}`;

P.travelindia = () => `
${pageHero({crumb:crumbs(["Home","home"],"Travel India"), eyebrow:"Travel India", title:"Mumbai, Maharashtra and beyond", lede:"Many patients add a few days of travel before surgery, or once their surgeon clears them. Here are ideas close to Mumbai and further afield.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap"><div class="warn">
  <span class="eyebrow" style="color:#8A4A32">Plan travel around your recovery</span>
  <h3>Sightseeing is easiest before surgery</h3>
  <p class="muted">After surgery, travel only once your surgeon says it is safe. While you heal, avoid swimming and the sea, strong sun, long or bumpy road journeys, carrying luggage and crowded places. Your coordinator can help you plan dates that work.</p>
</div></div></section>
${Object.entries(TRAVEL).map(([k,g],i)=>`<section class="band tight ${i%2===0?"soft":""}"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">${["Day trips","Weekend trips","Longer trips"][i]}</span><h2>${g.title}</h2><p class="lede">${g.lede}</p></div></div>
  <div class="grid g3">${g.items.map(d=>`<div class="dest"><div class="meta"><span class="chip">${d[2]}</span>${d[3]?`<span class="chip u">${d[3]}</span>`:""}</div><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join("")}</div>
</div></section>`).join("")}
<section class="band tight"><div class="wrap grid g2" style="gap:28px;align-items:start">
  <div class="stack"><span class="eyebrow">When to visit</span><h2>Best time of year</h2><p class="muted">October to March is cooler and dry, and the most comfortable time to explore. The monsoon brings heavy rain, usually from about June to September, when some hill and coastal trips are harder.</p></div>
  <div class="stack"><span class="eyebrow">Need ideas?</span><h2>Ask your coordinator</h2><p class="muted">Tell your coordinator how many days you have and how you are feeling, and they can suggest trips that suit your recovery.</p><div><a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener">Ask on WhatsApp ↗</a></div></div>
</div></section>
${ctaBand()}`;

P.gallery = () => `
${pageHero({crumb:crumbs(["Home","home"],"Gallery"), eyebrow:"Gallery", title:"Moments from our patients' journeys", lede:"Arrivals, consultations, hospital care and the teams behind them. Updated regularly.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter gallery" id="galf">${GAL_CATS.map((c,i)=>`<button data-c="${c}" aria-pressed="${i===0}">${c}</button>`).join("")}</div>
  <div class="gal" id="gal">${galGrid(GALLERY)}</div>
  <p class="disclaimer" style="margin-top:12px">Photos are shared with patient consent. Before-and-after images are for information only; individual results vary.</p>
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">Latest updates</span><h2>See more on social media</h2></div></div>
  ${socialCards()}
</div></section>
${ctaBand()}`;

P.notfound = () => `
${pageHero({eyebrow:"Page not found", title:"We couldn't find that page", lede:"It may have moved. These links will get you back on track.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap">${linkCards([["Home","home"],["All procedures","home"],["Book a consultation","consult"],["Contact","contact"]])}</div></section>`;


/* ================= GALLERY ================= */
const GAL_CATS = ["All","Patient care","Our team","Procedures","Results","Campaigns"];
const galGrid = list => list.map((g,i)=>`<figure data-c="${esc(g.category)}"><button data-i="${i}" aria-label="Open photo: ${esc(g.caption)}"><img src="${A(g.image)}" alt="${esc(g.caption)}" loading="lazy"></button><figcaption>${esc(g.caption)}</figcaption></figure>`).join("");

/* ================= BLOG ================= */
const POSTS = __DATA.posts;
const fmtDate = d => { try { return new Date(String(d).slice(0,10)+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}); } catch(_) { return String(d); } };
const postCard = p => `<a class="post-card" href="/blog/${p.slug}/" data-c="${esc(p.category)}"><div class="img">${p.cover?`<img src="${A(p.cover)}" alt="${esc(p.cover_alt||"")}" loading="lazy">`:""}</div><div class="tx"><span class="tag">${esc(p.category)} · ${p.readMin} min read</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><span class="link">Read article ${arrow}</span></div></a>`;
const shareLinks = p => { const u=encodeURIComponent(SITE+"/blog/"+p.slug+"/"), t=encodeURIComponent(p.title); return `<a class="pill" href="https://wa.me/?text=${t}%20${u}" target="_blank" rel="noopener">WhatsApp</a><a class="pill" href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener">Facebook</a><a class="pill" href="https://twitter.com/intent/tweet?url=${u}&amp;text=${t}" target="_blank" rel="noopener">X</a>`; };
const relName = k => PROCS[k] ? PROCS[k].name : CATS[k] ? CATS[k].long : TITLES[k] || "";

P.blog = () => { const cats=[...new Set(POSTS.map(p=>p.category))]; return `
${pageHero({crumb:crumbs(["Home","home"],"Blog"), eyebrow:"Blog & guides", title:"Guides for international patients", lede:"Clear, practical articles on procedures, recovery and travelling to India for surgery, from the JaneMED team.", btns:false})}
<section class="band tight" style="padding-top:0"><div class="wrap">
  ${cats.length>1?`<div class="filters" role="group" aria-label="Filter articles" id="blogf"><button data-c="All" aria-pressed="true">All</button>${cats.map(c=>`<button data-c="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>`:""}
  ${POSTS.length?`<div class="posts" id="posts">${POSTS.map(postCard).join("")}</div>`:`<div class="card"><h3>New articles coming soon</h3><p class="muted small">Follow us on social media for the latest updates.</p></div>`}
</div></section>
<section class="band tight soft"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">More help</span><h2>Plan your trip</h2></div></div>
  ${linkCards([["Your surgical journey","journey","Ten steps from first message to home."],["International FAQ","faq","Answers to the questions we hear most."],["Surgery costs","costs","What shapes your individual estimate."],["e-Visa guide","visa","How to apply for an e-Medical Visa."]])}
</div></section>
${ctaBand()}`; };

function postPage(slug){
  const p=POSTS.find(x=>x.slug===slug);
  const others=POSTS.filter(x=>x.slug!==slug);
  const rel=[...others.filter(x=>x.category===p.category),...others.filter(x=>x.category!==p.category)].slice(0,3);
  const proc = p.procedure && relName(p.procedure) ? p.procedure : null;
  return `
<article>
<section class="page-hero solo"><div class="wrap"><div class="stack-lg">
  ${crumbs(["Home","home"],["Blog","blog"],esc(p.category))}
  <div class="stack"><span class="eyebrow">${esc(p.category)}</span><h1>${esc(p.title)}</h1><p class="lede">${esc(p.description)}</p></div>
  <div class="post-meta"><span>${fmtDate(p.date)}</span><span>${p.readMin} min read</span>${p.author?`<span>By ${esc(p.author)}</span>`:""}${p.reviewer?`<span class="rev">${tickIcon} Medically reviewed by ${esc(p.reviewer)}</span>`:""}</div>
</div></div></section>
${p.cover?`<div class="wrap"><figure class="post-cover"><img src="${A(p.cover)}" alt="${esc(p.cover_alt||"")}"></figure></div>`:""}
<section class="band tight"><div class="wrap post-grid">
  <div class="prose post-body">${p.html}
    ${p.updated && String(p.updated)!==String(p.date)?`<p class="small">Last updated ${fmtDate(p.updated)}.</p>`:""}
    ${p.tags&&p.tags.length?`<ul class="post-tags" aria-label="Topics">${p.tags.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}
    <div class="note">This article is general information, not medical advice. Your surgeon decides what is right for you after a consultation.</div>
  </div>
  <aside class="post-side">
    ${proc?`<a class="card" href="#${proc}"><span class="tag">Related treatment</span><h4>${relName(proc)}</h4><span class="link">Read more ${arrow}</span></a>`:""}
    <div class="card"><span class="tag">Talk to us</span><h4>Have a question about this?</h4><p class="small muted">Start with a free virtual consultation from home.</p><a class="btn btn-primary btn-sm" href="#consult" style="align-self:flex-start">Book a consultation</a></div>
    <div class="card"><span class="tag">Share this article</span><div class="pills">${shareLinks(p)}</div></div>
  </aside>
</div></section>
</article>
${rel.length?`<section class="band tight soft"><div class="wrap"><div class="sec-head"><div class="stack"><span class="eyebrow">Keep reading</span><h2>More articles</h2></div><a class="link" href="#blog">All articles ${arrow}</a></div><div class="posts">${rel.map(postCard).join("")}</div></div></section>`:""}
${ctaBand()}`;
}
const latestPosts = () => POSTS.length ? `
<section class="band tight"><div class="wrap">
  <div class="sec-head"><div class="stack"><span class="eyebrow">From our blog</span><h2>Guides for international patients</h2></div><a class="btn btn-ghost" href="#blog">All articles ${arrow}</a></div>
  <div class="posts">${POSTS.slice(0,3).map(postCard).join("")}</div>
</div></section>` : "";

/* ================= MENUS ================= */
const MENUS = {
  "m-surgery": {label:"Surgery", helper:true, cols: CAT_ORDER.map(k=>({h:[CATS[k].name,k], items:CATS[k].procs.map(id=>[PROCS[id].name,id])}))},
  "m-intl": {label:"International Patients", cols:[{h:["Programme overview","international"],items:[["Your Journey","journey"],["Why India","whyindia"],["Surgery Costs","costs"],["International FAQ","faq"]]},{h:["Your trip","travel"],items:[["Travel & Accommodation","travel"],["e-Visa","visa"],["Recovery & Aftercare","recovery"],["Travel India","travelindia"]]},{h:["By country","international"],items:Object.entries(COUNTRIES).map(([k,c])=>[`From ${(c.short||c.name).replace(/^the /,"")}`,`from-${k}`])}]},
  "m-gallery": {label:"Gallery", cols:[{h:["Photo gallery","gallery"],items:[["Patient care","gallery-care"],["Our team","gallery-team"],["Procedures","gallery-procedures"],["Campaigns","gallery-campaigns"]]},{h:["Before & After","results"],items:[["Face, breast, body","results"]]},{h:["Patient Stories","stories"],items:[["In their own words","stories"],["Testimonials","testimonials"]]}]},
  "m-about": {label:"About", cols:[{h:["Who We Are","about"],items:[["Our story & mission","about"],["Patient Care Team","careteam"]]},{h:["People & places","surgeons"],items:[["Our Surgeons","surgeons"],["Affiliated Hospitals","hospitals"]]},{h:["Standards","safety"],items:[["Safety & Quality","safety"]]}]}
};
const chev = `<svg viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5"/></svg>`;
const NAV = [{m:"m-surgery"},{l:["Dentistry","dentistry"]},{m:"m-intl"},{l:["Travel India","travelindia"]},{m:"m-gallery"},{m:"m-about"},{l:["Blog","blog"]}];
const helperHTML = `<div class="stack"><a class="helper" href="#mommy-makeover" style="text-decoration:none;background:var(--brand-soft)"><span class="eyebrow">Package</span><b style="font-family:var(--f-display);font-weight:400;font-size:1.3rem">Mommy Makeover</b><p>Breast and tummy procedures combined, after pregnancy.</p></a><a class="helper" href="#laser-eye" style="text-decoration:none;padding:16px 22px"><span class="eyebrow">Also available</span><b style="font-family:var(--f-display);font-weight:400;font-size:1.15rem">Laser Eye Surgery</b></a><div class="helper"><span class="eyebrow">Not sure which procedure?</span><p>Tell a coordinator what you want to change. They will point you to the right surgeon.</p><a class="btn btn-ghost btn-sm" href="${WA}" target="_blank" rel="noopener" style="align-self:flex-start">Talk to a coordinator</a></div></div>`;
const navHTML = () => NAV.map(n=> n.m ? `<button class="navbtn" data-menu="${n.m}" aria-expanded="false">${MENUS[n.m].label} ${chev}</button>` : `<a class="navbtn" href="#${n.l[1]}">${n.l[0]}</a>`).join("");
const megasHTML = () => Object.entries(MENUS).map(([id,m])=>`<div class="mega ${m.helper?"":"cols4"}" id="${id}" hidden><div class="wrap">${m.cols.map(c=>`<div><h4><a href="#${c.h[1]}">${c.h[0]}</a></h4><ul>${c.items.map(i=>`<li><a href="#${i[1]}">${i[0]}</a></li>`).join("")}</ul></div>`).join("")}${helperHTML}</div></div>`).join("");
const drawerHTML = () => `<div class="top"><a class="logo" href="#home"><img src="${A("logo.png")}" alt="JaneMED Surgical India" style="height:36px"></a><button class="burger" style="display:grid;margin:0" id="dclose" aria-label="Close menu"><svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M5 5l12 12M17 5L5 17" stroke="currentColor" stroke-width="1.6"/></svg></button></div>` +
  NAV.map(n=>{ if(n.l) return `<a class="dlink" href="#${n.l[1]}">${n.l[0]}<span>→</span></a>`; const m=MENUS[n.m];
    const items=[]; m.cols.forEach(c=>{ items.push([c.h[0],c.h[1]]); c.items.forEach(i=>items.push(i)); });
    const seen=new Set(); const uniq=items.filter(i=>{ const k=i[0].replace(" →",""); if(seen.has(k)) return false; seen.add(k); return true; });
    return `<details><summary>${m.label}<span>+</span></summary><ul>${uniq.map(i=>`<li><a href="#${i[1]}">${i[0].replace(" →","")}</a></li>`).join("")}</ul></details>`;
  }).join("") +
  `<div class="stack" style="margin-top:26px"><div class="socials" style="gap:12px">${socialIcons()}</div><a class="btn btn-primary" href="#consult">Book a Virtual Consultation</a><a class="btn btn-ghost" href="#contact">Contact</a><a class="btn btn-ghost" href="${WA}" target="_blank" rel="noopener">WhatsApp ${WA_TXT}</a></div>`;
const footerHTML = () => `
<div class="stack fbrand"><a class="flogo" href="#home"><img src="${A("footerlogo.png")}" alt="JaneMED Surgical India" loading="lazy"></a><p class="small muted">E-109, APMC Market Yard, Vashi<br>Navi Mumbai 400705, India</p><p class="small muted">${EMAIL}<br>WhatsApp ${WA_TXT}</p><div class="socials" style="margin-top:6px">${socialIcons()}</div></div>
<div><h4>Treatments</h4><ul>${CAT_ORDER.map(k=>`<li><a href="#${k}">${CATS[k].name}</a></li>`).join("")}<li><a href="#mommy-makeover">Mommy Makeover</a></li><li><a href="#dentistry">Dentistry</a></li><li><a href="#laser-eye">Laser Eye Surgery</a></li></ul></div>
<div><h4>International</h4><ul><li><a href="#international">Programme overview</a></li><li><a href="#journey">Your Journey</a></li><li><a href="#whyindia">Why India</a></li><li><a href="#travel">Travel & Accommodation</a></li><li><a href="#visa">e-Visa</a></li><li><a href="#recovery">Recovery & Aftercare</a></li><li><a href="#travelindia">Travel India</a></li></ul></div>
<div><h4>About</h4><ul><li><a href="#about">Who We Are</a></li><li><a href="#surgeons">Our Surgeons</a></li><li><a href="#hospitals">Affiliated Hospitals</a></li><li><a href="#careteam">Patient Care Team</a></li><li><a href="#safety">Safety & Quality</a></li></ul></div>
<div><h4>Gallery & resources</h4><ul><li><a href="#blog">Blog</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#results">Before & After</a></li><li><a href="#stories">Patient Stories</a></li><li><a href="#testimonials">Testimonials</a></li><li><a href="#faq">FAQ</a></li><li><a href="#costs">Surgery Costs</a></li></ul></div>
<div><h4>Contact</h4><ul><li><a href="#consult">Book a Virtual Consultation</a></li><li><a href="#contact">Contact</a></li><li><a href="https://www.instagram.com/janemedsurgical/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.youtube.com/@janemedsurgical/" target="_blank" rel="noopener">YouTube</a></li><li><a href="https://www.facebook.com/JaneMEDSURGICALINDIA" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://x.com/JaneMED26Qv7" target="_blank" rel="noopener">X (Twitter)</a></li></ul><h4 style="margin-top:22px">Other medical services</h4><ul><li><a href="#dentistry">Dentistry</a></li><li><a href="#laser-eye">Laser eye surgery</a></li></ul></div>`;

/* ================= PAGE ADDRESSES (real URLs) ================= */
const SITE = __DATA.site;
const TITLES = {home:"Specialised surgical care in India",consult:"Book a Virtual Consultation",contact:"Contact",international:"International Patients",journey:"Your Journey",whyindia:"Why India",travel:"Travel & Accommodation",visa:"India e-Visa for medical treatment",dentistry:"Dentistry",travelindia:"Travel India",gallery:"Gallery",recovery:"Recovery & Aftercare",about:"Who We Are",privacy:"Privacy policy",terms:"Terms of use",disclaimer:"Medical disclaimer","laser-eye":"Laser Eye Surgery","mommy-makeover":"Mommy Makeover",surgeons:"Our Surgeons",hospitals:"Affiliated Hospitals",careteam:"Patient Care Team",safety:"Safety & Quality",results:"Before & After",stories:"Patient Stories",testimonials:"Testimonials",faq:"International Patient FAQ",costs:"Surgery Costs",legal:"Legal",blog:"Blog",notfound:"Page not found"};
CAT_ORDER.forEach(k=>TITLES[k]=CATS[k].long);
const CAT_SLUG = {ffs:"facial-feminisation-surgery",vaginoplasty:"vaginoplasty",breast:"breast-surgery",body:"body-contouring",hair:"hair-transplant"};
const slugify = s => String(s).toLowerCase().replace(/°/g,"").replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const PATHS = {home:"/", consult:"/book-consultation/", contact:"/contact/", international:"/international-patients/", journey:"/international-patients/your-journey/", whyindia:"/why-india/", travel:"/travel-and-accommodation/", visa:"/e-visa/", recovery:"/recovery-and-aftercare/", about:"/about/", who:"/about/", surgeons:"/surgeons/", hospitals:"/hospitals/", careteam:"/patient-care-team/", safety:"/safety-and-quality/", results:"/before-and-after/", stories:"/patient-stories/", testimonials:"/testimonials/", faq:"/faq/", costs:"/surgery-costs/", legal:"/legal/", privacy:"/privacy-policy/", terms:"/terms/", disclaimer:"/medical-disclaimer/", "mommy-makeover":"/mommy-makeover/", "laser-eye":"/laser-eye-surgery/", dentistry:"/dentistry/", travelindia:"/travel-india/", gallery:"/gallery/", blog:"/blog/", guides:"/blog/",
  "gallery-care":"/gallery/#patient-care","gallery-team":"/gallery/#our-team","gallery-procedures":"/gallery/#procedures","gallery-results":"/gallery/#results","gallery-campaigns":"/gallery/#campaigns"};
CAT_ORDER.forEach(k=>PATHS[k]="/"+CAT_SLUG[k]+"/");
Object.entries(PROCS).forEach(([k,p])=>PATHS[k]="/"+CAT_SLUG[p.cat]+"/"+slugify(p.name.replace(/ Vaginoplasty$/,""))+"/");
Object.keys(COUNTRIES).forEach(k=>PATHS["from-"+k]="/international-patients/"+k+"/");
(__DATA.guideSlugs||[]).forEach(([k,slug])=>PATHS[k]="/blog/"+slug+"/");
const fixLinks = html => html.replace(/href="#([\w-]+)"(\s+data-estimate)?/g,(m,k,est)=>{ const key=PROC_ALIAS[k]||k; const p=PATHS[key]; if(!p) return m; return est ? `href="${PATHS.consult}?estimate=1" data-estimate` : `href="${p}"`; });

/* Every page the site builds: key, address, page title, html */
function allPages(){
  const list=[];
  const add=(key,title,html)=>list.push({key,path:PATHS[key],title,html});
  Object.keys(P).filter(k=>!["notfound","blog"].includes(k)).forEach(k=>add(k,TITLES[k]||k,P[k]));
  Object.keys(PROCS).forEach(k=>add(k,PROCS[k].name,()=>procPage(k)));
  Object.keys(COUNTRIES).forEach(k=>add("from-"+k,`Surgery in India from ${COUNTRIES[k].name.replace(/^the /,"")}`,()=>countryPage(k)));
  add("blog","Blog",P.blog);
  POSTS.forEach(p=>list.push({key:"post", slug:p.slug, path:"/blog/"+p.slug+"/", title:p.title, html:()=>postPage(p.slug), post:p}));
  return list;
}
