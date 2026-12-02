// ============================================================
// APP — Hospital Management System
// Clinical Precision Design System
// Routes: Dashboard, Employees, Patients, Rights, Records, Meds, Plans
// ============================================================

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Patients from "./pages/Patients";
import PatientRights from "./pages/PatientRights";
import MedicalRecords from "./pages/MedicalRecords";
import MedicalRecords2 from "./pages/MedicalRecords2";
import Medications from "./pages/Medications";
import TreatmentPlans from "./pages/TreatmentPlans";
import TreatmentRooms from "./pages/TreatmentRooms";
import Accounting from "./pages/Accounting";
import Appointments from "./pages/Appointments";
import Queue from "./pages/Queue";
import CheckInOut from "./pages/CheckInOut";
import AGENTTMP_AS4 from "./pages/AS4/AGENTTMP_AS4";
import API_AC0001_odb from "./pages/onlinDB/API_AC0001_odb";
import API_AC0002_odb from "./pages/onlinDB/API_AC0002_odb";
import API_AC0003_ADDON_odb from "./pages/onlinDB/API_AC0003_ADDON_odb";
import API_AC0003_odb from "./pages/onlinDB/API_AC0003_odb";
import API_AC0004_odb from "./pages/onlinDB/API_AC0004_odb";
import API_AC0005_odb from "./pages/onlinDB/API_AC0005_odb";
import API_AC0006_odb from "./pages/onlinDB/API_AC0006_odb";
import API_AC0007_odb from "./pages/onlinDB/API_AC0007_odb";
import API_AC0010_odb from "./pages/onlinDB/API_AC0010_odb";
import API_AC0011_odb from "./pages/onlinDB/API_AC0011_odb";
import API_AC0014_odb from "./pages/onlinDB/API_AC0014_odb";
import API_AC0015_odb from "./pages/onlinDB/API_AC0015_odb";
import API_AC0016_odb from "./pages/onlinDB/API_AC0016_odb";
import API_AC0020_odb from "./pages/onlinDB/API_AC0020_odb";
import API_AC0021_odb from "./pages/onlinDB/API_AC0021_odb";
import API_AC0021_Optional_odb from "./pages/onlinDB/API_AC0021_Optional_odb";
import API_AC0022_COVER_odb from "./pages/onlinDB/API_AC0022_COVER_odb";
import API_AC0022_odb from "./pages/onlinDB/API_AC0022_odb";
import API_AC0030_odb from "./pages/onlinDB/API_AC0030_odb";
import API_AC0033_odb from "./pages/onlinDB/API_AC0033_odb";
import API_AC0034_odb from "./pages/onlinDB/API_AC0034_odb";
import API_Agent_odb from "./pages/onlinDB/API_Agent_odb";
import API_BATCHFILE_odb from "./pages/onlinDB/API_BATCHFILE_odb";
import API_Branch_odb from "./pages/onlinDB/API_Branch_odb";
import API_CHG_AC0020_odb from "./pages/onlinDB/API_CHG_AC0020_odb";
import API_CHG_AC0021_odb from "./pages/onlinDB/API_CHG_AC0021_odb";
import API_Commission_odb from "./pages/onlinDB/API_Commission_odb";
import API_Configuration_odb from "./pages/onlinDB/API_Configuration_odb";
import API_Coverage_odb from "./pages/onlinDB/API_Coverage_odb";
import api_covid_Detail_01_odb from "./pages/onlinDB/api_covid_Detail_01_odb";
import api_covid_detail_odb from "./pages/onlinDB/api_covid_detail_odb";
import API_CovidRenewal_LotReceipt_odb from "./pages/onlinDB/API_CovidRenewal_LotReceipt_odb";
import API_CovidRenewal_LotTrans_odb from "./pages/onlinDB/API_CovidRenewal_LotTrans_odb";
import API_CovidRenewal_odb from "./pages/onlinDB/API_CovidRenewal_odb";
import API_CovidRenewal_Sms_odb from "./pages/onlinDB/API_CovidRenewal_Sms_odb";
import API_Insurance_Condition_odb from "./pages/onlinDB/API_Insurance_Condition_odb";
import API_Insured_Register_A00_odb from "./pages/onlinDB/API_Insured_Register_A00_odb";
import API_Insured_Register_Log_odb from "./pages/onlinDB/API_Insured_Register_Log_odb";
import API_Insured_Register_odb from "./pages/onlinDB/API_Insured_Register_odb";
import API_Item_odb from "./pages/onlinDB/API_Item_odb";
import API_JACKET_odb from "./pages/onlinDB/API_JACKET_odb";
import api_jacket_TLS_odb from "./pages/onlinDB/api_jacket_TLS_odb";
import API_OFFLINE_POLICYNO_odb from "./pages/onlinDB/API_OFFLINE_POLICYNO_odb";
import API_OFFLINE_PROPOSALID_odb from "./pages/onlinDB/API_OFFLINE_PROPOSALID_odb";
import API_Partner_odb from "./pages/onlinDB/API_Partner_odb";
import API_ProductContent_odb from "./pages/onlinDB/API_ProductContent_odb";
import API_PromotionBuddy_odb from "./pages/onlinDB/API_PromotionBuddy_odb";
import API_QUOTA_PROVINCE_odb from "./pages/onlinDB/API_QUOTA_PROVINCE_odb";
import API_Request_odb from "./pages/onlinDB/API_Request_odb";
import API_SHOPINIT_odb from "./pages/onlinDB/API_SHOPINIT_odb";
import API_SHOPORDERS_CV103_A_odb from "./pages/onlinDB/API_SHOPORDERS_CV103_A_odb";
import API_SHOPORDERS_odb from "./pages/onlinDB/API_SHOPORDERS_odb";
import API_SMS_obd from "./pages/onlinDB/API_SMS_obd";
import API_USER_odb from "./pages/onlinDB/API_USER_odb";
import API_UserPermission_odb from "./pages/onlinDB/API_UserPermission_odb";
import API_VoucherMaster_odb from "./pages/onlinDB/API_VoucherMaster_odb";
import BK_OI_TumAmpProTB_odb from "./pages/onlinDB/BK_OI_TumAmpProTB_odb";
import CONFIG_FIX_SENTPOLICY_odb from "./pages/onlinDB/CONFIG_FIX_SENTPOLICY_odb";
import CONFIG_SYSTEM_SENTPOLICY_odb from "./pages/onlinDB/CONFIG_SYSTEM_SENTPOLICY_odb";
import OI_AC0000_odb from "./pages/onlinDB/OI_AC0000_odb";
import OI_AC0001_odb from "./pages/onlinDB/OI_AC0001_odb";
import OI_AC0002_odb from "./pages/onlinDB/OI_AC0002_odb";
import oi_ac0003_health_odb from "./pages/onlinDB/oi_ac0003_health_odb";
import OI_AC0003_odb from "./pages/onlinDB/OI_AC0003_odb";
import OI_AC0005_odb from "./pages/onlinDB/OI_AC0005_odb";
import OI_AC0006_odb from "./pages/onlinDB/OI_AC0006_odb";
import OI_AC0007_obd from "./pages/onlinDB/OI_AC0007_obd";
import OI_AC0008_odb from "./pages/onlinDB/OI_AC0008_odb";
import OI_AC0010_odb from "./pages/onlinDB/OI_AC0010_odb";
import OI_AC0011_odb from "./pages/onlinDB/OI_AC0011_odb";
import OI_AC0014_odb from "./pages/onlinDB/OI_AC0014_odb";
import OI_AC0015_odb from "./pages/onlinDB/OI_AC0015_odb";
import OI_AC0021_odb from "./pages/onlinDB/OI_AC0021_odb";
import OI_AC0022_odb from "./pages/onlinDB/OI_AC0022_odb";
import OI_AC0030_odb from "./pages/onlinDB/OI_AC0030_odb";
import OI_AC0032_odb from "./pages/onlinDB/OI_AC0032_odb";
import OI_ActiveID_DEL_odb from "./pages/onlinDB/OI_ActiveID_DEL_odb";
import OI_ActiveID_odb from "./pages/onlinDB/OI_ActiveID_odb";
import OI_ActiveID_ORG_odb from "./pages/onlinDB/OI_ActiveID_ORG_odb";
import OI_Beneficiary_MotorTB_odb from "./pages/onlinDB/OI_Beneficiary_MotorTB_odb";
import OI_BlackListClient_odb from "./pages/onlinDB/OI_BlackListClient_odb";
import OI_BlackListType_odb from "./pages/onlinDB/OI_BlackListType_odb";
import OI_CarBrandTB_odb from "./pages/onlinDB/OI_CarBrandTB_odb";
import OI_CarDescTB_odb from "./pages/onlinDB/OI_CarDescTB_odb";
import OI_CarProvinceTB_odb from "./pages/onlinDB/OI_CarProvinceTB_odb";
import OI_CF0001_odb from "./pages/onlinDB/OI_CF0001_odb";
import OI_CHG_AC0005_odb from "./pages/onlinDB/OI_CHG_AC0005_odb";
import OI_CHG_AC0006_odb from "./pages/onlinDB/OI_CHG_AC0006_odb";
import OI_CHG_AC0010_odb from "./pages/onlinDB/OI_CHG_AC0010_odb";
import OI_CHG_AC0013_odb from "./pages/onlinDB/OI_CHG_AC0013_odb";
import OI_CHG_AC0014_odb from "./pages/onlinDB/OI_CHG_AC0014_odb";
import OI_CHG_AC0020_odb from "./pages/onlinDB/OI_CHG_AC0020_odb";
import OI_CHG_AC0021_odb from "./pages/onlinDB/OI_CHG_AC0021_odb";
import OI_CHG_AC0022_obd from "./pages/onlinDB/OI_CHG_AC0022_obd";
import OI_CHG_AC0030_odb from "./pages/onlinDB/OI_CHG_AC0030_odb";
import OI_CHG_TRANS_HOME_odb from "./pages/onlinDB/OI_CHG_TRANS_HOME_odb";
import OI_CHG_TRANS_MOTOR_odb from "./pages/onlinDB/OI_CHG_TRANS_MOTOR_odb";
import OI_CHG_TRANS_PA01_odb from "./pages/onlinDB/OI_CHG_TRANS_PA01_odb";
import OI_CHG_TRANS_PA02_odb from "./pages/onlinDB/OI_CHG_TRANS_PA02_odb";
import OI_CHG_TRANS_PA03_odb from "./pages/onlinDB/OI_CHG_TRANS_PA03_odb";
import OI_CHG_TRANS_PA04_odb from "./pages/onlinDB/OI_CHG_TRANS_PA04_odb";
import OI_CHG_TRANS_PA05_odb from "./pages/onlinDB/OI_CHG_TRANS_PA05_odb";
import OI_CIS0026_odb from "./pages/onlinDB/OI_CIS0026_odb";
import OI_codeList_odb from "./pages/onlinDB/OI_codeList_odb";
import OI_Configuration_odb from "./pages/onlinDB/OI_Configuration_odb";
import OI_CountriesTB_odb from "./pages/onlinDB/OI_CountriesTB_odb";
import OI_DataTFB_odb from "./pages/onlinDB/OI_DataTFB_odb";
import OI_DestinationTB_odb from "./pages/onlinDB/OI_DestinationTB_odb";
import OI_Event_Log_odb from "./pages/onlinDB/OI_Event_Log_odb";
import OI_Event_LogType_odb from "./pages/onlinDB/OI_Event_LogType_odb";
import OI_Event_Trans_odb from "./pages/onlinDB/OI_Event_Trans_odb";
import OI_HolidayTB_odb from "./pages/onlinDB/OI_HolidayTB_odb";
import OI_logpw_odb from "./pages/onlinDB/OI_logpw_odb";
import OI_MotorRunNo_odb from "./pages/onlinDB/OI_MotorRunNo_odb";
import OI_MotorRunNo_ORG_obd from "./pages/onlinDB/OI_MotorRunNo_ORG_obd";
import OI_NationalityTB_odb from "./pages/onlinDB/OI_NationalityTB_odb";
import OI_NonMotorRunNo_odb from "./pages/onlinDB/OI_NonMotorRunNo_odb";
import OI_OccupationTB_odb from "./pages/onlinDB/OI_OccupationTB_odb";
import OI_OFFLINE_COVID19_odb from "./pages/onlinDB/OI_OFFLINE_COVID19_odb";
import OI_OIC_MOTOR_odb from "./pages/onlinDB/OI_OIC_MOTOR_odb";
import OI_PrintPolicy_odb from "./pages/onlinDB/OI_PrintPolicy_odb";
import OI_PrintPolicy_paq_odb from "./pages/onlinDB/OI_PrintPolicy_paq_odb";
import OI_PROMOTION_odb from "./pages/onlinDB/OI_PROMOTION_odb";
import OI_ProposalUsed_odb from "./pages/onlinDB/OI_ProposalUsed_odb";
import OI_RelationTB_odb from "./pages/onlinDB/OI_RelationTB_odb";
import OI_RunNoCoupon_odb from "./pages/onlinDB/OI_RunNoCoupon_odb";
import OI_StaffLicense_EMAIL_odb from "./pages/onlinDB/OI_StaffLicense_EMAIL_odb";
import OI_StaffLicense_odb from "./pages/onlinDB/OI_StaffLicense_odb";
import OI_TitleTB_odb from "./pages/onlinDB/OI_TitleTB_odb";
import OI_TRANS_HOME_odb from "./pages/onlinDB/OI_TRANS_HOME_odb";
import OI_TRANS_MOTOR_odb from "./pages/onlinDB/OI_TRANS_MOTOR_odb";
import OI_TRANS_PA01_odb from "./pages/onlinDB/OI_TRANS_PA01_odb";
import OI_TRANS_PA02_odb from "./pages/onlinDB/OI_TRANS_PA02_odb";
import OI_TRANS_PA03_odb from "./pages/onlinDB/OI_TRANS_PA03_odb";
import OI_TRANS_PA04_odb from "./pages/onlinDB/OI_TRANS_PA04_odb";
import OI_TRANS_PA05_odb from "./pages/onlinDB/OI_TRANS_PA05_odb";
import OI_TransPromotion_odb from "./pages/onlinDB/OI_TransPromotion_odb";
import OI_TumAmpProTB_odb from "./pages/onlinDB/OI_TumAmpProTB_odb";
import OI_UnlockEvent_odb from "./pages/onlinDB/OI_UnlockEvent_odb";
import OI_UserBranch_odb from "./pages/onlinDB/OI_UserBranch_odb";
import QR_DATA_odb from "./pages/onlinDB/QR_DATA_odb";
import RPT_ACTKB002_odb from "./pages/onlinDB/RPT_ACTKB002_odb";
import RPT_ACTKB004_odb from "./pages/onlinDB/RPT_ACTKB004_odb";
import RPT_ACTKB005_odb from "./pages/onlinDB/RPT_ACTKB005_odb";
import RPT_ACTKB006_odb from "./pages/onlinDB/RPT_ACTKB006_odb";
import RPT_ACTKB007_odb from "./pages/onlinDB/RPT_ACTKB007_odb";
import RPT_ACTKB013_odb from "./pages/onlinDB/RPT_ACTKB013_odb";
import RPT_ACTKB009_odb from "./pages/onlinDB/RPT_ACTKB009_odb";
import RPT_ACTKB015_odb from "./pages/onlinDB/RPT_ACTKB015_odb";
import RPT_ACTKB016_odb from "./pages/onlinDB/RPT_ACTKB016_odb";
import RPT_ACTKB018_odb from "./pages/onlinDB/RPT_ACTKB018_odb";
import RPT_ACTKB019_odb from "./pages/onlinDB/RPT_ACTKB019_odb";
import RPT_ACTKB020_odb from "./pages/onlinDB/RPT_ACTKB020_odb";
import RPT_ACTKB022_odb from "./pages/onlinDB/RPT_ACTKB022_odb";
import RPT_ACTKB021_odb from "./pages/onlinDB/RPT_ACTKB021_odb";
import RPT_ACTKB023_odb from "./pages/onlinDB/RPT_ACTKB023_odb";
import Temp_KbankAuditor_odb from "./pages/onlinDB/Temp_KbankAuditor_odb";
import Temp_KbankAuditor1_odb from "./pages/onlinDB/Temp_KbankAuditor1_odb";
import Temp_KbankAuditor2_odb from "./pages/onlinDB/Temp_KbankAuditor2_odb";
import userLog_odb from "./pages/onlinDB/userLog_odb";
import UTM_KBANK_odb from "./pages/onlinDB/UTM_KBANK_odb";
import ZAGENT_odb from "./pages/onlinDB/ZAGENT_odb";
import bkextagent_JV from "./pages/Java/bkextagent_JV";
import claimnotifyhistory_JV from "./pages/Java/claimnotifyhistory_JV";
import claimnotifyrequest_JV from "./pages/Java/claimnotifyrequest_JV";
import configauthoritychannelmember_JV from "./pages/Java/configauthoritychannelmember_JV";
import configauthoritymember_JV from "./pages/Java/configauthoritymember_JV";
import configcarpricecalculate_JV from "./pages/Java/configcarpricecalculate_JV";
import configdatauserdchannelprivilege_JV from "./pages/Java/configdatauserdchannelprivilege_JV";
import configemailtemplate_JV from "./pages/Java/configemailtemplate_JV";
import configgroup_JV from "./pages/Java/configgroup_JV";
import configgroupmember_JV from "./pages/Java/configgroupmember_JV";
import configgroupmembertemp_JV from "./pages/Java/configgroupmembertemp_JV";
import configmotorauthorityemployeelevel_JV from "./pages/Java/configmotorauthorityemployeelevel_JV";
import configmotorbrandimage_JV from "./pages/Java/configmotorbrandimage_JV";
import configmotorguidelinefield_JV from "./pages/Java/configmotorguidelinefield_JV";
import configmotorguidelinemodel_JV from "./pages/Java/configmotorguidelinemodel_JV";
import configownerchannel_JV from "./pages/Java/configownerchannel_JV";
import configownerchannelmember_JV from "./pages/Java/configownerchannelmember_JV";
import configprivilege_JV from "./pages/Java/configprivilege_JV";
import configrefno_JV from "./pages/Java/configrefno_JV";
import configsetting_JV from "./pages/Java/configsetting_JV";
import employee_JV from "./pages/Java/employee_JV";
import extcarsubmodel_JV from "./pages/Java/extcarsubmodel_JV";
import extcontactstaffbydchannel_JV from "./pages/Java/extcontactstaffbydchannel_JV";
import extcontracttype_JV from "./pages/Java/extcontracttype_JV";
import extcountries_JV from "./pages/Java/extcountries_JV";
import extdchannel_JV from "./pages/Java/extdchannel_JV";
import extdisaster_JV from "./pages/Java/extdisaster_JV";
import extemployee_JV from "./pages/Java/extemployee_JV";
import extmotorcarpackage_JV from "./pages/Java/extmotorcarpackage_JV";
import extmotorchgclaim_JV from "./pages/Java/extmotorchgclaim_JV";
import extmotorchgnotice_JV from "./pages/Java/extmotorchgnotice_JV";
import extmotorcontactstaff_JV from "./pages/Java/extmotorcontactstaff_JV";
import extmotorpackagecontrol_JV from "./pages/Java/extmotorpackagecontrol_JV";
import extmotorprempackagemaster_JV from "./pages/Java/extmotorprempackagemaster_JV";
import extmotorrenewnoticecombine_JV from "./pages/Java/extmotorrenewnoticecombine_JV";
import extmotorrenewnoticedetail_JV from "./pages/Java/extmotorrenewnoticedetail_JV";
import extnonmotorrenewal_JV from "./pages/Java/extnonmotorrenewal_JV";
import extservmonitor_JV from "./pages/Java/extservmonitor_JV";
import facreinterface_JV from "./pages/Java/facreinterface_JV";
import importagnt400_JV from "./pages/Java/importagnt400_JV";
import insureaddress_JV from "./pages/Java/insureaddress_JV";
import insurepayment_JV from "./pages/Java/insurepayment_JV";
import insureperson_JV from "./pages/Java/insureperson_JV";
import insuretransaction_JV from "./pages/Java/insuretransaction_JV";
import masestablishmentriskrate_JV from "./pages/Java/masestablishmentriskrate_JV";
import masmotorcampaignagent_JV from "./pages/Java/masmotorcampaignagent_JV";
import masmotorpolicytype_JV from "./pages/Java/masmotorpolicytype_JV";
import masreason_JV from "./pages/Java/masreason_JV";
import masreinsurer_JV from "./pages/Java/masreinsurer_JV";
import masreinsurerrating_JV from "./pages/Java/masreinsurerrating_JV";
import mastoollist_JV from "./pages/Java/mastoollist_JV";
import motor_JV from "./pages/Java/motor_JV";
import motordetail_JV from "./pages/Java/motordetail_JV";
import motordetailhistory_JV from "./pages/Java/motordetailhistory_JV";
import motorfacre_JV from "./pages/Java/motorfacre_JV";
import motorfleet_JV from "./pages/Java/motorfleet_JV";
import motorfleetimport_JV from "./pages/Java/motorfleetimport_JV";
import motorhistory_JV from "./pages/Java/motorhistory_JV";
import motorpackagedetail_JV from "./pages/Java/motorpackagedetail_JV";
import motorpackagedetailhistory_JV from "./pages/Java/motorpackagedetailhistory_JV";
import motorpostdata_JV from "./pages/Java/motorpostdata_JV";
import motorpostfile_JV from "./pages/Java/motorpostfile_JV";
import motorrevisionhistory_JV from "./pages/Java/motorrevisionhistory_JV";
import motorrevisionhistorydetail_JV from "./pages/Java/motorrevisionhistorydetail_JV";
import motorrevisionhistorypackagedetail_JV from "./pages/Java/motorrevisionhistorypackagedetail_JV";
import motortransactionuser_JV from "./pages/Java/motortransactionuser_JV";
import motorvalidateguideline_JV from "./pages/Java/motorvalidateguideline_JV";
import nonmotor_JV from "./pages/Java/nonmotor_JV";
import nonmotorendrosementlist_JV from "./pages/Java/nonmotorendrosementlist_JV";
import nonmotorfacre_JV from "./pages/Java/nonmotorfacre_JV";
import nonmotorfacredetail_JV from "./pages/Java/nonmotorfacredetail_JV";
import nonmotorproductrevision_JV from "./pages/Java/nonmotorproductrevision_JV";
import nonmotorrenewallist_JV from "./pages/Java/nonmotorrenewallist_JV";
import nonmotorrequest_JV from "./pages/Java/nonmotorrequest_JV";
import nonmotorrevision_JV from "./pages/Java/nonmotorrevision_JV";
import nonmotorsurvey_JV from "./pages/Java/nonmotorsurvey_JV";
import temperrorcomemnt_JV from "./pages/Java/temperrorcomemnt_JV";
import tempusergroupsource_JV from "./pages/Java/tempusergroupsource_JV";
import tempusernos_JV from "./pages/Java/tempusernos_JV";
import transactionattachment_JV from "./pages/Java/transactionattachment_JV";
import user_JV from "./pages/Java/user_JV";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/employees" component={Employees} />
      <Route path="/patients" component={Patients} />
      <Route path="/rights" component={PatientRights} />
      <Route path="/records" component={MedicalRecords} />
      <Route path="/records2" component={MedicalRecords2} />
      <Route path="/medications" component={Medications} />
      <Route path="/treatment-plans" component={TreatmentPlans} />
      <Route path="/rooms" component={TreatmentRooms} />
      <Route path="/accounting" component={Accounting} />
      <Route path="/appointments" component={Appointments} />
      <Route path="/queue" component={Queue} />
      <Route path="/queue" component={Queue} />
      <Route path="/checkin" component={CheckInOut} />
      <Route path="/404" component={NotFound} />
      <Route path="/AGENTTMP_AS4" component={AGENTTMP_AS4} />
      {/* OnlineDB */}
      <Route path="/API_AC0001_odb" component={API_AC0001_odb} />
      <Route path="/API_AC0002_odb" component={API_AC0002_odb} />
      <Route path="/API_AC0003_ADDON_odb" component={API_AC0003_ADDON_odb} />
      <Route path="/API_AC0003_odb" component={API_AC0003_odb} />
      <Route path="/API_AC0004_odb" component={API_AC0004_odb} />
      <Route path="/API_AC0005_odb" component={API_AC0005_odb} />
      <Route path="/API_AC0006_odb" component={API_AC0006_odb} />
      <Route path="/API_AC0007_odb" component={API_AC0007_odb} />
      <Route path="/API_AC0010_odb" component={API_AC0010_odb} />
      <Route path="/API_AC0011_odb" component={API_AC0011_odb} />
      <Route path="/API_AC0014_odb" component={API_AC0014_odb} />
      <Route path="/API_AC0015_odb" component={API_AC0015_odb} />
      <Route path="/API_AC0016_odb" component={API_AC0016_odb} />
      <Route path="/API_AC0020_odb" component={API_AC0020_odb} />
      <Route path="/API_AC0021_odb" component={API_AC0021_odb} />
      <Route
        path="/API_AC0021_Optional_odb"
        component={API_AC0021_Optional_odb}
      />
      <Route path="/API_AC0022_COVER_odb" component={API_AC0022_COVER_odb} />
      <Route path="/API_AC0022_odb" component={API_AC0022_odb} />
      <Route path="/API_AC0030_odb" component={API_AC0030_odb} />
      <Route path="/API_AC0033_odb" component={API_AC0033_odb} />
      <Route path="/API_AC0034_odb" component={API_AC0034_odb} />
      <Route path="/API_Agent_odb" component={API_Agent_odb} />
      <Route path="/API_BATCHFILE_odb" component={API_BATCHFILE_odb} />
      <Route path="/API_Branch_odb" component={API_Branch_odb} />
      <Route path="/API_CHG_AC0020_odb" component={API_CHG_AC0020_odb} />
      <Route path="/API_CHG_AC0021_odb" component={API_CHG_AC0021_odb} />
      <Route path="/API_Commission_odb" component={API_Commission_odb} />
      <Route path="/API_Configuration_odb" component={API_Configuration_odb} />
      <Route path="/API_Coverage_odb" component={API_Coverage_odb} />
      <Route
        path="/api_covid_Detail_01_odb"
        component={api_covid_Detail_01_odb}
      />
      <Route path="/api_covid_detail_odb" component={api_covid_detail_odb} />
      <Route
        path="/API_CovidRenewal_LotReceipt_odb"
        component={API_CovidRenewal_LotReceipt_odb}
      />
      <Route
        path="/API_CovidRenewal_LotTrans_odb"
        component={API_CovidRenewal_LotTrans_odb}
      />
      <Route path="/API_CovidRenewal_odb" component={API_CovidRenewal_odb} />
      <Route
        path="/API_CovidRenewal_Sms_odb"
        component={API_CovidRenewal_Sms_odb}
      />
      <Route
        path="/API_Insurance_Condition_odb"
        component={API_Insurance_Condition_odb}
      />
      <Route
        path="/API_Insured_Register_A00_odb"
        component={API_Insured_Register_A00_odb}
      />
      <Route
        path="/API_Insured_Register_Log_odb"
        component={API_Insured_Register_Log_odb}
      />
      <Route
        path="/API_Insured_Register_odb"
        component={API_Insured_Register_odb}
      />
      <Route path="/API_Item_odb" component={API_Item_odb} />
      <Route path="/API_JACKET_odb" component={API_JACKET_odb} />
      <Route path="/api_jacket_TLS_odb" component={api_jacket_TLS_odb} />
      <Route
        path="/API_OFFLINE_POLICYNO_odb"
        component={API_OFFLINE_POLICYNO_odb}
      />
      <Route
        path="/API_OFFLINE_PROPOSALID_odb"
        component={API_OFFLINE_PROPOSALID_odb}
      />
      <Route path="/API_Partner_odb" component={API_Partner_odb} />
      <Route
        path="/API_ProductContent_odb"
        component={API_ProductContent_odb}
      />
      <Route
        path="/API_PromotionBuddy_odb"
        component={API_PromotionBuddy_odb}
      />
      <Route
        path="/API_QUOTA_PROVINCE_odb"
        component={API_QUOTA_PROVINCE_odb}
      />
      <Route path="/API_Request_odb" component={API_Request_odb} />
      <Route path="/API_SHOPINIT_odb" component={API_SHOPINIT_odb} />
      <Route
        path="/API_SHOPORDERS_CV103_A_odb"
        component={API_SHOPORDERS_CV103_A_odb}
      />
      <Route path="/API_SHOPORDERS_odb" component={API_SHOPORDERS_odb} />
      <Route path="/API_SMS_obd" component={API_SMS_obd} />
      <Route path="/API_USER_odb" component={API_USER_odb} />
      <Route
        path="/API_UserPermission_odb"
        component={API_UserPermission_odb}
      />
      <Route path="/API_VoucherMaster_odb" component={API_VoucherMaster_odb} />
      <Route path="/BK_OI_TumAmpProTB_odb" component={BK_OI_TumAmpProTB_odb} />
      <Route
        path="/CONFIG_FIX_SENTPOLICY_odb"
        component={CONFIG_FIX_SENTPOLICY_odb}
      />
      <Route
        path="/CONFIG_SYSTEM_SENTPOLICY_odb"
        component={CONFIG_SYSTEM_SENTPOLICY_odb}
      />
      <Route path="/OI_AC0000_odb" component={OI_AC0003_odb} />
      <Route path="/OI_AC0001_odb" component={OI_AC0001_odb} />
      <Route path="/OI_AC0002_odb" component={OI_AC0002_odb} />
      <Route path="/oi_ac0003_health_odb" component={oi_ac0003_health_odb} />
      <Route path="/OI_AC0005_odb" component={OI_AC0005_odb} />
      <Route path="/OI_AC0006_odb" component={OI_AC0006_odb} />
      <Route path="/OI_AC0007_obd" component={OI_AC0007_obd} />
      <Route path="/OI_AC0008_odb" component={OI_AC0008_odb} />
      <Route path="/OI_AC0010_odb" component={OI_AC0010_odb} />
      <Route path="/OI_AC0011_odb" component={OI_AC0011_odb} />
      <Route path="/OI_AC0014_odb" component={OI_AC0014_odb} />
      <Route path="/OI_AC0015_odb" component={OI_AC0015_odb} />
      <Route path="/OI_AC0021_odb" component={OI_AC0021_odb} />
      <Route path="/OI_AC0022_odb" component={OI_AC0022_odb} />
      <Route path="/OI_AC0030_odb" component={OI_AC0030_odb} />
      <Route path="/OI_AC0032_odb" component={OI_AC0032_odb} />
      <Route path="/OI_ActiveID_DEL_odb" component={OI_ActiveID_DEL_odb} />
      <Route path="/OI_ActiveID_odb" component={OI_ActiveID_odb} />
      <Route path="/OI_ActiveID_ORG_odb" component={OI_ActiveID_ORG_odb} />
      {/* <Route path="/OI_App_Package_Cover_odb" component={OI_App_Package_Cover_odb} /> */}
      <Route
        path="/OI_Beneficiary_MotorTB_odb"
        component={OI_Beneficiary_MotorTB_odb}
      />
      <Route
        path="/OI_BlackListClient_odb"
        component={OI_BlackListClient_odb}
      />
      <Route path="/OI_BlackListType_odb" component={OI_BlackListType_odb} />
      <Route path="/OI_CarBrandTB_odb" component={OI_CarBrandTB_odb} />
      <Route path="/OI_CarDescTB_odb" component={OI_CarDescTB_odb} />
      <Route path="/OI_CarProvinceTB_odb" component={OI_CarProvinceTB_odb} />
      <Route path="/OI_CF0001_odb" component={OI_CF0001_odb} />
      <Route path="/OI_CHG_AC0005_odb" component={OI_CHG_AC0005_odb} />
      <Route path="/OI_CHG_AC0006_odb" component={OI_CHG_AC0006_odb} />
      <Route path="/OI_CHG_AC0010_odb" component={OI_CHG_AC0010_odb} />
      <Route path="/OI_CHG_AC0013_odb" component={OI_CHG_AC0013_odb} />
      <Route path="/OI_CHG_AC0014_odb" component={OI_CHG_AC0014_odb} />
      <Route path="/OI_CHG_AC0020_odb" component={OI_CHG_AC0020_odb} />
      <Route path="/OI_CHG_AC0021_odb" component={OI_CHG_AC0021_odb} />
      <Route path="/OI_CHG_AC0022_obd" component={OI_CHG_AC0022_obd} />
      <Route path="/OI_CHG_AC0030_odb" component={OI_CHG_AC0030_odb} />
      <Route path="/OI_CHG_TRANS_HOME_odb" component={OI_CHG_TRANS_HOME_odb} />
      <Route
        path="/OI_CHG_TRANS_MOTOR_odb"
        component={OI_CHG_TRANS_MOTOR_odb}
      />
      <Route path="/OI_CHG_TRANS_PA01_odb" component={OI_CHG_TRANS_PA01_odb} />
      <Route path="/OI_CHG_TRANS_PA02_odb" component={OI_CHG_TRANS_PA02_odb} />
      <Route path="/OI_CHG_TRANS_PA03_odb" component={OI_CHG_TRANS_PA03_odb} />
      <Route path="/OI_CHG_TRANS_PA04_odb" component={OI_CHG_TRANS_PA04_odb} />
      <Route path="/OI_CHG_TRANS_PA05_odb" component={OI_CHG_TRANS_PA05_odb} />
      <Route path="/OI_CIS0026_odb" component={OI_CIS0026_odb} />
      <Route path="/OI_codeList_odb" component={OI_codeList_odb} />
      <Route path="/OI_Configuration_odb" component={OI_Configuration_odb} />
      <Route path="/OI_CountriesTB_odb" component={OI_CountriesTB_odb} />
      <Route path="/OI_DataTFB_odb" component={OI_DataTFB_odb} />
      <Route path="/OI_DestinationTB_odb" component={OI_DestinationTB_odb} />
      <Route path="/OI_Event_Log_odb" component={OI_Event_Log_odb} />
      <Route path="/OI_Event_LogType_odb" component={OI_Event_LogType_odb} />
      <Route path="/OI_Event_Trans_odb" component={OI_Event_Trans_odb} />
      <Route path="/OI_HolidayTB_odb" component={OI_HolidayTB_odb} />
      <Route path="/OI_logpw_odb" component={OI_logpw_odb} />
      <Route path="/OI_MotorRunNo_odb" component={OI_MotorRunNo_odb} />
      <Route path="/OI_MotorRunNo_ORG_obd" component={OI_MotorRunNo_ORG_obd} />
      <Route path="/OI_NationalityTB_odb" component={OI_NationalityTB_odb} />
      <Route path="/OI_NonMotorRunNo_odb" component={OI_NonMotorRunNo_odb} />
      <Route path="/OI_OccupationTB_odb" component={OI_OccupationTB_odb} />
      <Route
        path="/OI_OFFLINE_COVID19_odb"
        component={OI_OFFLINE_COVID19_odb}
      />
      <Route path="/OI_OIC_MOTOR_odb" component={OI_OIC_MOTOR_odb} />
      <Route path="/OI_PrintPolicy_odb" component={OI_PrintPolicy_odb} />
      <Route
        path="/OI_PrintPolicy_paq_odb"
        component={OI_PrintPolicy_paq_odb}
      />
      <Route path="/OI_PROMOTION_odb" component={OI_PROMOTION_odb} />
      <Route path="/OI_ProposalUsed_odb" component={OI_ProposalUsed_odb} />
      <Route path="/OI_RelationTB_odb" component={OI_RelationTB_odb} />
      <Route path="/OI_RunNoCoupon_odb" component={OI_RunNoCoupon_odb} />
      <Route
        path="/OI_StaffLicense_EMAIL_odb"
        component={OI_StaffLicense_EMAIL_odb}
      />
      <Route path="/OI_StaffLicense_odb" component={OI_StaffLicense_odb} />
      <Route path="/OI_TitleTB_odb" component={OI_TitleTB_odb} />
      <Route path="/OI_TRANS_HOME_odb" component={OI_TRANS_HOME_odb} />
      <Route path="/OI_TRANS_MOTOR_odb" component={OI_TRANS_MOTOR_odb} />
      <Route path="/API_AC0001_odb" component={API_AC0001_odb} />
      <Route path="/API_AC0001_odb" component={API_AC0001_odb} />
      <Route path="/OI_TRANS_PA01_odb" component={OI_TRANS_PA01_odb} />
      <Route path="/OI_TRANS_PA02_odb" component={OI_TRANS_PA02_odb} />
      <Route path="/OI_TRANS_PA03_odb" component={OI_TRANS_PA03_odb} />
      <Route path="/OI_TRANS_PA04_odb" component={OI_TRANS_PA04_odb} />
      <Route path="/OI_TRANS_PA05_odb" component={OI_TRANS_PA05_odb} />
      <Route path="/OI_TransPromotion_odb" component={OI_TransPromotion_odb} />
      <Route path="/OI_TumAmpProTB_odb" component={OI_TumAmpProTB_odb} />
      <Route path="/OI_UnlockEvent_odb" component={OI_UnlockEvent_odb} />
      <Route path="/OI_UserBranch_odb" component={OI_UserBranch_odb} />
      <Route path="/QR_DATA_odb" component={QR_DATA_odb} />
      <Route path="/RPT_ACTKB002_odb" component={RPT_ACTKB002_odb} />
      <Route path="/RPT_ACTKB004_odb" component={RPT_ACTKB004_odb} />
      <Route path="/RPT_ACTKB005_odb" component={RPT_ACTKB005_odb} />
      <Route path="/API_AC0001_odb" component={RPT_ACTKB006_odb} />
      <Route path="/RPT_ACTKB007_odb" component={RPT_ACTKB007_odb} />
      <Route path="/RPT_ACTKB009_odb" component={RPT_ACTKB009_odb} />
      <Route path="/RPT_ACTKB013_odb" component={RPT_ACTKB013_odb} />
      <Route path="/RPT_ACTKB015_odb" component={RPT_ACTKB015_odb} />
      <Route path="/RPT_ACTKB016_odb" component={RPT_ACTKB016_odb} />
      <Route path="/RPT_ACTKB018_odb" component={RPT_ACTKB018_odb} />
      <Route path="/RPT_ACTKB019_odb" component={RPT_ACTKB019_odb} />
      <Route path="/RPT_ACTKB020_odb" component={RPT_ACTKB020_odb} />
      <Route path="/RPT_ACTKB021_odb" component={RPT_ACTKB021_odb} />
      <Route path="/RPT_ACTKB022_odb" component={RPT_ACTKB022_odb} />
      <Route path="/RPT_ACTKB023_odb" component={RPT_ACTKB023_odb} />
      <Route path="/Temp_KbankAuditor_odb" component={Temp_KbankAuditor_odb} />
      <Route
        path="/Temp_KbankAuditor1_odb"
        component={Temp_KbankAuditor1_odb}
      />
      <Route
        path="/Temp_KbankAuditor2_odb"
        component={Temp_KbankAuditor2_odb}
      />
      <Route path="/userLog_odb" component={userLog_odb} />
      <Route path="/UTM_KBANK_odb" component={UTM_KBANK_odb} />
      <Route path="/ZAGENT_odb" component={ZAGENT_odb} />

      {/* Jva */}
      <Route path="/bkextagent_JV" component={bkextagent_JV} />
      <Route path="/claimnotifyhistory_JV" component={claimnotifyhistory_JV} />
      <Route path="/claimnotifyrequest_JV" component={claimnotifyrequest_JV} />
      <Route
        path="/configauthoritychannelmember_JV"
        component={configauthoritychannelmember_JV}
      />
      <Route
        path="/configauthoritymember_JV"
        component={configauthoritymember_JV}
      />
      <Route
        path="/configcarpricecalculate_JV"
        component={configcarpricecalculate_JV}
      />
      <Route
        path="/configdatauserdchannelprivilege_JV"
        component={configdatauserdchannelprivilege_JV}
      />
      <Route
        path="/configemailtemplate_JV"
        component={configemailtemplate_JV}
      />
      <Route path="/configgroup_JV" component={configgroup_JV} />
      <Route path="/configgroupmember_JV" component={configgroupmember_JV} />
      <Route
        path="/configgroupmembertemp_JV"
        component={configgroupmembertemp_JV}
      />
      <Route
        path="/configmotorauthorityemployeelevel_JV"
        component={configmotorauthorityemployeelevel_JV}
      />
      <Route
        path="/configmotorbrandimage_JV"
        component={configmotorbrandimage_JV}
      />
      <Route
        path="/configmotorguidelinefield_JV"
        component={configmotorguidelinefield_JV}
      />
      <Route
        path="/configmotorguidelinemodel_JV"
        component={configmotorguidelinemodel_JV}
      />
      <Route path="/configownerchannel_JV" component={configownerchannel_JV} />
      <Route
        path="/configownerchannelmember_JV"
        component={configownerchannelmember_JV}
      />
      <Route path="/configprivilege_JV" component={configprivilege_JV} />
      <Route path="/configrefno_JV" component={configrefno_JV} />
      <Route path="/configsetting_JV" component={configsetting_JV} />
      <Route path="/employee_JV" component={employee_JV} />
      <Route path="/extcarsubmodel_JV" component={extcarsubmodel_JV} />
      <Route
        path="/extcontactstaffbydchannel_JV"
        component={extcontactstaffbydchannel_JV}
      />
      <Route path="/extcontracttype_JV" component={extcontracttype_JV} />
      <Route path="/extcountries_JV" component={extcountries_JV} />
      <Route path="/extdchannel_JV" component={extdchannel_JV} />
      <Route path="/extdisaster_JV" component={extdisaster_JV} />
      <Route path="/extemployee_JV" component={extemployee_JV} />
      <Route path="/extmotorcarpackage_JV" component={extmotorcarpackage_JV} />
      <Route path="/extmotorchgclaim_JV" component={extmotorchgclaim_JV} />
      <Route path="/extmotorchgnotice_JV" component={extmotorchgnotice_JV} />
      <Route
        path="/extmotorcontactstaff_JV"
        component={extmotorcontactstaff_JV}
      />
      <Route
        path="/extmotorpackagecontrol_JV"
        component={extmotorpackagecontrol_JV}
      />
      <Route
        path="/extmotorprempackagemaster_JV"
        component={extmotorprempackagemaster_JV}
      />
      <Route
        path="/extmotorrenewnoticecombine_JV"
        component={extmotorrenewnoticecombine_JV}
      />
      <Route
        path="/extmotorrenewnoticedetail_JV"
        component={extmotorrenewnoticedetail_JV}
      />
      <Route path="/extnonmotorrenewal_JV" component={extnonmotorrenewal_JV} />
      <Route path="/extservmonitor_JV" component={extservmonitor_JV} />
      <Route path="/facreinterface_JV" component={facreinterface_JV} />
      <Route path="/importagnt400_JV" component={importagnt400_JV} />
      <Route path="/insureaddress_JV" component={insureaddress_JV} />
      <Route path="/insurepayment_JV" component={insurepayment_JV} />
      <Route path="/insureperson_JV" component={insureperson_JV} />
      <Route path="/insuretransaction_JV" component={insuretransaction_JV} />
      <Route
        path="/masestablishmentriskrate_JV"
        component={masestablishmentriskrate_JV}
      />
      <Route
        path="/masmotorcampaignagent_JV"
        component={masmotorcampaignagent_JV}
      />
      <Route path="/masmotorpolicytype_JV" component={masmotorpolicytype_JV} />
      <Route path="/masreason_JV" component={masreason_JV} />
      <Route path="/masreinsurer_JV" component={masreinsurer_JV} />
      <Route path="/masreinsurerrating_JV" component={masreinsurerrating_JV} />
      <Route path="/mastoollist_JV" component={mastoollist_JV} />
      <Route path="/motor_JV" component={motor_JV} />
      <Route path="/motordetail_JV" component={motordetail_JV} />
      <Route path="/motordetailhistory_JV" component={motordetailhistory_JV} />
      <Route path="/motorfacre_JV" component={motorfacre_JV} />
      <Route path="/motorfleet_JV" component={motorfleet_JV} />
      <Route path="/motorfleetimport_JV" component={motorfleetimport_JV} />
      <Route path="/motorhistory_JV" component={motorhistory_JV} />
      <Route path="/motorpackagedetail_JV" component={motorpackagedetail_JV} />
      <Route
        path="/motorpackagedetailhistory_JV"
        component={motorpackagedetailhistory_JV}
      />
      <Route path="/motorpostdata_JV" component={motorpostdata_JV} />
      <Route path="/motorpostfile_JV" component={motorpostfile_JV} />
      <Route
        path="/motorrevisionhistory_JV"
        component={motorrevisionhistory_JV}
      />
      <Route
        path="/motorrevisionhistorydetail_JV"
        component={motorrevisionhistorydetail_JV}
      />
      <Route
        path="/motorrevisionhistorypackagedetail_JV"
        component={motorrevisionhistorypackagedetail_JV}
      />
      <Route
        path="/motortransactionuser_JV"
        component={motortransactionuser_JV}
      />
      <Route
        path="/motorvalidateguideline_JV"
        component={motorvalidateguideline_JV}
      />
      <Route path="/nonmotor_JV" component={nonmotor_JV} />
      <Route
        path="/nonmotorendrosementlist_JV"
        component={nonmotorendrosementlist_JV}
      />
      <Route path="/nonmotorfacre_JV" component={nonmotorfacre_JV} />
      <Route
        path="/nonmotorfacredetail_JV"
        component={nonmotorfacredetail_JV}
      />
      <Route
        path="/nonmotorproductrevision_JV"
        component={nonmotorproductrevision_JV}
      />
      <Route path="/API_AC0001_odb" component={nonmotorrenewallist_JV} />
      <Route path="/nonmotorrequest_JV" component={nonmotorrequest_JV} />
      <Route path="/nonmotorrevision_JV" component={nonmotorrevision_JV} />
      <Route path="/nonmotorsurvey_JV" component={nonmotorsurvey_JV} />
      <Route path="/temperrorcomemnt_JV" component={temperrorcomemnt_JV} />
      <Route
        path="/tempusergroupsource_JV"
        component={tempusergroupsource_JV}
      />
      <Route path="/tempusernos_JV" component={tempusernos_JV} />
      <Route
        path="/transactionattachment_JV"
        component={transactionattachment_JV}
      />
      <Route path="/user_JV" component={user_JV} />

      {/*End OnlineDB */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster position="top-right" richColors />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
