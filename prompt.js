// prompt.js

// This line makes the 'collectionsDatabase' array available to any other file that imports it.
export const collectionsDatabase = [
  {
    title: "Content Creator Vibes",
    description: "Click-worthy thumbnails and backgrounds for every video niche to boost engagement.",
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1974&auto=format&fit=crop",
    categories: ["Social", "Video"],
    tier: "Pro",
    prompts: [
      {
        id: 'yt001',
        image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop',
        promptText: 'YouTube thumbnail background, vibrant gradient, abstract geometric shapes, empty space for text, high contrast, bold colors --ar 16:9',
        whyItWorks: 'Specifying the aspect ratio (`--ar 16:9`) is crucial for YouTube. "Empty space for text" tells the AI to create a composition that is easy to edit.'
      },
      {
        id: 'yt002',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726a?q=80&w=2070&auto=format&fit=crop',
        promptText: 'Gaming YouTube thumbnail, explosive background, neon glow, dynamic character pose, cinematic, "VS" graphic in the middle --ar 16:9',
        whyItWorks: 'Keywords like "explosive," "neon glow," and "cinematic" are perfect for the high-energy aesthetic of gaming channels.'
      },
      {
        id: 'ab001',
        image: 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?q=80&w=2070&auto=format&fit=crop',
        promptText: 'Subtle soft pastel gradient background, smooth transition, aura aesthetic, calming colors, 4K resolution',
        whyItWorks: '"Aura aesthetic" is a modern term that helps the AI generate trendy, soft-focus gradients ideal for wellness or tech brands.'
      },
      {
        id: 'ab002',
        image: 'https://images.unsplash.com/photo-1614850523011-8f49ffc73908?q=80&w=2070&auto=format&fit=crop',
        promptText: 'Holographic iridescent texture, shimmering light, metallic foil effect, vibrant neon reflections, abstract wallpaper',
        whyItWorks: '"Holographic" and "iridescent" are specific material properties that produce visually complex and eye-catching textures.'
      }
    ]
  },
  {
    title: "Couples and Connection",
    description: "Craft beautiful, memorable portraits that capture the connection between couples and groups.",
    thumbnail: "promptimages/family/image3.jpg",
    categories: ["People", "Family"],
    tier: "Pro",
    prompts: [
        {
            id: 'fam003',
            image: 'promptimages/family/image3.jpg',
            promptText: 'Photorealistic image of four close friends in their mid-30s standing on a city rooftop at sunset, laughing and holding drinks. Golden-hour lighting reflects on the skyline behind, cinematic tone, authenticity, and stylish urban energy captured in stunning realism.',
            whyItWorks: 'Keywords like "city rooftop," "golden-hour lighting," and "stylish urban energy" create a modern, dynamic, and authentic portrait of friendship.'
        },
        {
            id: 'fam001',
            image: 'promptimages/family/image1.jpg',
            promptText: '8K cinematic portrait of a family of five laughing together in a cozy living room. Warm evening sunlight filters through the curtains, highlighting the wooden floor and Christmas tree behind them. Natural smiles, casual winter outfits, balanced composition, high detail, emotional realism.',
            whyItWorks: 'Combining a "cozy living room" with "natural smiles" and "emotional realism" produces a warm, candid, and authentic indoor family moment.'
        },
        {
            id: 'fam002',
            image: 'promptimages/family/image2.jpg',
            promptText: 'Ultra-realistic outdoor portrait of three generations — grandparents, parents, and children — sitting on a picnic blanket in a sunny meadow. Soft focus background with blooming wildflowers, light breeze in their hair, relaxed clothing, genuine joy and connection in their faces.',
            whyItWorks: 'This prompt specifies an outdoor setting ("sunny meadow") and "three generations" to capture a relaxed, joyful, and timeless multi-generational family photo.'
        }
    ]
  },
  {
    title: "Creative Portraits",
    description: "Studio-quality headshots and creative portraits for artistic expression.",
    thumbnail: "promptimages/aipotrait/image7.jpg",
    categories: ["People", "Art"],
    tier: "Pro",
    prompts: [
        {
            id: 'p001',
            image: 'promptimages/aipotrait/image1.jpg',
            promptText: 'Hyper-realistic cinematic portrait of a thoughtful person gazing slightly off-camera, hair gently moving from an unseen breeze, soft volumetric lighting, subtle lens flare, photoreal pores and eyelashes, background blur like a Hollywood drama still.',
            whyItWorks: "Keywords like 'hyper-realistic', 'volumetric lighting', and 'Hollywood drama' guide the AI to create an emotionally charged, high-fidelity portrait with cinematic depth."
        },
        {
            id: 'p005',
            image: 'promptimages/aipotrait/image5.jpg',
            promptText: 'Realistic close-up of a young man with tousled hair wearing a black leather jacket, neon reflections from city lights bouncing off wet pavement behind. Slight smirk, cinematic rain atmosphere, cool-toned lighting, 8K detail, subtle lens flare, Sony A7R IV clarity.',
            whyItWorks: "Combining environmental cues ('neon reflections', 'cinematic rain') with technical specs ('Sony A7R IV clarity') creates a moody, high-detail urban portrait."
        },
        {
            id: 'p007',
            image: 'promptimages/aipotrait/image7.jpg',
            promptText: 'Cinematic portrait of a male artist in casual linen shirt, sleeves rolled, sitting in front of an unfinished canvas. Smudges of paint on his hands, golden afternoon light streaming through studio windows, subtle dust in air, shallow focus on expressive eyes, perfect texture realism.',
            whyItWorks: "Describing the subject's actions and environment ('smudges of paint', 'unfinished canvas') builds a narrative, resulting in a more authentic and story-driven portrait."
        },
        {
            id: 'p010',
            image: 'promptimages/aipotrait/image10.jpg',
            promptText: 'Ultra-realistic portrait of a young woman wearing a black satin dress, sitting at a grand piano under dim amber light. Hands resting on keys, reflection glows on piano surface, soft shadows outline jawline, film-grade focus, serene and melancholic tone.',
            whyItWorks: "Using keywords that evoke emotion ('serene and melancholic tone') and specific lighting ('dim amber light') creates a deeply atmospheric and artistic image."
        },
        {
            id: 'p013',
            image: 'promptimages/aipotrait/image13.jpg',
            promptText: 'Ultra-realistic portrait of a ballerina resting backstage, soft perspiration on forehead, pale pink dress reflecting warm stage lights. Slight exhaustion yet grace in posture, background of blurred curtains and faint spotlight halo, captured with Leica 90 mm cinematic lens.',
            whyItWorks: "Contrasting details like 'slight exhaustion yet grace' add emotional depth, while 'backstage' provides a narrative context for a compelling, behind-the-scenes portrait."
        }
    ]
  },
  {
    title: "Culture and Heritage",
    description: "Explore diverse cultures, traditions, and historical aesthetics with rich, detailed visuals.",
    thumbnail: "promptimages/halloween/image6.jpg",
    categories: ["People", "Art"],
    tier: "Free",
    prompts: [
        {
            id: 'hw006',
            image: 'promptimages/halloween/image6.jpg',
            promptText: 'Ultra-realistic portrait of a young woman wearing a detailed Day of the Dead makeup mask, surrounded by marigold flowers and candlelight. Warm soft focus, subtle background blur, cultural authenticity with artistic cinematic tones.',
            whyItWorks: 'Specifying a culturally rich theme like "Day of the Dead" with requests for "authenticity" and "artistic tones" results in a beautiful and respectful image.'
        },
        {
            id: 'p014',
            image: 'promptimages/aipotrait/image14.jpg',
            promptText: 'Cinematic portrait of a rugged explorer, early 40s, wearing a tan field jacket with a compass around his neck. Desert horizon blurred behind, sunlight glinting on dusty face, wind stirring collar, lifelike sand haze, high dynamic range realism.',
            whyItWorks: "Keywords like 'rugged explorer,' 'desert horizon,' and 'sand haze' build a strong character archetype and an adventurous, cinematic atmosphere."
        }
    ]
  },
  {
    title: "Faith and Inspiration",
    description: "Create serene, magical, and inspiring scenes with a focus on light and emotion.",
    thumbnail: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1932&auto=format&fit=crop",
    categories: ["Art", "Environments"],
    tier: "Free",
    prompts: [
      {
        id: 'fan001',
        image: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1932&auto=format&fit=crop',
        promptText: 'An enchanted forest at twilight, giant luminous mushrooms, magical glowing particles in the air, ancient mossy trees, a gentle stream with sparkling water, fantasy digital painting, epic and magical',
        whyItWorks: '"Luminous," "glowing," and "sparkling" are powerful adjectives that instruct the AI to add magical lighting effects, which are key to the fantasy genre.'
      },
      {
        id: 'fan002',
        image: 'https://images.unsplash.com/photo-1563712534293-87ad18359b34?q=80&w=2070&auto=format&fit=crop',
        promptText: 'Epic fantasy landscape of a floating celestial city above the clouds, impossible architecture with waterfalls cascading into the sky, majestic golden light, matte painting, Lord of the Rings inspired',
        whyItWorks: 'Referencing a well-known style ("Lord of the Rings inspired") and art form ("matte painting") gives the AI a strong visual target for creating an epic, cinematic landscape.'
      }
    ]
  },
  {
    title: "Fashion Photoshoot",
    description: "High-fashion concepts for lookbooks, magazines, and campaigns.",
    thumbnail: "promptimages/fashion/image1.jpg",
    categories: ["People", "Ads"],
    tier: "Pro",
    prompts: [
        {
            id: 'ef001',
            image: 'promptimages/fashion/image1.jpg',
            promptText: '8K ultra-realistic editorial portrait of a confident woman standing in a minimalist studio, wearing a flowing red satin gown with high slit. Dramatic softbox lighting creates cinematic shadows on a clean white background. Elegant pose, modern jewelry, wind effect in hair, flawless skin texture.',
            whyItWorks: 'A "minimalist studio" contrasts with a "flowing red satin gown" and "dramatic softbox lighting" to create a high-impact, modern, and clean fashion shot.'
        },
        {
            id: 'ef002',
            image: 'promptimages/fashion/image2.jpg',
            promptText: 'Photorealistic fashion editorial of a male model in tailored charcoal suit and black turtleneck, leaning against a concrete wall. Urban background with blurred city lights, moody blue tones, cinematic realism, high-end magazine aesthetic emphasizing sophistication and structure.',
            whyItWorks: 'The combination of "tailored charcoal suit," "concrete wall," and "moody blue tones" creates a sophisticated, high-end urban fashion aesthetic for a magazine look.'
        },
        {
            id: 'ef003',
            image: 'promptimages/fashion/image3.jpg',
            promptText: 'Cinematic editorial shot of two female models walking through a Parisian street in winter coats and heels. Soft overcast light, cobblestone reflections after rain, muted color grading, authentic movement, and subtle emotion — the essence of timeless street fashion.',
            whyItWorks: 'Specifying a location ("Parisian street") and atmosphere ("reflections after rain") produces an evocative, story-driven, and timeless street style image.'
        },
        {
            id: 'ef004',
            image: 'promptimages/fashion/image4.jpg',
            promptText: '8K editorial group portrait of four diverse models standing in symmetry under golden-hour sunlight, each wearing bold couture outfits with textures of silk, leather, and lace. Dusty warm tones, cinematic atmosphere, natural poses radiating unity and luxury.',
            whyItWorks: '"Diverse models," "bold couture outfits," and "golden-hour sunlight" combine to create a luxurious, unified, and visually rich high-fashion group shot.'
        }
    ]
  },
  {
    title: "Instructions",
    description: "Create hyper-realistic renders of modern and futuristic buildings.",
    thumbnail: "promptimages/arch/image1.jpg",
    categories: ["Environments", "Industry"],
    tier: "Pro",
    prompts: [
        {
            id: 'arch001',
            image: 'promptimages/arch/image1.jpg',
            promptText: '8K ultra-realistic architectural rendering of a modern luxury villa at sunset. Floor-to-ceiling glass walls, warm interior lighting spilling out, infinity pool reflecting the sky. Lush landscaping, minimal furniture visible through the glass, cinematic atmosphere, high dynamic range detail.',
            whyItWorks: 'Using "architectural rendering" with specific details like an "infinity pool reflecting the sky" produces a photorealistic and luxurious property image perfect for marketing.'
        },
        {
            id: 'arch002',
            image: 'promptimages/arch/image2.jpg',
            promptText: 'Photorealistic interior visualization of a Scandinavian living room with white oak floors, neutral palette, and sunlight streaming through large windows. Soft shadows, realistic textures on wood and fabric, minimalist furniture arrangement, and perfect ambient occlusion for natural realism.',
            whyItWorks: 'Interior design keywords like "Scandinavian" and rendering terms like "ambient occlusion" create a bright, clean, and highly realistic interior shot.'
        },
        {
            id: 'arch003',
            image: 'promptimages/arch/image3.jpg',
            promptText: 'Ultra-detailed exterior visualization of a futuristic skyscraper with glass and titanium panels reflecting clouds. Aerial angle shot with sun flare, realistic atmospheric haze, and people walking below for scale. Cinematic tone and clean architectural composition.',
            whyItWorks: 'An "aerial angle shot" of a "futuristic skyscraper" with details like "atmospheric haze" and "people for scale" produces a dynamic, large-scale architectural concept.'
        }
    ]
  },
  {
    title: "Lifestyle Moments",
    description: "Authentic, candid scenes of everyday life, perfect for branding and social media.",
    thumbnail: "promptimages/aipotrait/image2.jpg",
    categories: ["People", "Social"],
    tier: "Pro",
    prompts: [
        {
            id: 'p002',
            image: 'promptimages/aipotrait/image2.jpg',
            promptText: 'Ultra-realistic portrait of a young woman in her late 20s wearing a soft beige turtleneck, standing beside a fogged café window at dawn. Warm morning light caresses her freckled cheeks, subtle reflection glows on the glass. Depth-of-field cinematic blur, Canon R5 85 mm lens, natural expression of quiet confidence.',
            whyItWorks: "Specifying a camera lens ('Canon R5 85 mm') and lighting ('warm morning light') creates a soft, intimate scene with professional-grade photographic qualities."
        },
        {
            id: 'p009',
            image: 'promptimages/aipotrait/image9.jpg',
            promptText: 'Portrait of a man with mid-length brown hair wearing a denim jacket, standing at a windy seaside cliff. Overcast sky diffuses natural light, hair tousled by breeze, salt mist in air, realistic moisture on skin, muted color palette, 8K cinematic clarity.',
            whyItWorks: "Atmospheric elements like 'windy seaside cliff' and 'overcast sky' combined with a 'muted color palette' produce a dramatic, moody, and cinematic outdoor shot."
        },
        {
            id: 'p011',
            image: 'promptimages/aipotrait/image11.jpg',
            promptText: 'Photoreal portrait of a middle-aged man in casual wool sweater, sitting by a fireplace reading a book. Warm orange glow lighting half his face, deep shadows shaping features, visible paper texture, cinematic softness, cozy mood captured in perfect detail.',
            whyItWorks: "Describing the light source ('fireplace') and mood ('cozy') produces a warm, intimate portrait with realistic textures and dramatic shadows."
        },
        {
            id: 'p015',
            image: 'promptimages/aipotrait/image15.jpg',
            promptText: 'Hyper-realistic close-up of a woman with curly auburn hair, freckles across nose, wearing a light scarf, outdoor soft cloudy light creating balanced tones. Background of blurred green park, Canon EF 85 mm f/1.2 aesthetic, emotional depth and photographic precision.',
            whyItWorks: "Mentioning a specific lens aesthetic ('Canon EF 85 mm f/1.2') along with natural features ('freckles') results in a soft, flattering, and emotionally resonant close-up with a professional bokeh effect."
        }
    ]
  },
  {
    title: "LinkedIn Profiles",
    description: "Clean, professional studio-quality headshots for LinkedIn, websites, and corporate branding.",
    thumbnail: "promptimages/aipotrait/image12.jpg",
    categories: ["People", "Social"],
    tier: "Pro",
    prompts: [
        {
            id: 'p012',
            image: 'promptimages/aipotrait/image12.jpg',
            promptText: '8K studio portrait of a young woman with long brown hair tied neatly, wearing minimalist white blazer. Clean gray background, symmetrical composition, key light from left side highlighting contours, ultra-sharp focus on eyes, subtle lip gloss, editorial elegance and modern calm.',
            whyItWorks: "'Editorial elegance' and technical lighting terms like 'key light' guide the AI to create a clean, modern, and professional studio shot suitable for magazines."
        },
        {
            id: 'p003',
            image: 'promptimages/aipotrait/image3.jpg',
            promptText: '8K cinematic portrait of a man in his early 30s wearing a charcoal suit, standing under soft office lighting. Behind him, blurred skyline through floor-to-ceiling windows. Eyes focused, calm intensity, natural skin tone, shallow depth, Leica SL2 color balance, realistic texture on hair and suit fabric',
            whyItWorks: "Mentioning a specific camera model ('Leica SL2') and setting details ('blurred skyline') produces a corporate yet sophisticated portrait with incredible texture and realism."
        },
        {
            id: 'p008',
            image: 'promptimages/aipotrait/image8.jpg',
            promptText: 'Hyper-detailed portrait of a young female scientist in a modern lab, lab coat open over pale-blue shirt, background softly glowing with monitors. Reflections in her glasses, focused gaze, balanced cool-white lighting, Canon 50 mm realism, lifelike tone and subtle cinematic composition.',
            whyItWorks: "Specific details like 'reflections in her glasses' and a professional setting ('modern lab') add authenticity and create a highly detailed, believable character portrait."
        }
    ]
  },
  {
    title: "Personal Branding",
    description: "Dynamic portraits that capture your unique personality and professional identity.",
    thumbnail: "promptimages/aipotrait/image6.jpg",
    categories: ["People", "Social"],
    tier: "Pro",
    prompts: [
      {
        id: 'p006',
        image: 'promptimages/aipotrait/image6.jpg',
        promptText: '8K ultra-realistic portrait of a woman in a red evening gown, standing under crystal chandeliers. Light dances across polished marble floor, catching her earrings. Sharp focus on eyes, smooth background blur, natural skin reflections, Hollywood glamour mood, photoreal HDR finish.',
        whyItWorks: "'Hollywood glamour' and specific textures like 'crystal chandeliers' and 'polished marble' create a luxurious and elegant scene with high dynamic range."
      },
      {
        id: 'p003',
        image: 'promptimages/aipotrait/image3.jpg',
        promptText: '8K cinematic portrait of a man in his early 30s wearing a charcoal suit, standing under soft office lighting. Behind him, blurred skyline through floor-to-ceiling windows. Eyes focused, calm intensity, natural skin tone, shallow depth, Leica SL2 color balance, realistic texture on hair and suit fabric',
        whyItWorks: "Mentioning a specific camera model ('Leica SL2') and setting details ('blurred skyline') produces a corporate yet sophisticated portrait with incredible texture and realism."
      },
      {
        id: 'p008',
        image: 'promptimages/aipotrait/image8.jpg',
        promptText: 'Hyper-detailed portrait of a young female scientist in a modern lab, lab coat open over pale-blue shirt, background softly glowing with monitors. Reflections in her glasses, focused gaze, balanced cool-white lighting, Canon 50 mm realism, lifelike tone and subtle cinematic composition.',
        whyItWorks: "Specific details like 'reflections in her glasses' and a professional setting ('modern lab') add authenticity and create a highly detailed, believable character portrait."
      }
    ]
  },
  {
    title: "Product Studio",
    description: "High-end visuals for e-commerce, ads, and marketing campaigns.",
    thumbnail: "promptimages/productstudio/image3.jpg",
    categories: ["Commerce", "Ads"],
    tier: "Pro",
    prompts: [
        {
            id: 'ps004',
            image: 'promptimages/productstudio/image1.jpg',
            promptText: '8K studio render of a luxury wristwatch on a matte black surface, surrounded by soft white reflections. Precise rim lighting highlights brushed metal texture and sapphire glass. Shallow depth of field, perfect exposure balance, minimalistic elegance inspired by Rolex advertising.',
            whyItWorks: "Referencing a specific brand like 'Rolex' and using technical terms like 'rim lighting' provides the AI with a clear, high-end commercial aesthetic to replicate."
        },
        {
            id: 'ps005',
            image: 'promptimages/productstudio/image2.jpg',
            promptText: 'Photorealistic product shot of wireless headphones suspended mid-air, surrounded by soft light fog. Clean monochrome background, visible metal and leather texture, reflections balanced perfectly for contrast, cinematic tone used in Apple-style promotional visuals.',
            whyItWorks: "Citing 'Apple-style visuals' is a powerful shortcut for achieving a clean, minimalist, and modern tech product look."
        },
        {
            id: 'ps006',
            image: 'promptimages/productstudio/image3.jpg',
            promptText: 'Ultra-realistic image of a perfume bottle standing on polished marble, with water droplets and light rays passing through translucent glass. Golden reflections from below, cinematic luxury atmosphere, shallow focus with realistic lens bokeh, 8K studio-grade lighting.',
            whyItWorks: "Combining textures like 'polished marble' with elements like 'water droplets' and 'translucent glass' creates a sense of luxury, freshness, and high quality."
        },
        {
            id: 'ps007',
            image: 'promptimages/productstudio/image4.jpg',
            promptText: '8K studio shot of a sleek smartphone placed on a reflective obsidian slab, surrounded by floating light streaks. Edge-lit display glow, metallic texture visible, minimalist Apple-level design aesthetic, cinematic HDR tone mapping.',
            whyItWorks: "Using 'Apple-level design' and describing dynamic elements like 'floating light streaks' results in a futuristic and premium-looking tech advertisement."
        },
        {
            id: 'ps008',
            image: 'promptimages/productstudio/image5.jpg',
            promptText: 'Photorealistic product photo of a leather handbag on a textured beige background, soft window lighting from one side, faint shadows cast for realism. Stitching details crisp, gold clasp shining subtly, balanced editorial color palette.',
            whyItWorks: "Specifying 'stitching details' and an 'editorial color palette' guides the AI to produce a high-fashion, magazine-quality shot that emphasizes craftsmanship."
        },
        {
            id: 'ps009',
            image: 'promptimages/productstudio/image6.jpg',
            promptText: 'High-end studio render of a bottle of red wine with condensation, cork placed beside on rustic wooden surface. Soft side lighting revealing glass curvature, blurred grapes and vine leaves behind, rich cinematic tone and realistic reflections.',
            whyItWorks: "Details like 'condensation' and a 'rustic wooden surface' add a layer of realism and atmosphere, making the product feel more tangible and appealing."
        },
        {
            id: 'ps010',
            image: 'promptimages/productstudio/image7.jpg',
            promptText: 'Ultra-realistic image of luxury sneakers floating against a gradient backdrop. Ground shadow soft, reflections minimal, details on fabric and laces visible, subtle light bloom. Designed in Nike editorial style with dynamic 3-point studio lighting.',
            whyItWorks: "Invoking the 'Nike editorial style' and specifying '3-point studio lighting' creates a dynamic, clean, and professional image perfect for modern sportswear ads."
        },
        {
            id: 'ps011',
            image: 'promptimages/productstudio/image8.jpg',
            promptText: '8K cinematic product shot of a silver laptop opened at a 45° angle on a black glass table. Ambient lighting outlining slim edges, illuminated keyboard, faint blue reflections, professional tech-advert aesthetic, razor-sharp detailing.',
            whyItWorks: "Focusing on specific lighting details like 'ambient lighting outlining slim edges' and an 'illuminated keyboard' effectively highlights the product's design features."
        },
        {
            id: 'ps012',
            image: 'promptimages/productstudio/image9.jpg',
            promptText: 'Studio portrait of luxury fragrance bottle on silky fabric backdrop, spotlight beam from top creating elegant shadows. Glass transparency, subtle vapor in air, realistic reflections, inspired by Dior and Chanel advertising tone.',
            whyItWorks: "Referencing iconic luxury brands like 'Dior and Chanel' alongside elements like 'silky fabric' instantly sets a mood of elegance and sophistication."
        },
        {
            id: 'ps013',
    
            image: 'promptimages/productstudio/image10.jpg',
            promptText: 'Photorealistic product render of a new smartphone beside wireless earbuds on a satin black cloth. Controlled 3-point lighting emphasizing edges, gentle specular highlights, balanced reflections, modern high-tech advertisement mood.',
            whyItWorks: "Using technical lighting terms like 'specular highlights' and specifying textures like 'satin black cloth' helps create a polished, high-tech visual."
        }
    ]
  },
  {
    title: "Seniors and Wisdom",
    description: "Dignified, realistic portraits that capture the beauty and character of maturity.",
    thumbnail: "promptimages/aipotrait/image4.jpg",
    categories: ["People", "Family"],
    tier: "Pro",
    prompts: [
        {
            id: 'p004',
            image: 'promptimages/aipotrait/image4.jpg',
            promptText: 'Portrait of a mature woman with short silver hair, wearing a flowing white blouse. Sunlight from a half-open curtain paints gold across her face. Gentle smile, fine wrinkles visible, minimal makeup, lifelike tone mapping, Hasselblad 100 mm lens realism, tranquil and dignified atmosphere.',
            whyItWorks: "Details like 'fine wrinkles visible' and a high-end lens ('Hasselblad 100 mm') instruct the AI to generate a dignified, realistic portrait that embraces natural beauty."
        },
        {
            id: 'p011',
            image: 'promptimages/aipotrait/image11.jpg',
            promptText: 'Photoreal portrait of a middle-aged man in casual wool sweater, sitting by a fireplace reading a book. Warm orange glow lighting half his face, deep shadows shaping features, visible paper texture, cinematic softness, cozy mood captured in perfect detail.',
            whyItWorks: "Describing the light source ('fireplace') and mood ('cozy') produces a warm, intimate portrait with realistic textures and dramatic shadows."
        }
    ]
  },
  {
    title: "Trend Lab (Rotating Category)",
    description: "Explore seasonal and trending aesthetics, starting with spooky Halloween vibes.",
    thumbnail: "promptimages/halloween/image1.jpg",
    categories: ["Seasonal", "Events"],
    tier: "Free",
    prompts: [
        {
            id: 'hw001',
            image: 'promptimages/halloween/image1.jpg',
            promptText: '8K ultra-realistic portrait of a mysterious woman dressed as a gothic witch standing under a full moon. Her black velvet gown flows in the wind, candlelight flickering around. Misty forest background, glowing pumpkins, and swirling fog create a cinematic Halloween atmosphere.',
            whyItWorks: 'Combining classic elements like a "gothic witch" and "full moon" with "cinematic atmosphere" creates a rich, moody, and instantly recognizable Halloween scene.'
        },
        {
            id: 'hw002',
            image: 'promptimages/halloween/image2.jpg',
            promptText: 'Photorealistic studio shot of a carved pumpkin glowing from within, placed on a rustic wooden table with scattered candy and dry autumn leaves. Warm, moody lighting with cinematic shadows, bokeh in the background, and realistic wax drips from nearby candles.',
            whyItWorks: 'Focusing on a classic subject with specific details like "scattered candy" and "wax drips" produces a warm, atmospheric still life perfect for the season.'
        },
        {
            id: 'hw003',
            image: 'promptimages/halloween/image3.jpg',
            promptText: 'Ultra-detailed portrait of a vampire gentleman in a Victorian suit with a red silk cape, standing inside an old stone castle lit by torches. His eyes glow faintly crimson, and subtle mist creeps along the floor. Realistic lighting, polished textures, and 8K sharp focus.',
            whyItWorks: 'This prompt builds a classic horror character with specific details about clothing ("Victorian suit") and environment ("old stone castle") for a complete narrative.'
        },
        {
            id: 'xmas001',
            image: 'promptimages/christmas/image1.jpg',
            promptText: '8K ultra-realistic portrait of a joyful family gathered beside a glowing Christmas tree, golden fairy lights reflecting on their faces. Snow falls softly through the window behind, gifts wrapped in red and silver under the tree, cozy fireplace crackling, cinematic warmth and authentic emotion.',
            whyItWorks: 'This prompt combines specific details like a "glowing Christmas tree" and "crackling fireplace" with emotional keywords like "joyful" and "cinematic warmth" to create a perfect holiday scene.'
        },
        {
            id: 'xmas002',
            image: 'promptimages/christmas/image2.jpg',
            promptText: 'Photorealistic image of Santa Claus in a richly detailed red velvet suit with gold embroidery, holding a glowing snow globe that shows a miniature village inside. Background filled with twinkling lights, magical sparkles, and soft snowflakes drifting in the air.',
            whyItWorks: 'Keywords like "richly detailed," "glowing snow globe," and "magical sparkles" instruct the AI to create a classic, fantastical, and highly detailed portrait of Santa Claus.'
        }
    ]
  }
];