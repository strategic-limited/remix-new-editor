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
import AditiImg from '../../public/static/images/faces/Aditi.jpg';
import AstridImg from '../../public/static/images/faces/Astrid.jpg';
import BiancaImg from '../../public/static/images/faces/Bianca.jpg';
import CamilaImg from '../../public/static/images/faces/Camila.jpg';
import CarlaImg from '../../public/static/images/faces/Carla.jpg';
import CarmenImg from '../../public/static/images/faces/Carmen.jpg';
import CelineImg from '../../public/static/images/faces/Celine.jpg';
import ChantalImg from '../../public/static/images/faces/Chantal.jpg';
import ConchitaImg from '../../public/static/images/faces/Conchita.jpg';
import CristianoImg from '../../public/static/images/faces/Cristiano.jpg';
import DoraImg from '../../public/static/images/faces/Dora.jpg';
import EnriqueImg from '../../public/static/images/faces/Enrique.jpg';
import EwaImg from '../../public/static/images/faces/Ewa.jpg';
import FilizImg from '../../public/static/images/faces/Filiz.jpg';
import GiorgioImg from '../../public/static/images/faces/Giorgio.jpg';
import GwynethImg from '../../public/static/images/faces/Gwyneth.jpg';
import HansImg from '../../public/static/images/faces/Hans.jpg';
import InesImg from '../../public/static/images/faces/Ines.jpg';
import JacekImg from '../../public/static/images/faces/Jacek.jpg';
import JanImg from '../../public/static/images/faces/Jan.jpg';
import KarlImg from '../../public/static/images/faces/Karl.jpg';
import LeaImg from '../../public/static/images/faces/Lea.jpg';
import LivImg from '../../public/static/images/faces/Liv.jpg';
import LotteImg from '../../public/static/images/faces/Lotte.jpg';
import LuciaImg from '../../public/static/images/faces/Lucia.jpg';
import LupeImg from '../../public/static/images/faces/Lupe.jpg';
import MadsImg from '../../public/static/images/faces/Mads.jpg';
import MajaImg from '../../public/static/images/faces/Maja.jpg';
import MarleneImg from '../../public/static/images/faces/Marlene.jpg';
import MathieuImg from '../../public/static/images/faces/Mathieu.jpg';
import MaximImg from '../../public/static/images/faces/Maxim.jpg';
import MiaImg from '../../public/static/images/faces/Mia.jpg';
import MiguelImg from '../../public/static/images/faces/Miguel.jpg';
import MizukiImg from '../../public/static/images/faces/Mizuki.jpg';
import NajaImg from '../../public/static/images/faces/Naja.jpg';
import PenelopeImg from '../../public/static/images/faces/Penelope.jpg';
import RaveenaImg from '../../public/static/images/faces/Raveena.jpg';
import RicardoImg from '../../public/static/images/faces/Ricardo.jpg';
import RubenImg from '../../public/static/images/faces/Ruben.jpg';
import SeoyeonImg from '../../public/static/images/faces/Seoyeon.jpg';
import TakumiImg from '../../public/static/images/faces/Takumi.jpg';
import TatyanaImg from '../../public/static/images/faces/Tatyana.jpg';
import VickiImg from '../../public/static/images/faces/Vicki.jpg';
import VitoriaImg from '../../public/static/images/faces/Vitoria.jpg';
import ZeinaImg from '../../public/static/images/faces/Zeina.jpg';
import ZhiyuImg from '../../public/static/images/faces/Zhiyu.jpg';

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
  ENGB_STANDART: `en-GB-${ENGINE_TYPE_VALUES.STANDART}`,
  ENGB_NEURAL: `en-GB-${ENGINE_TYPE_VALUES.NEURAL}`,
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
  [LANGUAGES_VALUES.ENGB_STANDART]: [
    { label: 'Amy/Female', value: 'Amy', img: AmyImg },
    { label: 'Emma/Female', value: 'Emma', img: EmmaImg },
    { label: 'Brian/Male', value: 'Brian', img: BrianImg },
  ],
  [LANGUAGES_VALUES.ENGB_NEURAL]: [
    { label: 'Amy/Female', value: 'Amy', img: AmyImg },
    { label: 'Emma/Female', value: 'Emma', img: EmmaImg },
    { label: 'Brian/Male', value: 'Brian', img: BrianImg },
  ],
  [LANGUAGES_VALUES.ENGBWLS]: [
    { label: 'Geraint/Male', value: 'Geraint', img: GeraintImg },
  ],

  [LANGUAGES_VALUES.ARB]: [
    { label: 'Zeina/Female', value: 'Zeina', img: ZeinaImg },
  ],
  [LANGUAGES_VALUES.CMNCN]: [
    { label: 'Zhiyu/Female', value: 'Zhiyu', img: ZhiyuImg },
  ],
  [LANGUAGES_VALUES.DADK]: [
    { label: 'Naja/Female', value: 'Naja', img: NajaImg },
    { label: 'Mads/Male', value: 'Mads', img: MadsImg },
  ],
  [LANGUAGES_VALUES.NLNL]: [
    { label: 'Lotte/Female', value: 'Lotte', img: LotteImg },
    { label: 'Ruben/Male', value: 'Ruben', img: RubenImg },
  ],
  [LANGUAGES_VALUES.ENIN]: [
    { label: 'Aditi/Female', value: 'Aditi', img: AditiImg },
    { label: 'Raveena/Female', value: 'Raveena', img: RaveenaImg },
  ],
  [LANGUAGES_VALUES.FRFR]: [
    { label: 'Céline/Female', value: 'Céline', img: CelineImg },
    { label: 'Léa/Female', value: 'Léa', img: LeaImg },
    { label: 'Mathieu/Male', value: 'Mathieu', img: MathieuImg },
  ],
  [LANGUAGES_VALUES.FRCA]: [
    { label: 'Chantal/Female', value: 'Chantal', img: ChantalImg },
  ],
  [LANGUAGES_VALUES.DEDE]: [
    { label: 'Marlene/Female', value: 'Marlene', img: MarleneImg },
    { label: 'Vicki/Female', value: 'Vicki', img: VickiImg },
    { label: 'Hans/Male', value: 'Hans', img: HansImg },
  ],
  [LANGUAGES_VALUES.HIIN]: [
    { label: 'Aditi/Female', value: 'Aditi', img: AditiImg },
  ],
  [LANGUAGES_VALUES.ISIS]: [
    { label: 'Dóra/Female', value: 'Dóra', img: DoraImg },
    { label: 'Karl/Male', value: 'Karl', img: KarlImg },
  ],
  [LANGUAGES_VALUES.ITIT]: [
    { label: 'Carla/Female', value: 'Carla', img: CarlaImg },
    { label: 'Bianca/Female', value: 'Bianca', img: BiancaImg },
    { label: 'Giorgio/Male', value: 'Giorgio', img: GiorgioImg },
  ],
  [LANGUAGES_VALUES.JAJP]: [
    { label: 'Mizuki/Female', value: 'Mizuki', img: MizukiImg },
    { label: 'Takumi/Male', value: 'Takumi', img: TakumiImg },
  ],
  [LANGUAGES_VALUES.KOKR]: [
    { label: 'Seoyeon/Female', value: 'Seoyeon', img: SeoyeonImg },
  ],
  [LANGUAGES_VALUES.NBNO]: [
    { label: 'Liv/Female', value: 'Liv', img: LivImg },
  ],
  [LANGUAGES_VALUES.PLPL]: [
    { label: 'Ewa/Female', value: 'Ewa', img: EwaImg },
    { label: 'Maja/Female', value: 'Maja', img: MajaImg },
    { label: 'Jacek/Male', value: 'Jacek', img: JacekImg },
    { label: 'Jan/Male', value: 'Jan', img: JanImg },
  ],
  [LANGUAGES_VALUES.PTBR_STANDART]: [
    { label: 'Camila/Female', value: 'Camila', img: CamilaImg },
    { label: 'Vitória/Female', value: 'Vitória', img: VitoriaImg },
    { label: 'Ricardo/Male', value: 'Ricardo', img: RicardoImg },
  ],
  [LANGUAGES_VALUES.PTBR_NEURAL]: [
    { label: 'Camila/Female', value: 'Camila', img: CamilaImg },
  ],
  [LANGUAGES_VALUES.PTPT]: [
    { label: 'Inês/Female', value: 'Inês', img: InesImg },
    { label: 'Cristiano/Male', value: 'Cristiano', img: CristianoImg },
  ],
  [LANGUAGES_VALUES.RORO]: [
    { label: 'Carmen/Female', value: 'Carmen', img: CarmenImg },
  ],
  [LANGUAGES_VALUES.RURU]: [
    { label: 'Tatyana/Female', value: 'Tatyana', img: TatyanaImg },
    { label: 'Maxim/Male', value: 'Maxim', img: MaximImg },
  ],
  [LANGUAGES_VALUES.ESES]: [
    { label: 'Conchita/Female', value: 'Conchita', img: ConchitaImg },
    { label: 'Lucia/Female', value: 'Lucia', img: LuciaImg },
    { label: 'Enrique/Male', value: 'Enrique', img: EnriqueImg },
  ],
  [LANGUAGES_VALUES.ESMX]: [
    { label: 'Mia/Female', value: 'Mia', img: MiaImg },
  ],
  [LANGUAGES_VALUES.ESUS_STANDART]: [
    { label: 'Lupe/Female', value: 'Lupe', img: LupeImg },
    { label: 'Penélope/Female', value: 'Penélope', img: PenelopeImg },
    { label: 'Miguel/Female', value: 'Miguel', img: MiguelImg },
  ],
  [LANGUAGES_VALUES.ESUS_NEURAL]: [
    { label: 'Lupe/Female', value: 'Lupe', img: LupeImg },
  ],
  [LANGUAGES_VALUES.SVSE]: [
    { label: 'Astrid/Female', value: 'Astrid', img: AstridImg },
  ],
  [LANGUAGES_VALUES.TRTR]: [
    { label: 'Filiz/Female', value: 'Filiz', img: FilizImg },
  ],
  [LANGUAGES_VALUES.CYGB]: [
    { label: 'Gwyneth/Female', value: 'Gwyneth', img: GwynethImg },
  ],
};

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
  { label: 'English (Indian)', value: 'en-IN' },
  { label: 'Arabic', value: 'arb' },
  { label: 'Chinese, Mandarin', value: 'cmn-CN' },
  { label: 'Danish', value: 'da-DK' },
  { label: 'Dutch', value: 'nl-NL' },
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
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.5db201c3-d032-4f8d-a04a-307e7db4ca82.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.045f23bd-403a-4d73-ba62-4039680b5464.mp3',
    },
    Joanna: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.e951fd40-fda6-469d-8dfc-c805c1bd5696.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.ad8ce85c-ed2e-49c0-837f-c326e562afbe.mp3',
    },
    Kendra: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.fb9a8fdd-11e9-4c08-ae19-ac2f18793281.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.f21446a6-a150-4b43-8a5f-0dbf07e30ecf.mp3',
    },
    Kimberly: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.2f5819ab-28a1-4310-860a-34313ac245fb.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.321f31f7-31d5-41b9-a244-eecdae796094.mp3',
    },
    Salli: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.0c9a85b2-7004-4d85-9d8b-e65e840c35e2.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.20b8bd95-0e4e-459b-b1f9-0dce8c933828.mp3',
    },
    Joey: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.03d1f5e1-dd88-453f-bcf6-a48c95e41d8b.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.0a297a27-0983-40e2-9eb7-9ef77273dcd3.mp3',
    },
    Justin: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.24bd5e2c-f6a7-4f74-932d-10ea127dc11b.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.83f1e096-e982-40ec-a463-53d6f4c03edf.mp3',
    },
    Kevin: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.0a59e63f-4406-4899-a899-41f4d9a4793e.mp3',
    },
    Matthew: {
      neural: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/neural.fa3ea59c-3d25-4924-bec9-1fcbf111e2f9.mp3',
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.17f65f8b-22c3-4275-8906-58047fd410ca.mp3',
    },
  },
  'en-AU': {
    Nicole: {
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.25aa0f40-68ff-4372-a665-bf55d59ffd33.mp3',
    },
    Russell: {
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.44294670-d87e-42cf-b6d3-dd8a1f5a082c.mp3',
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
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.3cff013d-db7c-41e0-8171-22ffa1312138.mp3',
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
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.ff9ae100-e364-4517-8f98-721672d31f71.mp3',
    },
    Raveena: {
      standard: 'https://s3.us-east-1.amazonaws.com/videoremix-tts/polly/standard.9777d916-2423-41d3-a308-9360d07a0a95.mp3',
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
