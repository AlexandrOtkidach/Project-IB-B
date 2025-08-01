<template>
  <div class="price-block">
    <div class="price-title">
      <h2>{{t('title')}}</h2>
      <p>{{t('text')}}</p>
    </div>
    <div class="price-table">
      <div class="price-table-row">
        <h3>{{t('brows')}}</h3>
        <table>
          <tbody>
            <tr>
              <td>{{t('browTreatment')}}</td>
              <td>20 {{t('minutes')}}</td>
              <td>€39,00</td>
            </tr>
            <tr>
              <td>{{t('browLamination')}}</td>
              <td>40 {{t('minutes')}}</td>
              <td>€52,50</td>
            </tr>
            <tr>
              <td>{{t('browTinting')}}</td>
              <td>20 {{t('minutes')}}</td>
              <td>€21,50</td>
            </tr>
            <tr>
              <td>{{t('browTreatmentTinting')}}</td>
              <td>40 {{t('minutes')}}</td>
              <td>€51,00</td>
            </tr>
            <tr>
              <td>{{t('browLaminationTreatmentTinting')}}</td>
              <td>80 {{t('minutes')}}</td>
              <td>€79,50</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="price-table-row">
        <h3>{{t('lash')}}</h3>
        <table>
          <tbody>
            <tr>
              <td>{{t('lashTinting')}}</td>
              <td>20 {{t('minutes')}}</td>
              <td>€21,50</td>
            </tr>
            <tr>
              <td>{{t('lashLift')}}</td>
              <td>40 {{t('minutes')}}</td>
              <td>€52,50</td>
            </tr>
            <tr>
              <td>{{t('lastTintingLift')}}</td>
              <td>20 {{t('minutes')}}</td>
              <td>€21,50</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="price-table-row">
        <h3>{{t('permanent')}} <span class="max-md:hidden">{{t('makeUp')}}</span></h3>
        <table>
          <tbody>
            <tr>
              <td>{{t('toStayFillInEyebrow')}}</td>
              <td>100 {{t('minutes')}}</td>
              <td>€548,50</td>
            </tr>
            <tr>
              <td>{{t('toStayOmbreEyebrow')}}</td>
              <td>160 {{t('minutes')}}</td>
              <td>€589,50</td>
            </tr>
            <tr>
              <td>{{t('toStayTotalReconstructionEyebrow')}}</td>
              <td>160 {{t('minutes')}}</td>
              <td>€642,50</td>
            </tr>
            <tr>
              <td>{{t('toStayEyelinerUpper')}}</td>
              <td>80 {{t('minutes')}}</td>
              <td>€292,50</td>
            </tr>
            <tr>
              <td>{{t('toStayEyelinerUnder')}}</td>
              <td>60 {{t('minutes')}}</td>
              <td>€256,50</td>
            </tr>
             <tr>
              <td>{{t('toStayEyelinerUpperAndUnder')}}</td>
              <td>100 {{t('minutes')}}</td>
              <td>€589,50</td>
            </tr>
            <tr>
              <td>{{t('toStayLips')}}</td>
              <td>160 {{t('minutes')}}</td>
              <td>€654,50</td>
            </tr>
          </tbody>
        </table>
      </div>
      <BtnLinkTransfer :text="t('textBtn')" link="/contactUs"/>
    </div>
  </div>
</template>


<style scoped>
@import '/assets/global/price-block.css';
</style>

<script setup>
const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="yaml">
en:
  title: "PRICES"
  text: "Remember everything you forgot"
  brows: "BROWS"
  browTreatment: "Brow treatment"
  browLamination: "Brow lamination"
  browTinting: "Brow tinting"
  browTreatmentTinting: "Brow treatment + tinting"
  lash: "LASH"
  lashTinting: "Lash tinting"
  lashLift: "Lash lift"
  lastTintingLift: "Last tinting + lift"
  permanent: "PERMANENT"
  makeUp: "MAKE UP"
  toStayFillInEyebrow: "To stay fill in eyebrow"
  toStayOmbreEyebrow: "To stay ombre eyebrow"
  toStayTotalReconstructionEyebrow: "To stay total reconstruction eyebrow"
  toStayEyelinerUpper: "To stay eyeliner upper"
  toStayEyelinerUpperAndUnder : "To stay eyeliner upper and under"
  toStayLips: "To stay lips"
  minutes: "minutes"
  textBtn: "CONTACT US"
nl:
  title: "PRICES"
  text: "Remember everything you forgot"
  brows: "BROWS"
  browTreatment: "Brow treatment"
  browLamination: "Brow lamination"
  browTinting: "Brow tinting"
  browTreatmentTinting: "Brow treatment + tinting"
  lash: "LASH"
  lashTinting: "Lash tinting"
  lashLift: "Lash lift"
  lastTintingLift: "Last tinting + lift"
  permanent: "PERMANENT"
  makeUp: "MAKE UP"
  toStayFillInEyebrow: "To stay fill in eyebrow"
  toStayOmbreEyebrow: "To stay ombre eyebrow"
  toStayTotalReconstructionEyebrow: "To stay total reconstruction eyebrow"
  toStayEyelinerUpper: "To stay eyeliner upper"
  toStayEyelinerUpperAndUnder : "To stay eyeliner upper and under"
  toStayLips: "To stay lips"
  minutes: "minutes"
  textBtn: "CONTACT US"
</i18n>