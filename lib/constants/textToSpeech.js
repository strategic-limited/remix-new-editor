import AmyImg from '../../public/static/images/faces/Amy.jpg';
import BrianImg from '../../public/static/images/faces/Brian.jpg';
import EmmaImg from '../../public/static/images/faces/Emma.jpg';
import GeraintImg from '../../public/static/images/faces/Geraint.jpg';
import IvyImg from '../../public/static/images/faces/Ivy.jpg';
import JoannaImg from '../../public/static/images/faces/Joanna.jpg';
import JoeyImg from '../../public/static/images/faces/Joey.jpg';
import JustinImg from '../../public/static/images/faces/Justin.jpg';
import KendraImg from '../../public/static/images/faces/Kendra.jpg';
import KevinImg from '../../public/static/images/faces/Kevin.jpg';
import KimberlyImg from '../../public/static/images/faces/Kimberly.jpg';
import MatthewImg from '../../public/static/images/faces/Matthew.jpg';
import NicoleImg from '../../public/static/images/faces/Nicole.jpg';
import RussellImg from '../../public/static/images/faces/Russell.jpg';
import SalliImg from '../../public/static/images/faces/Salli.jpg';

export const ENGINE_TYPE_VALUES = {
  STANDART: 'standard',
  NEURAL: 'neural',
};

export const LANGUAGES_VALUES = {
  ENUS: 'en-US',
  ENUS_STANDART: `en-US-${ENGINE_TYPE_VALUES.STANDART}`,
  ENUS_NEURAL: `en-US-${ENGINE_TYPE_VALUES.NEURAL}`,
  ENAU: 'en-AU',
  ENGB: 'en-GB',
  ENGBWLS: 'en-GB-WLS',
  ENIN: 'en-IN',
  ARB: 'arb',
  CMNCN: 'cmn-CN',
  DADK: 'da-DK',
  NLNL: 'nl-NL',
  FRFR: 'fr-FR',
  FRCA: 'fr-CA',
  DEDE: 'de-DE',
  HIIN: 'hi-IN',
  ISIS: 'is-IS',
  ITIT: 'it-IT',
  JAJP: 'ja-JP',
  KOKR: 'ko-KR',
  NBNO: 'nb-NO',
  PLPL: 'pl-PL',
  PTBR: 'pt-BR',
  PTBR_STANDART: `pt-BR-${ENGINE_TYPE_VALUES.STANDART}`,
  PTBR_NEURAL: `pt-BR-${ENGINE_TYPE_VALUES.NEURAL}`,
  PTPT: 'pt-PT',
  RORO: 'ro-RO',
  RURU: 'ru-RU',
  ESES: 'es-ES',
  ESMX: 'es-MX',
  ESUS: 'es-US',
  ESUS_STANDART: `es-US-${ENGINE_TYPE_VALUES.STANDART}`,
  ESUS_NEURAL: `es-US-${ENGINE_TYPE_VALUES.NEURAL}`,
  SVSE: 'sv-SE',
  TRTR: 'tr-TR',
  CYGB: 'cy-GB',
};

export const VOICES = {
  [LANGUAGES_VALUES.ENUS_STANDART]: [
    { label: 'Ivy/Female (child)', value: 'Ivy', img: IvyImg },
    { label: 'Joanna/Female', value: 'Joanna', img: JoannaImg },
    { label: 'Kendra/Female', value: 'Kendra', img: KendraImg },
    { label: 'Kimberly/Female', value: 'Kimberly', img: KimberlyImg },
    { label: 'Salli/Female', value: 'Salli', img: SalliImg },
    { label: 'Joey/Male', value: 'Joey', img: JoeyImg },
    { label: 'Justin/Male (child)', value: 'Justin', img: JustinImg },
    { label: 'Matthew/Male', value: 'Matthew', img: MatthewImg },
  ],
  [LANGUAGES_VALUES.ENUS_NEURAL]: [
    { label: 'Ivy/Female (child)', value: 'Ivy', img: IvyImg },
    { label: 'Joanna/Female', value: 'Joanna', img: JoannaImg },
    { label: 'Kendra/Female', value: 'Kendra', img: KendraImg },
    { label: 'Kimberly/Female', value: 'Kimberly', img: KimberlyImg },
    { label: 'Salli/Female', value: 'Salli', img: SalliImg },
    { label: 'Joey/Male', value: 'Joey', img: JoeyImg },
    { label: 'Justin/Male (child)', value: 'Justin', img: JustinImg },
    { label: 'Kevin/Male (child)', value: 'Kevin', img: KevinImg },
    { label: 'Matthew/Male', value: 'Matthew', img: MatthewImg },
  ],
  [LANGUAGES_VALUES.ENAU]: [
    { label: 'Nicole/Female', value: 'Nicole', img: NicoleImg },
    { label: 'Russell/Male', value: 'Russell', img: RussellImg },
  ],
  [LANGUAGES_VALUES.ENGB]: [
    { label: 'Amy/Female', value: 'Amy', img: AmyImg },
    { label: 'Emma/Female', value: 'Emma', img: EmmaImg },
    { label: 'Brian/Male', value: 'Brian', img: BrianImg },
  ],
  [LANGUAGES_VALUES.ENGBWLS]: [
    { label: 'Geraint/Male', value: 'Geraint', img: GeraintImg },
  ],

  [LANGUAGES_VALUES.ARB]: [
    { label: 'Zeina/Female', value: 'Zeina', img: '' },
  ],
  [LANGUAGES_VALUES.CMNCN]: [
    { label: 'Zhiyu/Female', value: 'Zhiyu', img: '' },
  ],
  [LANGUAGES_VALUES.DADK]: [
    { label: 'Naja/Female', value: 'Naja', img: '' },
    { label: 'Mads/Male', value: 'Mads', img: '' },
  ],
  [LANGUAGES_VALUES.NLNL]: [
    { label: 'Lotte/Female', value: 'Lotte', img: '' },
    { label: 'Ruben/Male', value: 'Ruben', img: '' },
  ],
  [LANGUAGES_VALUES.ENIN]: [
    { label: 'Aditi/Female', value: 'Aditi', img: '' },
    { label: 'Raveena/Female', value: 'Raveena', img: '' },
  ],
  [LANGUAGES_VALUES.FRFR]: [
    { label: 'Céline/Female', value: 'Céline', img: '' },
    { label: 'Léa/Female', value: 'Léa', img: '' },
    { label: 'Mathieu/Male', value: 'Mathieu', img: '' },
  ],
  [LANGUAGES_VALUES.FRCA]: [
    { label: 'Chantal/Female', value: 'Chantal', img: '' },
  ],
  [LANGUAGES_VALUES.DEDE]: [
    { label: 'Marlene/Female', value: 'Marlene', img: '' },
    { label: 'Vicki/Female', value: 'Vicki', img: '' },
    { label: 'Hans/Male', value: 'Hans', img: '' },
  ],
  [LANGUAGES_VALUES.HIIN]: [
    { label: 'Aditi/Female', value: 'Aditi', img: '' },
  ],
  [LANGUAGES_VALUES.ISIS]: [
    { label: 'Dóra/Female', value: 'Dóra', img: '' },
    { label: 'Karl/Male', value: 'Karl', img: '' },
  ],
  [LANGUAGES_VALUES.ITIT]: [
    { label: 'Carla/Female', value: 'Carla', img: '' },
    { label: 'Bianca/Female', value: 'Bianca', img: '' },
    { label: 'Giorgio/Male', value: 'Giorgio', img: '' },
  ],
  [LANGUAGES_VALUES.JAJP]: [
    { label: 'Mizuki/Female', value: 'Mizuki', img: '' },
    { label: 'Takumi/Male', value: 'Takumi', img: '' },
  ],
  [LANGUAGES_VALUES.KOKR]: [
    { label: 'Seoyeon/Female', value: 'Seoyeon', img: '' },
  ],
  [LANGUAGES_VALUES.NBNO]: [
    { label: 'Liv/Female', value: 'Liv', img: '' },
  ],
  [LANGUAGES_VALUES.PLPL]: [
    { label: 'Ewa/Female', value: 'Ewa', img: '' },
    { label: 'Maja/Female', value: 'Maja', img: '' },
    { label: 'Jacek/Male', value: 'Jacek', img: '' },
    { label: 'Jan/Male', value: 'Jan', img: '' },
  ],
  [LANGUAGES_VALUES.PTBR_STANDART]: [
    { label: 'Camila/Female', value: 'Camila', img: '' },
    { label: 'Vitória/Female', value: 'Vitória', img: '' },
    { label: 'Ricardo/Male', value: 'Ricardo', img: '' },
  ],
  [LANGUAGES_VALUES.PTBR_NEURAL]: [
    { label: 'Camila/Female', value: 'Camila', img: '' },
  ],
  [LANGUAGES_VALUES.PTPT]: [
    { label: 'Inês/Female', value: 'Inês', img: '' },
    { label: 'Cristiano/Male', value: 'Cristiano', img: '' },
  ],
  [LANGUAGES_VALUES.RORO]: [
    { label: 'Carmen/Female', value: 'Carmen', img: '' },
  ],
  [LANGUAGES_VALUES.RURU]: [
    { label: 'Tatyana/Female', value: 'Tatyana', img: '' },
    { label: 'Maxim/Male', value: 'Maxim', img: '' },
  ],
  [LANGUAGES_VALUES.ESES]: [
    { label: 'Conchita/Female', value: 'Conchita', img: '' },
    { label: 'Lucia/Female', value: 'Lucia', img: '' },
    { label: 'Enrique/Male', value: 'Enrique', img: '' },
  ],
  [LANGUAGES_VALUES.ESMX]: [
    { label: 'Mia/Female', value: 'Mia', img: '' },
  ],
  [LANGUAGES_VALUES.ESUS_STANDART]: [
    { label: 'Lupe/Female', value: 'Lupe', img: '' },
    { label: 'Penélope/Female', value: 'Penélope', img: '' },
    { label: 'Miguel/Female', value: 'Miguel', img: '' },
  ],
  [LANGUAGES_VALUES.ESUS_NEURAL]: [
    { label: 'Lupe/Female', value: 'Lupe', img: '' },
  ],
  [LANGUAGES_VALUES.SVSE]: [
    { label: 'Astrid/Female', value: 'Astrid', img: '' },
  ],
  [LANGUAGES_VALUES.TRTR]: [
    { label: 'Filiz/Female', value: 'Filiz', img: '' },
  ],
  [LANGUAGES_VALUES.CYGB]: [
    { label: 'Gwyneth/Female', value: 'Gwyneth', img: '' },
  ],
};

export const VOICES_PRO = [
  { label: 'Kevin/Male (child)', value: 'Kevin', img: KevinImg },
  { label: 'Camila/Female', value: 'Camila', img: '' },
  { label: 'Lupe/Female', value: 'Lupe', img: '' },
];

export const LANGUAGES_PRO = [
  { label: 'English', value: 'en-US' },
  { label: 'English (British)', value: 'en-GB' },
  { label: 'Portuguese (Brazilian)', value: 'pt-BR' },
  { label: 'US Spanish', value: 'es-US' },
];

export const LANGUAGES = [
  { label: 'English', value: 'en-US' },
  { label: 'English (Australian)', value: 'en-AU' },
  { label: 'English (British)', value: 'en-GB' },
  { label: 'English (Welsh)', value: 'en-GB-WLS' },
  { label: 'Arabic', value: 'arb' },
  { label: 'Chinese, Mandarin', value: 'cmn-CN' },
  { label: 'Danish', value: 'da-DK' },
  { label: 'Dutch', value: 'nl-NL' },
  { label: 'English (Indian)', value: 'en-IN' },
  { label: 'French', value: 'fr-FR' },
  { label: 'French (Canadian)', value: 'fr-CA' },
  { label: 'German', value: 'de-DE' },
  { label: 'Hindi', value: 'hi-IN' },
  { label: 'Icelandic', value: 'is-IS' },
  { label: 'Italian', value: 'it-IT' },
  { label: 'Japanese', value: 'ja-JP' },
  { label: 'Korean', value: 'ko-KR' },
  { label: 'Norwegian', value: 'nb-NO' },
  { label: 'Polish', value: 'pl-PL' },
  { label: 'Portuguese (Brazilian)', value: 'pt-BR' },
  { label: 'Portuguese (European)', value: 'pt-PT' },
  { label: 'Romanian', value: 'ro-RO' },
  { label: 'Russian', value: 'ru-RU' },
  { label: 'Spanish (European)', value: 'es-ES' },
  { label: 'Spanish (Mexican)', value: 'es-MX' },
  { label: 'US Spanish', value: 'es-US' },
  { label: 'Swedish', value: 'sv-SE' },
  { label: 'Turkish', value: 'tr-TR' },
  { label: 'Welsh', value: 'cy-GB' },
];

export const engineType = [
  {
    value: ENGINE_TYPE_VALUES.STANDART,
    label: 'Standart Voice',
    position: 'start',
    icon: '',
    checkedIcon: '',
  },
  {
    value: ENGINE_TYPE_VALUES.NEURAL,
    label: 'PRO Voice',
    position: 'start',
    icon: '',
    checkedIcon: '',
  },
];

export const maxSymbols = {
  text: 150,
  personalized: 70,
};

export const PREVIEW = {
  'en-US': {
    Ivy: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.19fd788e-8ed2-4b7e-9e62-5fc33997caa8.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.60508fe4-fb0c-49ed-aebf-42a99ffd8e9b.mp3',
    },
    Joanna: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.1a36dc74-ef4e-404b-97b5-2b8413eede1b.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.015b960d-a455-463f-947a-e189c0204859.mp3',
    },
    Kendra: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.2b856d23-1df6-454b-9c77-3b938f67dbe8.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.2d119084-cb7d-481a-948f-12cc6029ca3f.mp3',
    },
    Kimberly: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.76dc74ed-ee9a-44fb-9872-8be3fc005236.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.f845e17b-4554-43e2-af49-e41b973c3c98.mp3',
    },
    Salli: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.3bdd7f09-88a1-4be8-86bc-ccaa3a322a5d.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.fde73655-0b7d-460d-ba9e-82b7cb21b896.mp3',
    },
    Joey: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.1fb5ab3c-c350-49df-9e25-da9a57f91b01.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.8c477986-75a2-4c8e-9141-1d4c3c1ad4e4.mp3',
    },
    Justin: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.ca24a666-9990-456d-ad66-21ed3f422499.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.bd5c39f9-fa66-45a6-9bda-d7f11adfdda8.mp3',
    },
    Kevin: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.272ddcaf-e1ab-4e02-8265-d946eb2b5e5c.mp3',
      // standard: 'This voice does not support the selected engine: standard',
    },
    Matthew: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.13bd6c93-a04f-4704-b764-ea538fd26ccf.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.b1c95f6e-1733-4196-8f68-e3c374473220.mp3',
    },
  },
  'en-AU': {
    Nicole: {
      // neural: 'This voice does not support the selected engine: neural',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.0e2f6405-9a5b-4cb0-9d3e-7e30fe835e5a.mp3',
    },
    Russell: {
      // neural: 'This voice does not support the selected engine: neural',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.8e802a14-5428-4367-871b-6d59aa20bfa9.mp3',
    },
  },
  'en-GB': {
    Amy: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.71a22254-e557-4aef-9384-62733a5bb25e.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.6acaffdc-45dc-4b21-80f0-7a58e8cfeaf4.mp3',
    },
    Emma: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.ef4ae947-8a9c-41a2-a215-a8fcf93056c2.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.eeba5187-895b-40c3-970c-1de6c74db84e.mp3',
    },
    Brian: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.2b730728-ec0a-40a8-93f2-99d04728cadc.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.3bafb3d1-a5d5-40af-a4b2-52eb054e2046.mp3',
    },
  },
  'en-GB-WLS': {
    Geraint: {
      // neural: 'This voice does not support the selected engine: neural',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.771cc3b4-8f25-41e6-b133-644e5bb61b62.mp3',
    },
  },
  arb: {
    Zeina: {
      standard: '',
    },
  },
  'cmn-CN': {
    Zhiyu: {
      standard: '',
    },
  },
  'da-DK': {
    Naja: {
      standard: '',
    },
    Mads: {
      standard: '',
    },
  },
  'nl-NL': {
    Lotte: {
      standard: '',
    },
    Ruben: {
      standard: '',
    },
  },
  'en-IN': {
    Aditi: {
      standard: '',
    },
    Raveena: {
      standard: '',
    },
  },
  'fr-FR': {
    Céline: {
      standard: '',
    },
    Léa: {
      standard: '',
    },
    Mathieu: {
      standard: '',
    },
  },
  'fr-CA': {
    Chantal: {
      standard: '',
    },
  },
  'de-DE': {
    Marlene: {
      standard: '',
    },
    Vicki: {
      standard: '',
    },
    Hans: {
      standard: '',
    },
  },
  'hi-IN': {
    Aditi: {
      standard: '',
    },
  },
  'is-IS': {
    Dóra: {
      standard: '',
    },
    Karl: {
      standard: '',
    },
  },
  'it-IT': {
    Carla: {
      standard: '',
    },
    Bianca: {
      standard: '',
    },
    Giorgio: {
      standard: '',
    },
  },
  'ja-JP': {
    Mizuki: {
      standard: '',
    },
    Takumi: {
      standard: '',
    },
  },
  'ko-KR': {
    Seoyeon: {
      standard: '',
    },
  },
  'nb-NO': {
    Liv: {
      standard: '',
    },
  },
  'pl-PL': {
    Ewa: {
      standard: '',
    },
    Maja: {
      standard: '',
    },
    Jacek: {
      standard: '',
    },
    Jan: {
      standard: '',
    },
  },
  'pt-BR': {
    Camila: {
      neural: '',
      standard: '',
    },
    Vitória: {
      standard: '',
    },
    Ricardo: {
      standard: '',
    },
  },
  'pt-PT': {
    Inês: {
      standard: '',
    },
    Cristiano: {
      standard: '',
    },
  },
  'ro-RO': {
    Carmen: {
      standard: '',
    },
  },
  'ru-RU': {
    Tatyana: {
      standard: '',
    },
    Maxim: {
      standard: '',
    },
  },
  'es-ES': {
    Conchita: {
      standard: '',
    },
    Lucia: {
      standard: '',
    },
    Enrique: {
      standard: '',
    },
  },
  'es-MX': {
    Mia: {
      standard: '',
    },
  },
  'es-US': {
    Lupe: {
      neural: '',
      standard: '',
    },
    Penélope: {
      standard: '',
    },
    Miguel: {
      standard: '',
    },
  },
  'sv-SE': {
    Astrid: {
      standard: '',
    },
  },
  'tr-TR': {
    Filiz: {
      standard: '',
    },
  },
  'cy-GB': {
    Gwyneth: {
      standard: '',
    },
  },
};
