export interface AGENTTMP_AS4 {
  id: string;
  agentno: string;
  poltype: string;
  frmdte: string;
  todte: string;
  usrnme: string;
  type: string;
  qrydesc: string;
  trndesc: string;
  createdat: string;
  updatedat: string;
}

export const AGENTTMP_AS4List: AGENTTMP_AS4[] = [
  {
    id: "x",
    agentno: "x",
    poltype: "x",
    frmdte: "x",
    todte: "x",
    usrnme: "x",
    type: "x",
    qrydesc: "x",
    trndesc: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface AGTINGRP_AS4 {
  id?: string;
  agtno: string;
  grpid: string;
  createdat: string;
  updatedat: string;
}

export const AGTINGRP_AS4List: AGTINGRP_AS4[] = [
  {
    id: "x",
    agtno: "x",
    grpid: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface AS400HOSP_AS4 {
  id: string;
  code: string;
  name: string;
  fullname: string;
  gphcde: string;
  createdat: string;
  updatedat: string;
}

export const AS400HOSP_AS4List: AS400HOSP_AS4[] = [
  {
    id: "x",
    code: "x",
    name: "x",
    fullname: "x",
    gphcde: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface BFTGRP_AS4 {
  id: string;
  polno: string;
  heffdte: string;
  henddte: string;
  grpid: string;
  ptnid: string;
  plnid: string;
  tpanme: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const BFTGRP_AS4List: BFTGRP_AS4[] = [
  {
    id: "x",
    polno: "x",
    heffdte: "x",
    henddte: "x",
    grpid: "x",
    ptnid: "x",
    plnid: "x",
    tpanme: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface BFTPLN_AS4 {
  id: string;
  heffdte: string;
  henddte: string;
  grpid: string;
  bftid: string;
  plnid: string;
  cntdte: string;
  prem: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const BFTPLN_AS4List: BFTPLN_AS4[] = [
  {
    id: "x",
    heffdte: "x",
    henddte: "x",
    grpid: "x",
    bftid: "x",
    plnid: "x",
    cntdte: "x",
    prem: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface Caller_Configuration_AS4 {
  id: string;
  policyno: string;
  callbyusername: string;
  callbypassword: string;
  caller: string;
  agentno: string;
  rmkno: string;
  isacive: string;
  dcreate: string;
  dmodified: string;
  premium: string;
  createdat: string;
  updatedat: string;
}

export const Caller_Configuration_AS4List: Caller_Configuration_AS4[] = [
  {
    id: "x",
    policyno: "x",
    callbyusername: "x",
    callbypassword: "x",
    caller: "x",
    agentno: "x",
    rmkno: "x",
    isacive: "x",
    dcreate: "x",
    dmodified: "x",
    premium: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface CLAIMGARAGELSTTMP_AS4 {
  id: string;
  garagenme: string;
  clmcnt: string;
  cost: string;
  fromdte: string;
  todte: string;
  createdat: string;
  updatedat: string;
}

export const CLAIMGARAGELSTTMP_AS4List: CLAIMGARAGELSTTMP_AS4[] = [
  {
    id: "x",
    garagenme: "x",
    clmcnt: "x",
    cost: "x",
    fromdte: "x",
    todte: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface ClmDocDetail_AS4 {
  id: string;
  dochid: string;
  docdetailid: string;
  utime: string;
  reqdte: string;
  rcvdte: string;
  wait: string;
  active: string;
  usrnme: string;
  createdat: string;
  updatedat: string;
}

export const ClmDocDetail_AS4List: ClmDocDetail_AS4[] = [
  {
    id: "x",
    dochid: "x",
    docdetailid: "x",
    utime: "x",
    reqdte: "x",
    rcvdte: "x",
    wait: "x",
    active: "x",
    usrnme: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface ClmDocH_AS4 {
  id: string;
  dochid: string;
  utime: string;
  status: string;
  active: string;
  usrnme: string;
  createdat: string;
  updatedat: string;
}

export const ClmDocH_AS4List: ClmDocH_AS4[] = [
  {
    id: "x",
    dochid: "x",
    utime: "x",
    status: "x",
    active: "x",
    usrnme: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface ClmDocDetail_Template_AS4 {
  id: string;
  dochid: string;
  docdetailnme: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const ClmDocDetail_Template_AS4List: ClmDocDetail_Template_AS4[] = [
  {
    id: "x",
    dochid: "x",
    docdetailnme: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface ClmDocRmk_AS4 {
  id: string;
  utime: string;
  remark: string;
  usrnme: string;
  createdat: string;
  updatedat: string;
}

export const ClmDocRmk_AS4List: ClmDocRmk_AS4[] = [
  {
    id: "x",
    utime: "x",
    remark: "x",
    usrnme: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface ClmDscTmp_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  iden: string;
  clmno: string;
  polno: string;
  typ: string;
  period: string;
  crdte: string;
  datocc: string;
  plclos: string;
  clmdsc: string;
  balo: string;
  paid: string;
  regno: string;
  drvnme: string;
  createdat: string;
  updatedat: string;
}

export const ClmDscTmp_AS4List: ClmDscTmp_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    iden: "x",
    clmno: "x",
    polno: "x",
    typ: "x",
    period: "x",
    crdte: "x",
    datocc: "x",
    plclos: "x",
    clmdsc: "x",
    balo: "x",
    paid: "x",
    regno: "x",
    drvnme: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface CLOPDESC_AS4 {
  id: string;
  paid: string;
  balo: string;
  datocc: string;
  clmdsc: string;
  createdat: string;
  updatedat: string;
}

export const CLOPDESC_AS4List: CLOPDESC_AS4[] = [
  {
    id: "x",
    paid: "x",
    balo: "x",
    datocc: "x",
    clmdsc: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface CLOPTMP_AS4 {
  id: string;
  poltype: string;
  iden: string;
  expdat: string;
  clmpfx: string;
  clmcoy: string;
  claim: string;
  validflag: string;
  tranno: string;
  termid: string;
  transaction_da: string;
  transaction_ti: string;
  user: string;
  proctrancd: string;
  procflag: string;
  proc_termid: string;
  proc_tran_date: string;
  proc_tran_time: string;
  proc_user: string;
  chdrpfx: string;
  chdrcoy: string;
  chdrnum: string;
  clntpfx: string;
  clntcoy: string;
  clntnum: string;
  cnttype: string;
  rsktyp: string;
  rskno: string;
  rimeth: string;
  clcurr: string;
  clrate: string;
  balo: string;
  paid: string;
  ribalo: string;
  ripaid: string;
  datocc: string;
  datrep: string;
  clstat: string;
  clmdsc: string;
  tparty: string;
  assess: string;
  solict: string;
  mevent: string;
  cedref: string;
  subrec: string;
  servbr: string;
  chdrstcda: string;
  chdrstcdb: string;
  chdrstcdc: string;
  chdrstcdd: string;
  chdrstcde: string;
  agntpfx: string;
  agntcoy: string;
  agntnum: string;
  agtype: string;
  solictcd: string;
  zrecvamt: string;
  zrecvind: string;
  user_profile: string;
  job_name: string;
  acccost: string;
  disease: string;
  hosp: string;
  createdat: string;
  updatedat: string;
}

export const CLOPTMP_AS4List: CLOPTMP_AS4[] = [
  {
    id: "x",
    poltype: "x",
    iden: "x",
    expdat: "x",
    clmpfx: "x",
    clmcoy: "x",
    claim: "x",
    validflag: "x",
    tranno: "x",
    termid: "x",
    transaction_da: "x",
    transaction_ti: "x",
    user: "x",
    proctrancd: "x",
    procflag: "x",
    proc_termid: "x",
    proc_tran_date: "x",
    proc_tran_time: "x",
    proc_user: "x",
    chdrpfx: "x",
    chdrcoy: "x",
    chdrnum: "x",
    clntpfx: "x",
    clntcoy: "x",
    clntnum: "x",
    cnttype: "x",
    rsktyp: "x",
    rskno: "x",
    rimeth: "x",
    clcurr: "x",
    clrate: "x",
    balo: "x",
    paid: "x",
    ribalo: "x",
    ripaid: "x",
    datocc: "x",
    datrep: "x",
    clstat: "x",
    clmdsc: "x",
    tparty: "x",
    assess: "x",
    solict: "x",
    mevent: "x",
    cedref: "x",
    subrec: "x",
    servbr: "x",
    chdrstcda: "x",
    chdrstcdb: "x",
    chdrstcdc: "x",
    chdrstcdd: "x",
    chdrstcde: "x",
    agntpfx: "x",
    agntcoy: "x",
    agntnum: "x",
    agtype: "x",
    solictcd: "x",
    zrecvamt: "x",
    zrecvind: "x",
    user_profile: "x",
    job_name: "x",
    acccost: "x",
    disease: "x",
    hosp: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface DEP_AS4 {
  id: string;
  depnme: string;
  createdat: string;
  updatedat: string;
}

export const DEP_AS4List: DEP_AS4[] = [
  {
    id: "x",
    depnme: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface DV05CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  agntnum: string;
  chdrnum: string;
  claim: string;
  cnttype: string;
  expdat: string;
  paid: string;
  balo: string;
  acccost: string;
  disease: string;
  createdat: string;
  updatedat: string;
}

export const DV05CLOP_AS4List: DV05CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    agntnum: "x",
    chdrnum: "x",
    claim: "x",
    cnttype: "x",
    expdat: "x",
    paid: "x",
    balo: "x",
    acccost: "x",
    disease: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface DV05S1_AS4 {
  id: string;
  cnttyp: string;
  polcnt: string;
  premi: string;
  createdat: string;
  updatedat: string;
}

export const DV05S1_AS4List: DV05S1_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    polcnt: "x",
    premi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface DV05409_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  edcnt: string;
  edpremi: string;
  createdat: string;
  updatedat: string;
}

export const DV05409_AS4List: DV05409_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    edcnt: "x",
    edpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface DV05413_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  recnt: string;
  repress: string;
  createdat: string;
  updatedat: string;
}

export const DV05413_AS4List: DV05413_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    recnt: "x",
    repress: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface EMP_Address_AS4 {
  id: string;
  cpolno: string;
  iempid: string;
  ctype: string;
  iseq: string;
  cno: string;
  cbuilding: string;
  cfloor: string;
  croom: string;
  cmoo: string;
  cvillage: string;
  csoi: string;
  croad: string;
  cdistrictid: string;
  cdistrict: string;
  cdistricten: string;
  ccityid: string;
  ccity: string;
  ccityen: string;
  cprovinceid: string;
  cprovince: string;
  cprovinceen: string;
  ccountryid: string;
  ccountry: string;
  ccountryen: string;
  czipcode: string;
  caddress1: string;
  caddress2: string;
  caddress3: string;
  caddress4: string;
  creused: string;
  cisactive: string;
  dcreated: string;
  dmodified: string;
  ccountryoforiginid: string;
  ccountryoforigin: string;
  ccountryoforiginen: string;
  createdat: string;
  updatedat: string;
}

export const EMP_Address_AS4List: EMP_Address_AS4[] = [
  {
    id: "x",
    cpolno: "x",
    iempid: "x",
    ctype: "x",
    iseq: "x",
    cno: "x",
    cbuilding: "x",
    cfloor: "x",
    croom: "x",
    cmoo: "x",
    cvillage: "x",
    csoi: "x",
    croad: "x",
    cdistrictid: "x",
    cdistrict: "x",
    cdistricten: "x",
    ccityid: "x",
    ccity: "x",
    ccityen: "x",
    cprovinceid: "x",
    cprovince: "x",
    cprovinceen: "x",
    ccountryid: "x",
    ccountry: "x",
    ccountryen: "x",
    czipcode: "x",
    caddress1: "x",
    caddress2: "x",
    caddress3: "x",
    caddress4: "x",
    creused: "x",
    cisactive: "x",
    dcreated: "x",
    dmodified: "x",
    ccountryoforiginid: "x",
    ccountryoforigin: "x",
    ccountryoforiginen: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface EMP_API_AS4 {
  id: string;
  cpolno: string;
  polno: string;
  refno: string;
  cpo: string;
  status: string;
  enddat: string;
  utime: string;
  effdat: string;
  eid: string;
  henddte: string;
  fcode: string;
  fname: string;
  ename: string;
  sname: string;
  pid: string;
  age: string;
  gender: string;
  add1: string;
  add2: string;
  add3: string;
  add4: string;
  prvid: string;
  zipcod: string;
  phone: string;
  base: string;
  hosp: string;
  pos: string;
  prem: string;
  basesp1: string;
  basesp2: string;
  ipd: string;
  opd: string;
  benefit: string;
  terdat: string;
  terprem: string;
  live: string;
  misc: string;
  usrnme: string;
  cardid: string;
  bcis: string;
  ptype: string;
  heffdte: string;
  pospck: string;
  chgdte: string;
  hospsp1: string;
  hospsp2: string;
  terrorize: string;
  protest: string;
  accicremate: string;
  sickcremate: string;
  sickoracci: string;
  diebyacci: string;
  hospterro: string;
  hospprot: string;
  diebypubveh: string;
  diebypubbui: string;
  hosppubveh: string;
  hosppubbui: string;
  certid: string;
  losofbag: string;
  birthday: string;
  homcontry: string;
  areacover: string;
  deduct: string;
  institute: string;
  campus: string;
  faculty: string;
  degree: string;
  department: string;
  officerid: string;
  bankacc: string;
  banknme: string;
  nationality: string;
  confirmstatus: string;
  define3: string;
  define4: string;
  email: string;
  rdconsent: string;
  pdpaproductconsent: string;
  pdpapartnerconsent: string;
  addrtype: string;
  addrno: string;
  building: string;
  floor: string;
  room: string;
  moo: string;
  village: string;
  soi: string;
  road: string;
  district: string;
  city: string;
  province: string;
  country: string;
  beneficiaryseq1: string;
  firstname1: string;
  lastname1: string;
  relationid1: string;
  relation1: string;
  mobile1: string;
  beneficiaryseq2: string;
  firstname2: string;
  lastname2: string;
  relationid2: string;
  relation2: string;
  mobile2: string;
  paidseq: string;
  paidcode: string;
  paidtype: string;
  paidamount: string;
  paidcurrency: string;
  paidresult: string;
  paidnote: string;
  paidby: string;
  paiduser: string;
  paiddate: string;
  payrefno: string;
  idtype: string;
  termconsent: string;
  statussynce: string;
  createdat: string;
  updatedat: string;
}

export const EMP_API_AS4List: EMP_API_AS4[] = [
  {
    id: "x",
    cpolno: "x",
    polno: "x",
    refno: "x",
    cpo: "x",
    status: "x",
    enddat: "x",
    utime: "x",
    effdat: "x",
    eid: "x",
    henddte: "x",
    fcode: "x",
    fname: "x",
    ename: "x",
    sname: "x",
    pid: "x",
    age: "x",
    gender: "x",
    add1: "x",
    add2: "x",
    add3: "x",
    add4: "x",
    prvid: "x",
    zipcod: "x",
    phone: "x",
    base: "x",
    hosp: "x",
    pos: "x",
    prem: "x",
    basesp1: "x",
    basesp2: "x",
    ipd: "x",
    opd: "x",
    benefit: "x",
    terdat: "x",
    terprem: "x",
    live: "x",
    misc: "x",
    usrnme: "x",
    cardid: "x",
    bcis: "x",
    ptype: "x",
    heffdte: "x",
    pospck: "x",
    chgdte: "x",
    hospsp1: "x",
    hospsp2: "x",
    terrorize: "x",
    protest: "x",
    accicremate: "x",
    sickcremate: "x",
    sickoracci: "x",
    diebyacci: "x",
    hospterro: "x",
    hospprot: "x",
    diebypubveh: "x",
    diebypubbui: "x",
    hosppubveh: "x",
    hosppubbui: "x",
    certid: "x",
    losofbag: "x",
    birthday: "x",
    homcontry: "x",
    areacover: "x",
    deduct: "x",
    institute: "x",
    campus: "x",
    faculty: "x",
    degree: "x",
    department: "x",
    officerid: "x",
    bankacc: "x",
    banknme: "x",
    nationality: "x",
    confirmstatus: "x",
    define3: "x",
    define4: "x",
    email: "x",
    rdconsent: "x",
    pdpaproductconsent: "x",
    pdpapartnerconsent: "x",
    addrtype: "x",
    addrno: "x",
    building: "x",
    floor: "x",
    room: "x",
    moo: "x",
    village: "x",
    soi: "x",
    road: "x",
    district: "x",
    city: "x",
    province: "x",
    country: "x",
    beneficiaryseq1: "x",
    firstname1: "x",
    lastname1: "x",
    relationid1: "x",
    relation1: "x",
    mobile1: "x",
    beneficiaryseq2: "x",
    firstname2: "x",
    lastname2: "x",
    relationid2: "x",
    relation2: "x",
    mobile2: "x",
    paidseq: "x",
    paidcode: "x",
    paidtype: "x",
    paidamount: "x",
    paidcurrency: "x",
    paidresult: "x",
    paidnote: "x",
    paidby: "x",
    paiduser: "x",
    paiddate: "x",
    payrefno: "x",
    idtype: "x",
    termconsent: "x",
    statussynce: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface EMP_API_Request_AS4 {
  id: string;
  polo: string;
  reno: string;
  cpo: string;
  status: string;
  edda: string;
  utime: string;
  effect: string;
  eid: string;
  headnote: string;
  xcode: string;
  frame: string;
  enate: string;
  same: string;
  pid: string;
  age: string;
  gender: string;
  add1: string;
  add2: string;
  add3: string;
  add4: string;
  prvid: string;
  zipcode: string;
  phone: string;
  base: string;
  hosp: string;
  pos: string;
  prem: string;
  basest1: string;
  bases2: string;
  ipd: string;
  opd: string;
  benefit: string;
  terdat: string;
  terprem: string;
  live: string;
  misc: string;
  usrnme: string;
  cardid: string;
  bcis: string;
  ptype: string;
  heffdte: string;
  pospck: string;
  chgdte: string;
  hospsp1: string;
  hospsp2: string;
  terrorize: string;
  protest: string;
  accicremate: string;
  sickcremate: string;
  sickoracci: string;
  diebyacci: string;
  hospterro: string;
  hospprot: string;
  diebypubveh: string;
  diebypubbui: string;
  hosppubveh: string;
  hosppubbui: string;
  certid: string;
  losofbag: string;
  birthday: string;
  homcontry: string;
  areacover: string;
  deduct: string;
  institute: string;
  campus: string;
  faculty: string;
  degree: string;
  department: string;
  officerid: string;
  bankacc: string;
  banknme: string;
  nationality: string;
  confirmstatus: string;
  define3: string;
  define4: string;
  email: string;
  rdconsent: string;
  papaproductconsent: string;
  papapartnerconsent: string;
  addrtype: string;
  addrno: string;
  building: string;
  floor: string;
  room: string;
  moo: string;
  village: string;
  soi: string;
  road: string;
  district: string;
  city: string;
  province: string;
  country: string;
  beneficiaryseq1: string;
  firstname1: string;
  lastname1: string;
  relationid1: string;
  relation1: string;
  mobile1: string;
  beneficiaryseq2: string;
  firstname2: string;
  lastname2: string;
  relationid2: string;
  relation2: string;
  mobile2: string;
  paidseq: string;
  paidcode: string;
  paidtype: string;
  paidamount: string;
  paidcurrency: string;
  paidresult: string;
  paidnote: string;
  paidby: string;
  paiduser: string;
  paiddate: string;
  payrefno: string;
  guid: string;
  statusreq: string;
  errdesc: string;
  idtype: string;
  termconsent: string;
  createdat: string;
  updatedat: string;
}

export const EMP_API_Request_AS4List: EMP_API_Request_AS4[] = [
  {
    id: "x",
    polo: "x",
    reno: "x",
    cpo: "x",
    status: "x",
    edda: "x",
    utime: "x",
    effect: "x",
    eid: "x",
    headnote: "x",
    xcode: "x",
    frame: "x",
    enate: "x",
    same: "x",
    pid: "x",
    age: "x",
    gender: "x",
    add1: "x",
    add2: "x",
    add3: "x",
    add4: "x",
    prvid: "x",
    zipcode: "x",
    phone: "x",
    base: "x",
    hosp: "x",
    pos: "x",
    prem: "x",
    basest1: "x",
    bases2: "x",
    ipd: "x",
    opd: "x",
    benefit: "x",
    terdat: "x",
    terprem: "x",
    live: "x",
    misc: "x",
    usrnme: "x",
    cardid: "x",
    bcis: "x",
    ptype: "x",
    heffdte: "x",
    pospck: "x",
    chgdte: "x",
    hospsp1: "x",
    hospsp2: "x",
    terrorize: "x",
    protest: "x",
    accicremate: "x",
    sickcremate: "x",
    sickoracci: "x",
    diebyacci: "x",
    hospterro: "x",
    hospprot: "x",
    diebypubveh: "x",
    diebypubbui: "x",
    hosppubveh: "x",
    hosppubbui: "x",
    certid: "x",
    losofbag: "x",
    birthday: "x",
    homcontry: "x",
    areacover: "x",
    deduct: "x",
    institute: "x",
    campus: "x",
    faculty: "x",
    degree: "x",
    department: "x",
    officerid: "x",
    bankacc: "x",
    banknme: "x",
    nationality: "x",
    confirmstatus: "x",
    define3: "x",
    define4: "x",
    email: "x",
    rdconsent: "x",
    papaproductconsent: "x",
    papapartnerconsent: "x",
    addrtype: "x",
    addrno: "x",
    building: "x",
    floor: "x",
    room: "x",
    moo: "x",
    village: "x",
    soi: "x",
    road: "x",
    district: "x",
    city: "x",
    province: "x",
    country: "x",
    beneficiaryseq1: "x",
    firstname1: "x",
    lastname1: "x",
    relationid1: "x",
    relation1: "x",
    mobile1: "x",
    beneficiaryseq2: "x",
    firstname2: "x",
    lastname2: "x",
    relationid2: "x",
    relation2: "x",
    mobile2: "x",
    paidseq: "x",
    paidcode: "x",
    paidtype: "x",
    paidamount: "x",
    paidcurrency: "x",
    paidresult: "x",
    paidnote: "x",
    paidby: "x",
    paiduser: "x",
    paiddate: "x",
    payrefno: "x",
    guid: "x",
    statusreq: "x",
    errdesc: "x",
    idtype: "x",
    termconsent: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface EMP_AS4 {
  id: string;
  polno: string;
  refno: string;
  cpo: string;
  status: string;
  enddat: string;
  utime: string;
  effdat: string;
  eid: string;
  henddte: string;
  fcode: string;
  fname: string;
  ename: string;
  sname: string;
  pid: string;
  age: string;
  gender: string;
  add1: string;
  add2: string;
  add3: string;
  add4: string;
  prvid: string;
  zipcod: string;
  phone: string;
  base: string;
  hosp: string;
  pos: string;
  prem: string;
  basesp1: string;
  basesp2: string;
  ipd: string;
  opd: string;
  benefit: string;
  terdat: string;
  terprem: string;
  live: string;
  misc: string;
  usrnme: string;
  cardid: string;
  bcis: string;
  ptype: string;
  heffdte: string;
  pospck: string;
  chgdte: string;
  hospsp1: string;
  hospsp2: string;
  terrorize: string;
  protest: string;
  accicremate: string;
  sickcremate: string;
  sickoracci: string;
  diebyacci: string;
  hospterro: string;
  hospprot: string;
  diebypubveh: string;
  diebypubbui: string;
  hosppubveh: string;
  hosppubbui: string;
  certid: string;
  losofbag: string;
  birthday: string;
  homcontry: string;
  areacover: string;
  deduct: string;
  institute: string;
  campus: string;
  faculty: string;
  degree: string;
  department: string;
  officerid: string;
  bankacc: string;
  banknme: string;
  synctime: string;
  proposalid: string;
  createdat: string;
  updatedat: string;
}

export const EMP_AS4List: EMP_AS4[] = [
  {
    id: "x",
    polno: "x",
    refno: "x",
    cpo: "x",
    status: "x",
    enddat: "x",
    utime: "x",
    effdat: "x",
    eid: "x",
    henddte: "x",
    fcode: "x",
    fname: "x",
    ename: "x",
    sname: "x",
    pid: "x",
    age: "x",
    gender: "x",
    add1: "x",
    add2: "x",
    add3: "x",
    add4: "x",
    prvid: "x",
    zipcod: "x",
    phone: "x",
    base: "x",
    hosp: "x",
    pos: "x",
    prem: "x",
    basesp1: "x",
    basesp2: "x",
    ipd: "x",
    opd: "x",
    benefit: "x",
    terdat: "x",
    terprem: "x",
    live: "x",
    misc: "x",
    usrnme: "x",
    cardid: "x",
    bcis: "x",
    ptype: "x",
    heffdte: "x",
    pospck: "x",
    chgdte: "x",
    hospsp1: "x",
    hospsp2: "x",
    terrorize: "x",
    protest: "x",
    accicremate: "x",
    sickcremate: "x",
    sickoracci: "x",
    diebyacci: "x",
    hospterro: "x",
    hospprot: "x",
    diebypubveh: "x",
    diebypubbui: "x",
    hosppubveh: "x",
    hosppubbui: "x",
    certid: "x",
    losofbag: "x",
    birthday: "x",
    homcontry: "x",
    areacover: "x",
    deduct: "x",
    institute: "x",
    campus: "x",
    faculty: "x",
    degree: "x",
    department: "x",
    officerid: "x",
    bankacc: "x",
    banknme: "x",
    synctime: "x",
    proposalid: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface Emp_Client_AS4 {
  id: string;
  polno: string;
  cpolno: string;
  iempid: string;
  ctype: string;
  iseq: string;
  cinitgroup: string;
  cinitid: string;
  cinit: string;
  cfirstname: string;
  cmiddlename: string;
  clastname: string;
  cinitiden: string;
  ciniten: string;
  cfirstnameen: string;
  cmiddlenameen: string;
  clastnameen: string;
  clongname1: string;
  clongname2: string;
  clongname3: string;
  clongname4: string;
  cidno: string;
  cidtype: string;
  cidexpired: string;
  dbirth: string;
  crace: string;
  cnationality: string;
  cmarital: string;
  csex: string;
  coccupationid: string;
  coccupation: string;
  cjobkind: string;
  nincome: string;
  chomephone: string;
  cofficephone: string;
  cfax: string;
  cmobile: string;
  cemail: string;
  cbranchcode: string;
  cbranchname: string;
  cclientmt: string;
  crdconsent: string;
  crdtaxid: string;
  drdconsentdate: string;
  cisactive: string;
  dcreated: string;
  createdat: string;
  updatedat: string;
}

export const Emp_Client_AS4List: Emp_Client_AS4[] = [
  {
    id: "x",
    polno: "x",
    cpolno: "x",
    iempid: "x",
    ctype: "x",
    iseq: "x",
    cinitgroup: "x",
    cinitid: "x",
    cinit: "x",
    cfirstname: "x",
    cmiddlename: "x",
    clastname: "x",
    cinitiden: "x",
    ciniten: "x",
    cfirstnameen: "x",
    cmiddlenameen: "x",
    clastnameen: "x",
    clongname1: "x",
    clongname2: "x",
    clongname3: "x",
    clongname4: "x",
    cidno: "x",
    cidtype: "x",
    cidexpired: "x",
    dbirth: "x",
    crace: "x",
    cnationality: "x",
    cmarital: "x",
    csex: "x",
    coccupationid: "x",
    coccupation: "x",
    cjobkind: "x",
    nincome: "x",
    chomephone: "x",
    cofficephone: "x",
    cfax: "x",
    cmobile: "x",
    cemail: "x",
    cbranchcode: "x",
    cbranchname: "x",
    cclientmt: "x",
    crdconsent: "x",
    crdtaxid: "x",
    drdconsentdate: "x",
    cisactive: "x",
    dcreated: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface Emp_Lot_AS4 {
  id: string;
  emplotid: string;
  title: string;
  ename: string;
  sname: string;
  age: string;
  gender: string;
  pos: string;
  benefitname: string;
  effdat: string;
  areacover: string;
  lotno_cardid: string;
  vacseq: string;
  pid: string;
  phone: string;
  campus: string;
  birthday: string;
  bankacc: string;
  banknme: string;
  usrnme: string;
  titlecode: string;
  filename: string;
  transstatus: string;
  transferresult: string;
  transferdate: string;
  createdat: string;
  updatedat: string;
}

export const Emp_Lot_AS4List: Emp_Lot_AS4[] = [
  {
    id: "x",
    emplotid: "x",
    title: "x",
    ename: "x",
    sname: "x",
    age: "x",
    gender: "x",
    pos: "x",
    benefitname: "x",
    effdat: "x",
    areacover: "x",
    lotno_cardid: "x",
    vacseq: "x",
    pid: "x",
    phone: "x",
    campus: "x",
    birthday: "x",
    bankacc: "x",
    banknme: "x",
    usrnme: "x",
    titlecode: "x",
    filename: "x",
    transstatus: "x",
    transferresult: "x",
    transferdate: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface EMP_OPTIONAL_AS4 {
  id: string;
  nationality: string;
  confirmstatus: string;
  define3: string;
  define4: string;
  email: string;
  rdconsent: string;
  pdpaproductconsent: string;
  pdpapartnerconsent: string;
  addrtype: string;
  addrno: string;
  building: string;
  floor: string;
  room: string;
  moo: string;
  village: string;
  soi: string;
  road: string;
  district: string;
  city: string;
  province: string;
  country: string;
  beneficiaryseq1: string;
  firstname1: string;
  lastname1: string;
  relationid1: string;
  relation1: string;
  mobile1: string;
  beneficiaryseq2: string;
  firstname2: string;
  lastname2: string;
  relationid2: string;
  relation2: string;
  mobile2: string;
  paidseq: string;
  paidcode: string;
  paidtype: string;
  paidamount: string;
  paidcurrency: string;
  paidresult: string;
  paidnote: string;
  paidby: string;
  paiduser: string;
  paiddate: string;
  payrefno: string;
  officerid: string;
  idtype: string;
  termconsent: string;
  createdat: string;
  updatedat: string;
}

export const EMP_OPTIONAL_AS4List: EMP_OPTIONAL_AS4[] = [
  {
    id: "x",
    nationality: "x",
    confirmstatus: "x",
    define3: "x",
    define4: "x",
    email: "x",
    rdconsent: "x",
    pdpaproductconsent: "x",
    pdpapartnerconsent: "x",
    addrtype: "x",
    addrno: "x",
    building: "x",
    floor: "x",
    room: "x",
    moo: "x",
    village: "x",
    soi: "x",
    road: "x",
    district: "x",
    city: "x",
    province: "x",
    country: "x",
    beneficiaryseq1: "x",
    firstname1: "x",
    lastname1: "x",
    relationid1: "x",
    relation1: "x",
    mobile1: "x",
    beneficiaryseq2: "x",
    firstname2: "x",
    lastname2: "x",
    relationid2: "x",
    relation2: "x",
    mobile2: "x",
    paidseq: "x",
    paidcode: "x",
    paidtype: "x",
    paidamount: "x",
    paidcurrency: "x",
    paidresult: "x",
    paidnote: "x",
    paidby: "x",
    paiduser: "x",
    paiddate: "x",
    payrefno: "x",
    officerid: "x",
    idtype: "x",
    termconsent: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface EmpBnf_AS4 {
  id: string;
  sempcovidid: string;
  sempbnfid: string;
  sbeneficiaryseq: string;
  sfirstname: string;
  slastname: string;
  srelationid: string;
  srelation: string;
  smobile: string;
  createdat: string;
  updatedat: string;
}

export const EmpBnf_AS4List: EmpBnf_AS4[] = [
  {
    id: "x",
    sempcovidid: "x",
    sempbnfid: "x",
    sbeneficiaryseq: "x",
    sfirstname: "x",
    slastname: "x",
    srelationid: "x",
    srelation: "x",
    smobile: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface FI02CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const FI02CLOP_AS4List: FI02CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface GRPWRK_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const GRPWRK_AS4List: GRPWRK_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HEAD_AS4 {
  id: string;
  polno: string;
  effdat: string;
  enddat: string;
  cnttyp: string;
  name: string;
  addr: string;
  add1: string;
  add2: string;
  add3: string;
  add4: string;
  prvid: string;
  zipcod: string;
  phone: string;
  plan: string;
  calc: string;
  cala: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const HEAD_AS4List: HEAD_AS4[] = [
  {
    id: "x",
    polno: "x",
    effdat: "x",
    enddat: "x",
    cnttyp: "x",
    name: "x",
    addr: "x",
    add1: "x",
    add2: "x",
    add3: "x",
    add4: "x",
    prvid: "x",
    zipcod: "x",
    phone: "x",
    plan: "x",
    calc: "x",
    cala: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HELBFT_AS4 {
  id: string;
  bftid: string;
  ptnid: string;
  desct: string;
  desce: string;
  cntdte: string;
  active: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const HELBFT_AS4List: HELBFT_AS4[] = [
  {
    id: "x",
    bftid: "x",
    ptnid: "x",
    desct: "x",
    desce: "x",
    cntdte: "x",
    active: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HELGRP_AS4 {
  id: string;
  polno: string;
  heffdte: string;
  henddte: string;
  grpid: string;
  szeid: string;
  riskno: string;
  grpnme: string;
  premperyear: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const HELGRP_AS4List: HELGRP_AS4[] = [
  {
    id: "x",
    polno: "x",
    heffdte: "x",
    henddte: "x",
    grpid: "x",
    szeid: "x",
    riskno: "x",
    grpnme: "x",
    premperyear: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HELGRPSZE_AS4 {
  id: string;
  szeid: string;
  szenme: string;
  createdat: string;
  updatedat: string;
}

export const HELGRPSZE_AS4List: HELGRPSZE_AS4[] = [
  {
    id: "x",
    szeid: "x",
    szenme: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HELMAPPLN_AS4 {
  id: string;
  bftid: string;
  plnid: string;
  cntdte: string;
  prem: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const HELMAPPLN_AS4List: HELMAPPLN_AS4[] = [
  {
    id: "x",
    bftid: "x",
    plnid: "x",
    cntdte: "x",
    prem: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HELPREMGRP_AS4 {
  id: string;
  szeid: string;
  ptnid: string;
  plnid: string;
  prem: string;
  usrnme: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const HELPREMGRP_AS4List: HELPREMGRP_AS4[] = [
  {
    id: "x",
    szeid: "x",
    ptnid: "x",
    plnid: "x",
    prem: "x",
    usrnme: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HELPTN_AS4 {
  id: string;
  ptnid: string;
  plnid: string;
  eptnnme: string;
  tptnnme: string;
  active: string;
  ptname: string;
  usrnme: string;
  utime: string;
  mobilecovergroup: string;
  mobilecoverseq: string;
  createdat: string;
  updatedat: string;
}

export const HELPTN_AS4List: HELPTN_AS4[] = [
  {
    id: "x",
    ptnid: "x",
    plnid: "x",
    eptnnme: "x",
    tptnnme: "x",
    active: "x",
    ptname: "x",
    usrnme: "x",
    utime: "x",
    mobilecovergroup: "x",
    mobilecoverseq: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface HOSP_AS4 {
  id: string;
  hno: string;
  pno: string;
  grphos: string;
  hname: string;
  createdat: string;
  updatedat: string;
}

export const HOSP_AS4List: HOSP_AS4[] = [
  {
    id: "x",
    hno: "x",
    pno: "x",
    grphos: "x",
    hname: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MLST_DETAIL_AS4 {
  id: string;
  clmno: string;
  conclm: string;
  hcaseno: string;
  dcaseno: string;
  eid: string;
  enddat: string;
  admdat: string;
  bckdat: string;
  event: string;
  payamt: string;
  payee: string;
  hoscde: string;
  tpahosno: string;
  tpahosnme: string;
  othlst: string;
  usrnme: string;
  active: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const MLST_DETAIL_AS4List: MLST_DETAIL_AS4[] = [
  {
    id: "x",
    clmno: "x",
    conclm: "x",
    hcaseno: "x",
    dcaseno: "x",
    eid: "x",
    enddat: "x",
    admdat: "x",
    bckdat: "x",
    event: "x",
    payamt: "x",
    payee: "x",
    hoscde: "x",
    tpahosno: "x",
    tpahosnme: "x",
    othlst: "x",
    usrnme: "x",
    active: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface INSURANCE_AS4 {
  id: string;
  insur_id: string;
  insurname: string;
  createdat: string;
  updatedat: string;
}

export const INSURANCE_AS4List: INSURANCE_AS4[] = [
  {
    id: "x",
    insur_id: "x",
    insurname: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  agntnum: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const IT08CLOP_AS4List: IT08CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    agntnum: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08OTH_AS4 {
  id: string;
  cnttyp: string;
  ocnt: string;
  opremi: string;
  createdat: string;
  updatedat: string;
}

export const IT08OTH_AS4List: IT08OTH_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    ocnt: "x",
    opremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08PRDF_AS4 {
  id: string;
  cnttyp: string;
  polcnt: string;
  premi: string;
  earn: string;
  endocnt: string;
  createdat: string;
  updatedat: string;
}

export const IT08PRDF_AS4List: IT08PRDF_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    polcnt: "x",
    premi: "x",
    earn: "x",
    endocnt: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08S1_AS4 {
  id: string;
  cnttyp: string;
  polcnt: string;
  premi: string;
  createdat: string;
  updatedat: string;
}

export const IT08S1_AS4List: IT08S1_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    polcnt: "x",
    premi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const IT08405_AS4List: IT08405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08409_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const IT08409_AS4List: IT08409_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface IT08413_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  recnt: string;
  repremi: string;
  createdat: string;
  updatedat: string;
}

export const IT08413_AS4List: IT08413_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    recnt: "x",
    repremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface ITAKARINCLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  agntnum: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const ITAKARINCLOP_AS4List: ITAKARINCLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    agntnum: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface KMAX_INPUT_AS4 {
  id: string;
  polno: string;
  effdte: string;
  name: string;
  pid: string;
  cardid: string;
  address: string;
  province: string;
  zipcode: string;
  phone: string;
  hcaseno: string;
  dcaseno: string;
  clmno: string;
  conclm: string;
  occdte: string;
  admdte: string;
  bckdte: string;
  event: string;
  payamt: string;
  sumamt: string;
  hoscde: string;
  payee: string;
  status: string;
  remark: string;
  msg: string;
  utime: string;
  createdat: string;
  updatedat: string;
}

export const KMAX_INPUT_AS4List: KMAX_INPUT_AS4[] = [
  {
    id: "x",
    polno: "x",
    effdte: "x",
    name: "x",
    pid: "x",
    cardid: "x",
    address: "x",
    province: "x",
    zipcode: "x",
    phone: "x",
    hcaseno: "x",
    dcaseno: "x",
    clmno: "x",
    conclm: "x",
    occdte: "x",
    admdte: "x",
    bckdte: "x",
    event: "x",
    payamt: "x",
    sumamt: "x",
    hoscde: "x",
    payee: "x",
    status: "x",
    remark: "x",
    msg: "x",
    utime: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface LCBACKUP_AS4 {
  id: string;
  localtionid: string;
  localtionname: string;
  calss: string;
  department: string;
  createdat: string;
  updatedat: string;
}

export const LCBACKUP_AS4List: LCBACKUP_AS4[] = [
  {
    id: "x",
    localtionid: "x",
    localtionname: "x",
    calss: "x",
    department: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MAR02CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MAR02CLOP_AS4List: MAR02CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MAR04CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MAR04CLOP_AS4List: MAR04CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MAR05CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createda: string;
  updateda: string;
}

export const MAR05CLOP_AS4List: MAR05CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createda: "x",
    updateda: "x",
  },
];

export interface Marine_AS4 {
  id: string;
  seq: string;
  companycode: string;
  insuranceno: string;
  nameget: string;
  address: string;
  whoget: string;
  startdateinsurance: string;
  insurancetime: string;
  enddateinsurance: string;
  boatname: string;
  allowno: string;
  boattype: string;
  numperson: string;
  personget: string;
  limit: string;
  moneydead: string;
  moneytreat: string;
  limitmoney: string;
  insurancepremium: string;
  vat: string;
  stamp: string;
  totalinsurancepremium: string;
  document: string;
  saletype: string;
  companysale: string;
  allowofcompanyno: string;
  madedatecontract: string;
  madedateinsurance: string;
  documentno: string;
  inserancepremiumadd: string;
  taxinsurance: string;
  stampinsurance: string;
  totalmoney: string;
  employeenum: string;
  deadperemployee: string;
  treatperemployee: string;
  numemployeeinboat: string;
  moneynotexceeding: string;
  createdat: string;
  updatedat: string;
}

export const Marine_AS4List: Marine_AS4[] = [
  {
    id: "x",
    seq: "x",
    companycode: "x",
    insuranceno: "x",
    nameget: "x",
    address: "x",
    whoget: "x",
    startdateinsurance: "x",
    insurancetime: "x",
    enddateinsurance: "x",
    boatname: "x",
    allowno: "x",
    boattype: "x",
    numperson: "x",
    personget: "x",
    limit: "x",
    moneydead: "x",
    moneytreat: "x",
    limitmoney: "x",
    insurancepremium: "x",
    vat: "x",
    stamp: "x",
    totalinsurancepremium: "x",
    document: "x",
    saletype: "x",
    companysale: "x",
    allowofcompanyno: "x",
    madedatecontract: "x",
    madedateinsurance: "x",
    documentno: "x",
    inserancepremiumadd: "x",
    taxinsurance: "x",
    stampinsurance: "x",
    totalmoney: "x",
    employeenum: "x",
    deadperemployee: "x",
    treatperemployee: "x",
    numemployeeinboat: "x",
    moneynotexceeding: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MK53CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MK53CLOP_AS4List: MK53CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MSC09OTH_AS4 {
  id: string;
  cnttyp: string;
  ocnt: string;
  opremi: string;
  createdat: string;
  updatedat: string;
}

export const MSC09OTH_AS4List: MSC09OTH_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    ocnt: "x",
    opremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MSC10CLOP_AS4 {
  id: string;
  cnttyp: string;
  ocnt: string;
  opremi: string;
  createdat: string;
  updatedat: string;
}

export const MSC10CLOP_AS4List: MSC10CLOP_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    ocnt: "x",
    opremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MSC09405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const MSC09405_AS4List: MSC09405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MSC09413_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  recnt: string;
  repremi: string;
  createdat: string;
  updatedat: string;
}

export const MSC09413_AS4List: MSC09413_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    recnt: "x",
    repremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTI0285CLOP_AS4 {
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MTI0285CLOP_AS4List: MTI0285CLOP_AS4[] = [
  {
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTI0403CLOP_AS4 {
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MTI0403CLOP_A4SList: MTI0403CLOP_AS4[] = [
  {
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTI0504CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MTI0504CLOP_AS4List: MTI0504CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTI05038CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const MTI05038CLOP_AS4List: MTI05038CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTI0538OTH_AS4 {
  id: string;
  cnttyp: string;
  ocnt: string;
  opremi: string;
  createdat: string;
  updatedat: string;
}

export const MTI0538OTH_AS4List: MTI0538OTH_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    ocnt: "x",
    opremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTI0538PRDF_AS4 {
  id: string;
  cnttyp: string;
  polcnt: string;
  premi: string;
  createdat: string;
  updatedat: string;
}

export const MTI0538PRDF_AS4List: MTI0538PRDF_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    polcnt: "x",
    premi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface MTILOCAL_AS4 {
  id: string;
  empid: string;
  typ: string;
  grp: string;
  prem: string;
  createdat: string;
  updatedat: string;
}

export const MTILOCAL_AS4List: MTILOCAL_AS4[] = [
  {
    id: "x",
    empid: "x",
    typ: "x",
    grp: "x",
    prem: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface NOMOVETAPE_AS4 {
  id: string;
  ndatebcakup: string;
  datemove: string;
  bnumdata: string;
  useid: string;
  typebefore: string;
  typeidendi: string;
  typewin: string;
  typeidendii: string;
  week: string;
  ssc: string;
  createdat: string;
  updatedat: string;
}

export const NOMOVETAPE_AS4List: NOMOVETAPE_AS4[] = [
  {
    id: "x",
    ndatebcakup: "x",
    datemove: "x",
    bnumdata: "x",
    useid: "x",
    typebefore: "x",
    typeidendi: "x",
    typewin: "x",
    typeidendii: "x",
    week: "x",
    ssc: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface OCCHD_AS4 {
  id: string;
  clmno: string;
  polno: string;
  effdat: string;
  enddat: string;
  aprdat: string;
  cnttyp: string;
  inform: string;
  receive: string;
  remrk: string;
  add1: string;
  add2: string;
  add3: string;
  add4: string;
  zipcod: string;
  base: string;
  basesp1: string;
  basesp2: string;
  hosp: string;
  hno: string;
  appr: string;
  aprnme: string;
  cashtype: string;
  usrnme: string;
  utime: string;
  basesp3: string;
  ctime: string;
  jobno: string;
  createdat: string;
  updatedat: string;
}

export const OCCHD_AS4List: OCCHD_AS4[] = [
  {
    id: "x",
    clmno: "x",
    polno: "x",
    effdat: "x",
    enddat: "x",
    aprdat: "x",
    cnttyp: "x",
    inform: "x",
    receive: "x",
    remrk: "x",
    add1: "x",
    add2: "x",
    add3: "x",
    add4: "x",
    zipcod: "x",
    base: "x",
    basesp1: "x",
    basesp2: "x",
    hosp: "x",
    hno: "x",
    appr: "x",
    aprnme: "x",
    cashtype: "x",
    usrnme: "x",
    utime: "x",
    basesp3: "x",
    ctime: "x",
    jobno: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface OCCLST_AS4 {
  id: string;
  clmno: string;
  occnme: string;
  enddat: string;
  utime: string;
  ctp: string;
  amount: string;
  usrnme: string;
  active: string;
  createdat: string;
  updatedat: string;
}

export const OCCLST_AS4List: OCCLST_AS4[] = [
  {
    id: "x",
    clmno: "x",
    occnme: "x",
    enddat: "x",
    utime: "x",
    ctp: "x",
    amount: "x",
    usrnme: "x",
    active: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC07CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  agntnum: string;
  chdrnum: string;
  claim: string;
  cnttype: string;
  expdat: string;
  paid: string;
  balo: string;
  acccost: string;
  disease: string;
  hosp: string;
  createdat: string;
  updatedat: string;
}

export const PAC07CLOP_AS4List: PAC07CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    agntnum: "x",
    chdrnum: "x",
    claim: "x",
    cnttype: "x",
    expdat: "x",
    paid: "x",
    balo: "x",
    acccost: "x",
    disease: "x",
    hosp: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC09CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const PAC09CLOP_AS4List: PAC09CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC09OTH_AS4 {
  id: string;
  cnttyp: string;
  ocnt: string;
  opremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC09OTH_AS4List: PAC09OTH_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    ocnt: "x",
    opremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC09S1_AS4 {
  id: string;
  cnttyp: string;
  polcnt: string;
  premi: string;
  createdat: string;
  updatedat: string;
}

export const PAC09S1_AS4List: PAC09S1_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    polcnt: "x",
    premi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC16CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  chdrnum: string;
  cnttype: string;
  expdat: string;
  claim: string;
  createdat: string;
  updatedat: string;
}

export const PAC16CLOP_AS4List: PAC16CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    chdrnum: "x",
    cnttype: "x",
    expdat: "x",
    claim: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC16S1_AS4 {
  id: string;
  cnttyp: string;
  polcnt: string;
  premi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16S1_AS4List: PAC16S1_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    polcnt: "x",
    premi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC19CLOP_AS4 {
  id: string;
  usrnme: string;
  poltype: string;
  agntnum: string;
  chdrnum: string;
  claim: string;
  cnttype: string;
  expdat: string;
  paid: string;
  balo: string;
  acccost: string;
  disease: string;
  createdat: string;
  updatedat: string;
}

export const PAC19CLOP_AS4List: PAC19CLOP_AS4[] = [
  {
    id: "x",
    usrnme: "x",
    poltype: "x",
    agntnum: "x",
    chdrnum: "x",
    claim: "x",
    cnttype: "x",
    expdat: "x",
    paid: "x",
    balo: "x",
    acccost: "x",
    disease: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC07405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC07405_AS4List: PAC07405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC07409_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  edcnt: string;
  edpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC07409_AS4List: PAC07409_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    edcnt: "x",
    edpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC07413_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  recnt: string;
  repremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC07413_AS4List: PAC07413_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    recnt: "x",
    repremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC09405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC09405_AS4List: PAC09405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC09409_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  edcnt: string;
  edpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC09409_AS4List: PAC09409_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    edcnt: "x",
    edpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface pac16409_AS4 {
  id: strign;
  cnttyp: strign;
  trncod: strign;
  edcnt: strign;
  edpremi: strign;
  createdat: strign;
  updatedat: strign;
}

export const pac16409_AS4List: pac16409_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    edcnt: "x",
    edpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16413_AS4
export interface pac16413_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  recnt: string;
  repremi: string;
  createdat: string;
  updatedat: string;
}

export const pac16413_AS4List: pac16413_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    recnt: "x",
    repremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// papol_AS4
export interface papol_AS4 {
  id        :string;
m_polno   :string;
s_polno   :string;
refno     :string;
cpo       :string;
effdat    :string;
enddat    :string;
heffdte   :string;
acc1      :string;
acc2      :string;
hos1      :string;
hos2      :string;
spc1      :string;
spc2      :string;
tnk       :string;
usrnme    :string;
utime     :string;
createdat :string;
updatedat :string;
}

export const papol_AS4List: papol_AS4[] = [
  {
  id        :"x",
m_polno   :"x",
s_polno   :"x",
refno     :"x",
cpo       :"x",
effdat    :"x",
enddat    :"x",
heffdte   :"x",
acc1      :"x",
acc2      :"x",
hos1      :"x",
hos2      :"x",
spc1      :"x",
spc2      :"x",
tnk       :"x",
usrnme    :"x",
utime     :"x",
createdat :"x",
updatedat :"x",
  },
];

// paymentitem_AS4
export interface paymentitem_AS4 {
  id            :string;
payment_id    :string;
contact_no    :string;
policy_no     :string;
insur_id      :string;
name          :string;
net_premium   :string;
gross_premium :string;
receive_amt   :string;
wh_tax        :string;
rebate_amt    :string;
rebate_vat    :string;
rebate_tax    :string;
prom_rebate   :string;
prom_vat      :string;
prom_tax      :string;
net_amt       :string;
payment_due   :string;
extr04        :string;
agpc          :string;
createdat     :string;
updatedat     :string;
}

export const paymentitem_AS4List: paymentitem_AS4[] = [
  {
id            :"x",
payment_id    :"x",
contact_no    :"x",
policy_no     :"x",
insur_id      :"x",
name          :"x",
net_premium   :"x",
gross_premium :"x",
receive_amt   :"x",
wh_tax        :"x",
rebate_amt    :"x",
rebate_vat    :"x",
rebate_tax    :"x",
prom_rebate   :"x",
prom_vat      :"x",
prom_tax      :"x",
net_amt       :"x",
payment_due   :"x",
extr04        :"x",
agpc          :"x",
createdat     :"x",
updatedat     :"x",
  },
];


// per02clop_AS4
export interface per02clop_AS4 {
  id        :string;
usrnme    :string;
poltype   :string;
chdrnum   :string;
cnttype   :string;
expdat    :string;
claim     :string;
createdat :string;
updatedat :string;
}

export const per02clop_AS4List: per02clop_AS4[] = [
  {
  id        :"x",
usrnme    :"x",
poltype   :"x",
chdrnum   :"x",
cnttype   :"x",
expdat    :"x",
claim     :"x",
createdat :"x",
updatedat :"x",
  },
];

// polinagenttmp_AS4
export interface polinagenttmp_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const polinagenttmp_AS4List: polinagenttmp_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface polinagenttmp_AS4 {
  id         :string;
policyno   :string;
agentno    :string;
effdte     :string;
clmno      :string;
trncod     :string;
usrnme     :string;
name       :string;
addr       :string;
postcde    :string;
type       :string;
issdte     :string;
curdte     :string;
crdate     :string;
occdte     :string;
regno      :string;
chassi     :string;
base       :string;
hosp       :string;
premium    :string;
paid       :string;
balo       :string;
clmdsc     :string;
stamp      :string;
tax        :string;
sticker    :string;
zvehcls    :string;
zmake1     :string;
vhbody     :string;
utime      :string;
createdat  :string;
updatedat  :string;
}

export const polinagenttmp_AS4List: polinagenttmp_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];

// pac16409_AS4
export interface PAC16405_AS4 {
  id: string;
  cnttyp: string;
  trncod: string;
  newcnt: string;
  newpremi: string;
  createdat: string;
  updatedat: string;
}

export const PAC16405_AS4List: PAC16405_AS4[] = [
  {
    id: "x",
    cnttyp: "x",
    trncod: "x",
    newcnt: "x",
    newpremi: "x",
    createdat: "x",
    updatedat: "x",
  },
];
