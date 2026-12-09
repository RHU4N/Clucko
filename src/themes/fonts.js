export const fonts = {
    fontTitle: 'Fraunces',
    fontBody: 'Inter',
    fontEditorial: 'Literata',
    fontMono: 'Azeret Mono',
    fontMonoItalic: 'Azeret Mono Italic',
};

export const fontSizes = {
    size9: 9,
    size11: 11,
    size12: 12,
    size14: 14,
    size16: 16,
    size18: 18,
    size20: 20,
    size22: 22,
    size24: 24,
    size28: 28,
    size32: 32,
    size36: 36,
    size40: 40,
};

export const lineHeights = {
    height12: 12,
    height15: 15,
    height16: 16,
    height18: 18,
    height20: 20,
    height22: 22,
    height23: 23,
    height24: 24,
    height25: 25,
    height26: 26,
    height28: 28,
    height29: 29,
    height32: 32,
    height36: 36,
    height40: 40,
    height44: 44,
};

export const fontWeights = {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
};

export const typography = {
    // -=-=-=-=- display & headings -=-=-=-=-
    displayXL: {
        fontFamily: fonts.fontTitle,
        fontWeight: fontWeights.bold,
        fontSize: fontSizes.size36,
        lineHeight: lineHeights.height44,
        letterSpacing: 0,
    },
    displayL: {
        fontFamily: fonts.fontTitle,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size32,
        lineHeight: lineHeights.height40,
        letterSpacing: 0,
    },
    headingH1: {
        fontFamily: fonts.fontTitle,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size28,
        lineHeight: lineHeights.height36,
        letterSpacing: 0,
    },
    headingH2: {
        fontFamily: fonts.fontTitle,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size24,
        lineHeight: lineHeights.height32,
        letterSpacing: 0,
    },
    headingH3: {
        fontFamily: fonts.fontTitle,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size20,
        lineHeight: lineHeights.height28,
        letterSpacing: 0,
    },
    headingProduct: {
        fontFamily: fonts.fontTitle,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size18,
        lineHeight: lineHeights.height24,
        letterSpacing: 0,
    },

    // -=-=-=-=- body -=-=-=-=-
    bodyL: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size18,
        lineHeight: lineHeights.height26,
        letterSpacing: 0,
    },
    bodyM: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size16,
        lineHeight: lineHeights.height24,
        letterSpacing: 0,
    },
    bodyS: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height20,
        letterSpacing: 0,
    },
    bodyEditorial: {
        fontFamily: fonts.fontEditorial,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size16,
        lineHeight: lineHeights.height26,
        letterSpacing: 0,
    },
    bodyDescription: {
        fontFamily: fonts.fontEditorial,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height22,
        letterSpacing: 0,
    },

    // -=-=-=-=- labels -=-=-=-=-
    labelL: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size16,
        lineHeight: lineHeights.height22,
        letterSpacing: 0,
    },
    labelM: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height20,
        letterSpacing: 0,
    },
    labelS: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.medium,
        fontSize: fontSizes.size12,
        lineHeight: lineHeights.height16,
        letterSpacing: 0,
    },

    // -=-=-=-=- buttons -=-=-=-=-
    buttonXL: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.bold,
        fontSize: fontSizes.size20,
        lineHeight: lineHeights.height24,
        letterSpacing: 0,
    },
    buttonL: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size18,
        lineHeight: lineHeights.height24,
        letterSpacing: 0,
    },
    buttonM: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size16,
        lineHeight: lineHeights.height22,
        letterSpacing: 0,
    },
    buttonS: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height20,
        letterSpacing: 0,
    },

    // -=-=-=-=- inputs -=-=-=-=-
    inputValue: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size16,
        lineHeight: lineHeights.height24,
        letterSpacing: 0,
    },
    inputLabel: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.medium,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height20,
        letterSpacing: 0,
    },
    inputHelper: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size12,
        lineHeight: lineHeights.height18,
        letterSpacing: 0,
    },

    // -=-=-=-=- mono & prices -=-=-=-=-
    priceTotal: {
        fontFamily: fonts.fontMonoItalic,
        fontWeight: fontWeights.semiBold,
        fontStyle: 'italic',
        fontSize: fontSizes.size28,
        lineHeight: lineHeights.height36,
        letterSpacing: 0,
    },
    priceProduct: {
        fontFamily: fonts.fontMonoItalic,
        fontWeight: fontWeights.semiBold,
        fontStyle: 'italic',
        fontSize: fontSizes.size20,
        lineHeight: lineHeights.height28,
        letterSpacing: 0,
    },
    priceSmall: {
        fontFamily: fonts.fontMono,
        fontWeight: fontWeights.semiBold,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height20,
        letterSpacing: 0,
    },
    dataOrder: {
        fontFamily: fonts.fontMono,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size14,
        lineHeight: lineHeights.height20,
        letterSpacing: 0,
    },
    promotionTitle: {
        fontFamily: fonts.fontMonoItalic,
        fontWeight: fontWeights.semiBold,
        fontStyle: 'italic',
        fontSize: fontSizes.size24,
        lineHeight: lineHeights.height32,
        letterSpacing: 0,
    },

    // -=-=-=-=- captions & navigation -=-=-=-=-
    captionRegular: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.regular,
        fontSize: fontSizes.size12,
        lineHeight: lineHeights.height16,
        letterSpacing: 0,
    },
    navigationLabel: {
        fontFamily: fonts.fontBody,
        fontWeight: fontWeights.medium,
        fontSize: fontSizes.size12,
        lineHeight: lineHeights.height16,
        letterSpacing: 0,
    },
};
