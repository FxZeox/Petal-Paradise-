const stripEmojiAndExtraSpaces = (value: string) =>
  value
    .replace(
      /[\u{1f000}-\u{1ffff}\u{2600}-\u{27bf}\u{fe0f}\u{200d}]/gu,
      ''
    )
    .replace(/\s+/g, ' ')
    .trim();

const titleCase = (value: string) =>
  value
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const priceLine = (price?: number) =>
  typeof price === 'number' && Number.isFinite(price)
    ? ` Available for Rs ${price.toLocaleString()}.`
    : '';

const LISTING_DESCRIPTIONS: Record<string, string> = {
  '69e371c5622447887a9f9e3c':
    'A black-and-gold jewelry bouquet wrapped like a gift, filled with hair claws, jhumka-style earrings, rings, and keepsake cards in black and maroon tones. It is made for birthdays, surprises, and anyone who loves pretty accessories with a polished finish.',
  '69e3711f622447887a9f9e39':
    'A personalized purple name bracelet with letter beads, glitter accents, rhinestone spacers, and a dangling butterfly charm on silver chains. Customize the name and favorite color for a meaningful everyday piece or a thoughtful gift.',
  '69d8df976e0db87d65736dc5':
    'A black mini gift bouquet with Lay’s, a chocolate bar, jewelry cards, a flower claw clip, and a soft bow finish. It can be customized around the snacks and little treasures your loved one will enjoy most.',
  '69d8df286e0db87d65736dc1':
    'A full snack bouquet wrapped in black and gold, packed with Lay’s, chocolates, biscuits, and colorful treat packets. Share your wish list and we will style the bouquet around the flavors you want to gift.',
  '69d16c936ea1695ad50fd078':
    'A delicate silver initial necklace with a letter pendant, made to keep a close one’s name near the heart. Choose the alphabet that feels personal and wear it as a simple everyday keepsake.',
  '69d16c326ea1695ad50fd075':
    'A petite black rose bouquet with three satin blooms, dark wrapping, and a slim ribbon tie. It is a sweet, compact gift for a beautiful start, a thank-you, or a small surprise.',
  '69d16bc46ea1695ad50fd072':
    'A mint Eid bouquet with teal scrunchies, a chocolate bar, jewelry, a hair claw, and a cream bow. It is a festive Eidi-style gift for besties, cousins, and anyone special.',
  '69d16b436ea1695ad50fd06f':
    'A crystal gajra set with shimmering bangles and hanging bead tassels, styled for mehndi, weddings, and festive outfits. The icy sparkle catches the light and completes a traditional look.',
  '69d16abf6ea1695ad50fd06c':
    'A mini blue snack bouquet with chocolate bars and biscuit packs, finished with a white ribbon. It is a cheerful little gift for nieces, nephews, and anyone with a sweet tooth.',
  '69d16a546ea1695ad50fd069':
    'A pink mini rose bouquet with glittered satin blooms, gold-lined wrapping, and a matching bow. Soft, pretty, and gift-ready for birthdays, surprises, and everyday sweetness.',
  '69cbe1f68531f29b3b113435':
    'A 7-piece hijab gift box with neatly rolled scarves in your chosen colors, finished with tiny pins and bows. Pick the shades that suit your hijabi and gift a full coordinated set.',
  '69cbe1738531f29b3b113432':
    'A blush crystal gajra bracelet set with stacked sparkling bangles and dangling bead drops. It is made to sit beautifully with festive outfits, mehndi looks, and celebration wear.',
  '69cbe0ad8531f29b3b11342f':
    'A classic white pearl bracelet finished with a gold-and-white bow charm. Simple, elegant, and easy to wear with both casual outfits and dressier looks.',
  '69cbd74c9cc58be239507d61':
    'A single black rose bouquet in frosted white wrapping with a black satin bow. Color customization is available, so the rose can match the mood of the gift.',
  '69cbd7089cc58be239507d5e':
    'A chocolate bouquet of Cadbury Dairy Milk bars with red and cream ribbon roses, wrapped in blush paper. It is a sweet gift for anyone who loves chocolate as much as flowers.',
  '69cbd6ad9cc58be239507d5b':
    'A large snack bouquet with chips, chocolates, biscuits, and ribbon roses, wrapped in pink and gold. Customize the treats to fit the occasion and the budget.',
  '69cbd5e59cc58be239507d58':
    'A bridal hair-bun floral band with deep red roses and pearl detailing, made to sit over a bun or dupatta look. It can be customized to match the bride’s outfit.',
  '69cbd50a9cc58be239507d55':
    'A pair of pink beaded gajra bracelets with gold accents and floral danglers. Wear them as a matching set and customize the colors to suit the outfit.',
  '69cbd48f9cc58be239507d51':
    'A pair of black beaded jhumka earrings with gold hooks and a traditional drop finish. Other colors are available to match festive and everyday outfits.',
  '69cbd3669cc58be239507d4e':
    'A clear crystal gajra bracelet with maroon bead accents and silver chain drops. Color customization is available so it can follow your preferred palette.',
  '69cbd3299cc58be239507d4b':
    'A set of customized pens in assorted colors with a smooth matte finish and silver clip. Choose the colors you like for gifting, study desks, or party favors.',
  '69cbd2ad9cc58be239507d48':
    'A single pink crystal gajra bracelet with gold beadwork and dangling floral charms. All colors can be requested so the piece matches the outfit.',
  '69cac0400c2c95781d5e9820':
    'A cream ribbon floral crown for hijabis, finished with satin roses, pearl strands, and hanging ribbon ties. It is a soft festive accessory and a thoughtful gift.',
  '69cabbd5578e6237c17b610c':
    'A black beaded initial bracelet with letter beads and a tiny heart accent. Personalize the letters to keep a loved one’s name close on the wrist.',
  '69cabb96578e6237c17b6109':
    'A magnetic heart pendant set in gold and silver tones, designed so the two halves meet as one. Gift it as a matching pair for someone close.',
  '69cabb3c578e6237c17b6106':
    'A mother-and-daughter duo of red ribbon rose gajra sets with white floral accents and satin ties. Matching sizes make it easy to twin for events and photos.',
  '69cabad3578e6237c17b6103':
    'A yellow-orange ribbon gajra set with satin roses, pearl centers, and long ribbon falls. It is made for mayun, mehndi, and other festive functions.',
  '69caba8a578e6237c17b6100':
    'A simple black-and-white beaded bracelet with a pearl bow detail. Clean, sober, and easy to wear as an everyday charm piece.',
  '69caba58578e6237c17b60fd':
    'A matching ghost pendant necklace set with one white charm and one black charm on silver chains. It is a playful pair gift for someone who is always close.',
  '69cab9e2578e6237c17b60fa':
    'A soulmate bond bracelet pair in black and white beads, made to be shared between two people. Simple, matching, and meaningful for best friends or partners.',
  '69cab98f578e6237c17b60f7':
    'A panda bracelet pair with black and white beads and cute panda charms. A sweet matching gift for a bestie or sibling.',
  '69cab8fe6380891376e16163':
    'A baby-pink ribbon floral gajra pair with satin roses, silver floral sprigs, and bow ties. Custom colors are available for mayun, nikkah, and festive wear.',
  '69caa7bcf18cc0cc127ca82e':
    'A cream ribbon floral crown with layered satin roses and gold bud accents. It is a forever-flower hair accessory for hijabis and special occasions.',
  '69caa3552d215105814f6222':
    'A purple-and-gold snack bouquet filled with chips, chocolates, and biscuit packs, tied with a gold bow. It is styled as a generous treat gift under a set budget.',
  '69caa1a2bc1fcf6e72b717f9':
    'A snack bouquet in black butterfly wrap, packed with Lay’s, Kurkure, chocolates, and biscuits. Built around favorite snacks for birthdays and surprise gifting.',
  '69c92ee6dba04a6a9ff17345':
    'A bridal green floral gajra set with pearl-edged roses, matching rings, and hanging pearl strands. It is made for nikkah, mehndi, and full traditional styling.',
};

const looksLikeFullDescription = (value: string) => {
  const words = value.split(/\s+/).filter(Boolean);
  const hasEmoji = /[\u{1f000}-\u{1ffff}\u{2600}-\u{27bf}]/u.test(value);
  return words.length >= 18 && !hasEmoji;
};

export function buildDefaultProductDescription(
  name: string,
  price?: number,
  productId?: string
) {
  if (productId && LISTING_DESCRIPTIONS[productId]) {
    return `${LISTING_DESCRIPTIONS[productId]}${priceLine(price)}`;
  }

  const cleanName = stripEmojiAndExtraSpaces(name);
  const normalized = cleanName.toLowerCase();
  const priced = priceLine(price);

  if (normalized.includes('jewelry bouquet') || normalized.includes('jwelery bouquet')) {
    return `A gift-wrapped jewelry bouquet filled with pretty accessories and keepsake details, styled for birthdays and surprise gifting.${priced}`;
  }

  if (normalized.includes('name bracelet')) {
    return `A personalized name bracelet with letter beads and charming details, made to feel special for everyday wear or gifting.${priced}`;
  }

  if (normalized.includes('snack') && normalized.includes('bouquet')) {
    return `A handcrafted snack bouquet packed with favorite treats and wrapped like a gift, ready to customize for the occasion.${priced}`;
  }

  if (normalized.includes('chocolate') && normalized.includes('bouquet')) {
    return `A chocolate bouquet arranged with sweet bars and floral wrapping, perfect for gifting someone with a sweet tooth.${priced}`;
  }

  if (normalized.includes('mini bouquet') || normalized.includes('mini bouquets')) {
    return `A petite handcrafted bouquet with a soft gift finish, made for small surprises, thank-yous, and pretty celebrations.${priced}`;
  }

  if (normalized.includes('bouquet') || normalized.includes('rose')) {
    return `A handcrafted flower bouquet with a polished wrap and bow, designed to feel gift-ready for special moments.${priced}`;
  }

  if (normalized.includes('gajra') && (normalized.includes('set') || normalized.includes('pair') || normalized.includes('duo'))) {
    return `A festive gajra set with floral or crystal detailing, made for mehndi, weddings, and traditional outfits.${priced}`;
  }

  if (normalized.includes('gajra')) {
    return `A handcrafted gajra bracelet with beadwork and a festive finish, made to stand out with celebration wear.${priced}`;
  }

  if (normalized.includes('hijab')) {
    return `A coordinated hijab gift set in chosen colors, packed neatly for everyday wear or a thoughtful present.${priced}`;
  }

  if (normalized.includes('crown') || normalized.includes('hairbun') || normalized.includes('hair bun')) {
    return `A ribbon floral hair accessory with a soft bridal finish, made to match festive and hijabi looks.${priced}`;
  }

  if (normalized.includes('jhumk')) {
    return `A pair of handcrafted jhumka earrings with a traditional drop finish, ready to match festive outfits.${priced}`;
  }

  if (normalized.includes('pendant') || normalized.includes('pendent') || normalized.includes('neck')) {
    return `A delicate pendant design with a graceful finish, perfect as a simple everyday keepsake or gift.${priced}`;
  }

  if (normalized.includes('pearl')) {
    return `A classic pearl bracelet with a clean, elegant finish that pairs easily with casual and dressy looks.${priced}`;
  }

  if (normalized.includes('panda') || normalized.includes('soulmate') || normalized.includes('pair')) {
    return `A matching bracelet pair designed to be shared, with a simple handcrafted finish for friends and loved ones.${priced}`;
  }

  if (normalized.includes('initial')) {
    return `A personalized initial piece made to keep a special letter or name close, perfect for everyday wear and gifting.${priced}`;
  }

  if (normalized.includes('pen')) {
    return `A set of customized pens in chosen colors, made for gifting, study desks, and thoughtful little presents.${priced}`;
  }

  if (normalized.includes('bracelet')) {
    return `A handcrafted ${cleanName || 'bracelet'} with a graceful finish, styled for gifting and everyday wear.${priced}`;
  }

  return `A handcrafted ${cleanName || 'Petal Paradise piece'} made with care and styled for gifting, celebrations, and everyday beauty.${priced}`;
}

export function normalizeProductDescription(
  description: string | undefined,
  name: string,
  price?: number,
  productId?: string
) {
  const trimmedDescription = description?.trim();

  if (trimmedDescription && looksLikeFullDescription(trimmedDescription)) {
    return trimmedDescription;
  }

  return buildDefaultProductDescription(name, price, productId);
}
