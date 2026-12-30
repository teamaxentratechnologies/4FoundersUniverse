export interface FounderSocialConfig {
  id: string;
  name: string;
  firstName: string;
  instagram: string;
  handle: string;
  portfolio?: string;
}

export interface BusinessSocialConfig {
  id: string;
  name: string;
  instagram: string;
  handle: string;
  isAssociatedBrand?: boolean;
  associatedBrandName?: string;
  associationNote?: string;
  footerGroupLabel?: string;
}

export interface SocialMediaConfiguration {
  founders: FounderSocialConfig[];
  businesses: BusinessSocialConfig[];
}

export const socialMediaConfig: SocialMediaConfiguration = {
  founders: [
    {
      id: 'shubham-dalvi',
      name: 'Shubham Dalvi',
      firstName: 'Shubham',
      instagram: 'https://www.instagram.com/shubham_dalvi2002/',
      handle: '@shubham_dalvi2002',
      portfolio: 'https://shubhamdalviportfolio.vercel.app/',
    },
    {
      id: 'om-gunjal',
      name: 'Om Gunjal',
      firstName: 'Om',
      instagram: 'https://www.instagram.com/oom.09_/',
      handle: '@oom.09_',
    },
    {
      id: 'nikhil-gunjal',
      name: 'Nikhil Gunjal',
      firstName: 'Nikhil',
      instagram: 'https://www.instagram.com/nikhilgunjal0014/',
      handle: '@nikhilgunjal0014',
    },
    {
      id: 'jay-gunjal',
      name: 'Jay Gunjal',
      firstName: 'Jay',
      instagram: 'https://www.instagram.com/jay_gunjal8283/',
      handle: '@jay_gunjal8283',
    },
  ],
  businesses: [
    {
      id: 'finaura-capital',
      name: 'FinAura Capital',
      instagram: 'https://www.instagram.com/finnauracapital/',
      handle: '@finnauracapital',
    },
    {
      id: 'axentra-technologies',
      name: 'Axentra Technologies',
      instagram: 'https://www.instagram.com/axentra.technologies/',
      handle: '@axentra.technologies',
    },
    {
      id: 'family-chicken-shop',
      name: 'Family Chicken Shop',
      instagram: 'https://www.instagram.com/fcs2.o/',
      handle: '@fcs2.o',
    },
    {
      id: 'gunjal-poultry-farm',
      name: 'Gunjal Poultry Farm',
      instagram: 'https://www.instagram.com/gunjalecpoultry/',
      handle: '@gunjalecpoultry',
    },
    {
      id: 'gunjal-enterprises-paper-distribution',
      name: 'Gunjal Enterprises – Paper Distribution',
      instagram: 'https://www.instagram.com/gunjalenterprises/',
      handle: '@gunjalenterprises',
      footerGroupLabel: 'Gunjal Enterprises',
    },
    {
      id: 'gunjal-enterprises-paper-manufacturing',
      name: 'Gunjal Enterprises – Paper Manufacturing',
      instagram: 'https://www.instagram.com/gunjalenterprises/',
      handle: '@gunjalenterprises',
    },
    {
      id: 'gunjal-battery',
      name: 'Gunjal Battery',
      instagram: 'https://www.instagram.com/exideindustries_ltd/',
      handle: '@exideindustries_ltd',
      isAssociatedBrand: true,
      associatedBrandName: 'Exide Industries Ltd.',
      associationNote:
        'Associated brand Instagram profile for Exide Battery Care. This is the Exide Industries brand page, not a verified Gunjal Battery account.',
    },
    {
      id: 'sevigonow',
      name: 'SevigoNow',
      instagram: 'https://www.instagram.com/sevigonow/',
      handle: '@sevigonow',
    },
  ],
};

export function getFounderSocial(
  founderId: string
): FounderSocialConfig | undefined {
  return socialMediaConfig.founders.find((item) => item.id === founderId);
}

export function getBusinessSocial(
  businessId: string
): BusinessSocialConfig | undefined {
  return socialMediaConfig.businesses.find((item) => item.id === businessId);
}

/**
 * Deduplicated business Instagram entries for concise footer presentation
 * (e.g. Gunjal Enterprises shares a single official Instagram across Distribution & Manufacturing).
 */
export const footerBusinessSocialLinks: BusinessSocialConfig[] =
  socialMediaConfig.businesses.filter((item, index, arr) => {
    const firstIdx = arr.findIndex(
      (candidate) => candidate.instagram === item.instagram
    );
    return firstIdx === index;
  });
