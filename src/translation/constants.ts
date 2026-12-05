import { ApplicationLanguage } from '@/__generated__/graphql';

export const LANGUAGE_CODE = {
  BN_IN: 'bn-IN',
  EN_IN: 'en-IN',
  EN_US: 'en-US',
  HI_IN: 'hi-IN',
  AS_IN: 'as-IN',
  GU_IN: 'gu-IN',
  KN_IN: 'kn-IN',
  KOK_IN: 'kok-IN',
  ML_IN: 'ml-IN',
  MR_IN: 'mr-IN',
  OR_IN: 'or-IN',
  PA_IN: 'pa-IN',
  SA_IN: 'sa-IN',
  TA_IN: 'ta-IN',
  TE_IN: 'te-IN',
  MAI_IN: 'mai-IN', // Maithili
  BGC_IN: 'bgc-IN', // Bajjika
  BHO_IN: 'bho-IN', // Bhojpuri
} as const;

export const LANGUAGE_TO_APPLICATION_LANGUAGE: Record<
  (typeof LANGUAGE_CODE)[keyof typeof LANGUAGE_CODE],
  keyof typeof ApplicationLanguage
> = {
  [LANGUAGE_CODE.BN_IN]: 'BnIn',
  [LANGUAGE_CODE.EN_IN]: 'EnIn',
  [LANGUAGE_CODE.EN_US]: 'EnUs',
  [LANGUAGE_CODE.HI_IN]: 'HiIn',
  [LANGUAGE_CODE.AS_IN]: 'AsIn',
  [LANGUAGE_CODE.GU_IN]: 'GuIn',
  [LANGUAGE_CODE.KN_IN]: 'KnIn',
  [LANGUAGE_CODE.KOK_IN]: 'KokIn',
  [LANGUAGE_CODE.ML_IN]: 'MlIn',
  [LANGUAGE_CODE.MR_IN]: 'MrIn',
  [LANGUAGE_CODE.OR_IN]: 'OrIn',
  [LANGUAGE_CODE.PA_IN]: 'PaIn',
  [LANGUAGE_CODE.SA_IN]: 'SaIn',
  [LANGUAGE_CODE.TA_IN]: 'TaIn',
  [LANGUAGE_CODE.TE_IN]: 'TeIn',
  [LANGUAGE_CODE.MAI_IN]: 'MaiIn', // Maithili
  [LANGUAGE_CODE.BGC_IN]: 'BgcIn', // Bajjika
  [LANGUAGE_CODE.BHO_IN]: 'BhoIn', // Bhojpuri
} as const satisfies Record<string, keyof typeof ApplicationLanguage>;

export const APPLICATION_LANGUAGE_TO_APP_LANGUAGE: Record<
  keyof typeof ApplicationLanguage,
  (typeof LANGUAGE_CODE)[keyof typeof LANGUAGE_CODE]
> = {
  BnIn: LANGUAGE_CODE.BN_IN,
  EnIn: LANGUAGE_CODE.EN_IN,
  EnUs: LANGUAGE_CODE.EN_US,
  HiIn: LANGUAGE_CODE.HI_IN,
  AsIn: LANGUAGE_CODE.AS_IN,
  GuIn: LANGUAGE_CODE.GU_IN,
  KnIn: LANGUAGE_CODE.KN_IN,
  KokIn: LANGUAGE_CODE.KOK_IN,
  MlIn: LANGUAGE_CODE.ML_IN,
  MrIn: LANGUAGE_CODE.MR_IN,
  OrIn: LANGUAGE_CODE.OR_IN,
  PaIn: LANGUAGE_CODE.PA_IN,
  SaIn: LANGUAGE_CODE.SA_IN,
  TaIn: LANGUAGE_CODE.TA_IN,
  TeIn: LANGUAGE_CODE.TE_IN,
  MaiIn: LANGUAGE_CODE.MAI_IN, // Maithili
  BgcIn: LANGUAGE_CODE.BGC_IN, // Bajjika
  BhoIn: LANGUAGE_CODE.BHO_IN, // Bhojpuri
};
