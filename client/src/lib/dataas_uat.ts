export interface AGENTTMP_AS4 {
id        :  string ; 
agentno   :  string ; 
poltype   :  string ; 
frmdte    :  string ; 
todte     :  string ; 
usrnme    :  string ; 
type      :  string ; 
qrydesc   :  string ; 
trndesc   :  string ; 
createdat :  string ; 
updatedat :  string ; 			  
}


export const AGENTTMP_AS4List: AGENTTMP_AS4[] = [
{             
id        :  "x" , 
agentno   :  "x" , 
poltype   :  "x" , 
frmdte    :  "x" , 
todte     :  "x" , 
usrnme    :  "x" , 
type      :  "x" , 
qrydesc   :  "x" , 
trndesc   :  "x" , 
createdat :  "x" ,
updatedat :  "x" ,
}
];

  export interface AGTINGRP_AS4 {
id?        : string;
agtno     : string;
grpid     : string;
createdat : string;
updatedat : string;	  
}




export const AGTINGRP_AS4List: AGTINGRP_AS4[] = [
{             
id        :  "x",
agtno     :  "x",
grpid     :  "x",
createdat :  "x",
updatedat :  "x",
}
];
  
  export interface AS400HOSP_AS4 {
id         : string;
code       : string;
name       : string;
fullname   : string;
gphcde     : string;
createdat  : string;
updatedat  : string;



	  
}




export const AS400HOSP_AS4List: AS400HOSP_AS4[] = [
  {             
id         :  "x",
code       :  "x",
name       :  "x",
fullname   :  "x",
gphcde     :  "x",
createdat  	:"x",			 
updatedat   :"x", 

  }
  ];
  

  export interface BFTGRP_AS4 {
id         : string;
polno      : string;
heffdte    : string;
henddte    : string;
grpid      : string;
ptnid      : string;
plnid      : string;
tpanme     : string;
usrnme     : string;
utime      : string;
createdat  : string;
updatedat  : string;
}




export const BFTGRP_AS4List: BFTGRP_AS4[] = [
  {             
id         : "x",
polno      : "x",
heffdte    : "x",
henddte    : "x",
grpid      : "x",
ptnid      : "x",
plnid      : "x",
tpanme     : "x",
usrnme     : "x",
utime      : "x",
createdat  : "x",
updatedat  : "x",
   
  }
  ];
  

  export interface BFTPLN_AS4 {
id       : string;
heffdte  : string;
henddte  : string;
grpid    : string;
bftid    : string;
plnid    : string;
cntdte   : string;
prem     : string;
usrnme   : string;
utime    : string;
createdat: string;
updatedat: string;




	  
}




export const BFTPLN_AS4List: BFTPLN_AS4[] = [
  {             
id       : "x",
heffdte  : "x",
henddte  : "x",
grpid    : "x",
bftid    : "x",
plnid    : "x",
cntdte   : "x",
prem     : "x",
usrnme   : "x",
utime    : "x",
createdat: "x",
updatedat: "x",
  }
  ];
  

  export interface Caller_Configuration_AS4 {
id                : string ;
policyno          : string ;
callbyusername    : string ;
callbypassword    : string ;
caller            : string ;
agentno           : string ;
rmkno             : string ;
isacive           : string ;
dcreate           : string ;
dmodified         : string ;
premium           : string ;
createdat         : string ;
updatedat         : string ;
}




export const Caller_Configuration_AS4List: Caller_Configuration_AS4[] = [
  {             
id                : "x",
policyno          : "x",
callbyusername    : "x",
callbypassword    : "x",
caller            : "x",
agentno           : "x",
rmkno             : "x",
isacive           : "x",
dcreate           : "x",
dmodified         : "x",
premium           : "x",
createdat         : "x",
updatedat         : "x",
  }
  ];
  

  export interface CLAIMGARAGELSTTMP_AS4 {
id         : string;
garagenme  : string;
clmcnt     : string;
cost       : string;
fromdte    : string;
todte      : string;
createdat  : string;
updatedat  : string;


	  
}




export const CLAIMGARAGELSTTMP_AS4List: CLAIMGARAGELSTTMP_AS4[] = [
  {             
id         : "x",
garagenme  : "x",
clmcnt     : "x",
cost       : "x",
fromdte    : "x",
todte      : "x",
createdat  : "x",
updatedat  : "x",
    
    
	 
   
  }
  ];
  
export interface ClmDocDetail_AS4 {
id              :string;
dochid          :string;
docdetailid     :string;
utime           :string;
reqdte          :string;
rcvdte          :string;
wait            :string;
active          :string;
usrnme          :string;
createdat       :string;
updatedat       :string;


	  
}




export const ClmDocDetail_AS4List: ClmDocDetail_AS4[] = [
  {             
id              :"x",
dochid          :"x",
docdetailid     :"x",
utime           :"x",
reqdte          :"x",
rcvdte          :"x",
wait            :"x",
active          :"x",
usrnme          :"x",
createdat       :"x",
updatedat       :"x",   
  }
  ];
  
  export interface ClmDocH_AS4 {
id        :string
dochid    :string
utime     :string
status    :string
active    :string
usrnme    :string
createdat :string
updatedat :string  
}




export const ClmDocH_AS4List: ClmDocH_AS4[] = [
  {             
id        : "x",
dochid    : "x",
utime     : "x",
status    : "x",
active    : "x",
usrnme    : "x",
createdat : "x",
updatedat : "x",
  }
  ];
  

  export interface ClmDocDetail_Template_AS4 {
id            :string
dochid        :string
docdetailnme  :string
usrnme        :string
utime         :string
createdat     :string
updatedat     :string

	  
}




export const ClmDocDetail_Template_AS4List: ClmDocDetail_Template_AS4[] = [
  {             
id            : "x",
dochid        : "x",
docdetailnme  : "x",
usrnme        : "x",
utime         : "x",
createdat     : "x",
updatedat     : "x",
	 
   
  }
  ];

  export interface ClmDocRmk_AS4 {
id        :string;
utime     :string;
remark    :string;
usrnme    :string;
createdat :string;
updatedat :string;

	  
}




export const ClmDocRmk_AS4List: ClmDocRmk_AS4[] = [
  {             
id        :"x",
utime     :"x",
remark    :"x",
usrnme    :"x",
createdat :"x",
updatedat :"x",
  }
  ];
  

  export interface ClmDscTmp_AS4 {
id         :string;
usrnme     :string;
poltype    :string;
iden       :string;
clmno      :string;
polno      :string;
typ        :string;
period     :string;
crdte      :string;
datocc     :string;
plclos     :string;
clmdsc     :string;
balo       :string;
paid       :string;
regno      :string;
drvnme     :string;
createdat  :string;
updatedat  :string;
}




export const ClmDscTmp_AS4List: ClmDscTmp_AS4[] = [
  {             
id         :"x",
usrnme     :"x",
poltype    :"x",
iden       :"x",
clmno      :"x",
polno      :"x",
typ        :"x",
period     :"x",
crdte      :"x",
datocc     :"x",
plclos     :"x",
clmdsc     :"x",
balo       :"x",
paid       :"x",
regno      :"x",
drvnme     :"x",
createdat  :"x",
updatedat  :"x",
  }
  ];
  
  export interface CLOPDESC_AS4 {
id           :string;
paid         :string;
balo         :string;
datocc       :string;
clmdsc       :string;
createdat    :string;
updatedat    :string;

	  
}




export const CLOPDESC_AS4List: CLOPDESC_AS4[] = [
  {             
id           :"x",
paid         :"x",
balo         :"x",
datocc       :"x",
clmdsc       :"x",
createdat    :"x",
updatedat    :"x",
  }
  ];
  

  export interface CLOPTMP_AS4 {
id             :string;
poltype        :string;
iden           :string;
expdat         :string;
clmpfx         :string;
clmcoy         :string;
claim          :string;
validflag      :string;
tranno         :string;
termid         :string;
transaction_da :string;
transaction_ti :string;
user           :string;
proctrancd     :string;
procflag       :string;
proc_termid    :string;
proc_tran_date :string;
proc_tran_time :string;
proc_user      :string;
chdrpfx        :string;
chdrcoy        :string;
chdrnum        :string;
clntpfx        :string;
clntcoy        :string;
clntnum        :string;
cnttype        :string;
rsktyp         :string;
rskno          :string;
rimeth         :string;
clcurr         :string;
clrate         :string;
balo           :string;
paid           :string;
ribalo         :string;
ripaid         :string;
datocc         :string;
datrep         :string;
clstat         :string;
clmdsc         :string;
tparty         :string;
assess         :string;
solict         :string;
mevent         :string;
cedref         :string;
subrec         :string;
servbr         :string;
chdrstcda      :string;
chdrstcdb      :string;
chdrstcdc      :string;
chdrstcdd      :string;
chdrstcde      :string;
agntpfx        :string;
agntcoy        :string;
agntnum        :string;
agtype         :string;
solictcd       :string;
zrecvamt       :string;
zrecvind       :string;
user_profile   :string;
job_name       :string;
acccost        :string;
disease        :string;
hosp           :string;
createdat      :string;
updatedat      :string;

	  
}




export const CLOPTMP_AS4List: CLOPTMP_AS4[] = [
  {             
id             : "x",
poltype        : "x",
iden           : "x",
expdat         : "x",
clmpfx         : "x",
clmcoy         : "x",
claim          : "x",
validflag      : "x",
tranno         : "x",
termid         : "x",
transaction_da : "x",
transaction_ti : "x",
user           : "x",
proctrancd     : "x",
procflag       : "x",
proc_termid    : "x",
proc_tran_date : "x",
proc_tran_time : "x",
proc_user      : "x",
chdrpfx        : "x",
chdrcoy        : "x",
chdrnum        : "x",
clntpfx        : "x",
clntcoy        : "x",
clntnum        : "x",
cnttype        : "x",
rsktyp         : "x",
rskno          : "x",
rimeth         : "x",
clcurr         : "x",
clrate         : "x",
balo           : "x",
paid           : "x",
ribalo         : "x",
ripaid         : "x",
datocc         : "x",
datrep         : "x",
clstat         : "x",
clmdsc         : "x",
tparty         : "x",
assess         : "x",
solict         : "x",
mevent         : "x",
cedref         : "x",
subrec         : "x",
servbr         : "x",
chdrstcda      : "x",
chdrstcdb      : "x",
chdrstcdc      : "x",
chdrstcdd      : "x",
chdrstcde      : "x",
agntpfx        : "x",
agntcoy        : "x",
agntnum        : "x",
agtype         : "x",
solictcd       : "x",
zrecvamt       : "x",
zrecvind       : "x",
user_profile   : "x",
job_name       : "x",
acccost        : "x",
disease        : "x",
hosp           : "x",
createdat      : "x",
updatedat      : "x",
  }
  ];
  
  export interface DEP_AS4 {
id         :string;
depnme     :string;
createdat  :string;
updatedat  :string;

	  
}




export const DEP_AS4List: DEP_AS4[] = [
  {             
id         :"x",
depnme     :"x",
createdat  :"x",
updatedat  :"x",
  }
  ];
  

  export interface DV05CLOP_AS4 {
id        :string;
usrnme    :string;
poltype   :string;
agntnum   :string;
chdrnum   :string;
claim     :string;
cnttype   :string;
expdat    :string;
paid      :string;
balo      :string;
acccost   :string;
disease   :string;
createdat :string;
updatedat :string;
}




export const DV05CLOP_AS4List: DV05CLOP_AS4[] = [
  {             
id        :"x",
usrnme    :"x",
poltype   :"x",
agntnum   :"x",
chdrnum   :"x",
claim     :"x",
cnttype   :"x",
expdat    :"x",
paid      :"x",
balo      :"x",
acccost   :"x",
disease   :"x",
createdat :"x",
updatedat :"x",
  }
  ];
  

  export interface DV05OTH_AS4 {
id           :string;
cnttyp       :string;
ocnt         :string;
opremi       :string;
createdat    :string;
updatedat    :string;
	  
}




export const DV05OTH_AS4List: DV05OTH_AS4[] = [
  {             
id           :"x",
cnttyp       :"x",
ocnt         :"x",
opremi       :"x",
createdat    :"x",
updatedat    :"x",
	 
   
  }
  ];
  