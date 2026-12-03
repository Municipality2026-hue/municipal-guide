/* base-1 */
function uiIcon(name, cls='ui-icon'){
 const icons={
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5"/><path d="M9 20v-6h6v6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/>',
  building:'<path d="M4 21V8l8-4 8 4v13"/><path d="M8 21v-5h8v5"/><path d="M8 10h2M14 10h2M8 13h2M14 13h2"/>',
  food:'<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10"/><path d="M16 3v18M16 3c3 1 4 4 4 7h-4"/>',
  health:'<path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z"/><path d="M9 12h6M12 9v6"/>',
  mobile:'<rect x="3" y="6" width="18" height="11" rx="2"/><path d="M7 17v2M17 17v2M3 10h18"/><circle cx="8" cy="13.5" r=".8"/><circle cx="16" cy="13.5" r=".8"/>',
  license:'<path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h4M9 11h6M9 15h6"/><path d="m9 19 1.5 1.5L14 17"/>',
  rent:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M9 14h6v6H9z"/>',
  advert:'<path d="M4 13V7h5l7-3v12l-7-3H4Z"/><path d="m9 13 1.5 6H7l-1.5-6M19 8l2-1M19 12l2 1"/>',
  checklist:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 1.5 1.5L12 8M14 9h3M8 15l1.5 1.5L12 14M14 15h3"/>',
  docs:'<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v5h5M10 12h6M10 16h6"/>',
  conditions:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5M12 16h.01"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M7 9H6v1M17 15h1v-1"/>',
  steps:'<path d="M5 5h5v5H5zM14 14h5v5h-5z"/><path d="M10 7.5h4a3 3 0 0 1 3 3V14"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  back:'<path d="M19 12H5M11 18l-6-6 6-6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  form:'<path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h4M9 11h6M9 15h6"/><path d="M9 19h4"/>'
 };
 return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.docs}</svg>`;
}
function activityIcon(kind){ return uiIcon(kind==='food'?'food':'health','card-svg'); }


const MOBILE_FORM_NAME='استمارة_ترخيص_مقهى_متنقل.docx';
function downloadMobileForm(){
  const link=document.createElement("a");
  link.href="assets/forms/mobile-cafe-license.docx";
  link.download=MOBILE_FORM_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

const navigationState={stack:[],restoring:false};
function hideHome(){
 if(!navigationState.restoring&&home.classList.contains('hidden')&&view.classList.contains('active')&&view.innerHTML.trim()){
  navigationState.stack.push({html:view.innerHTML,scrollY:window.scrollY,items:window.__items,url:window.__url,familyItems:window.__familyItems,familyUrl:window.__familyUrl});
  if(navigationState.stack.length>12)navigationState.stack.shift();
 }
 home.classList.add('hidden');view.classList.add('active');
 requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'smooth'}));
}
function goHome(){navigationState.stack.length=0;home.classList.remove('hidden');view.classList.remove('active');view.innerHTML='';window.scrollTo(0,0)}
function smartBack(){
 const previous=navigationState.stack.pop();
 if(!previous){goHome();return}
 navigationState.restoring=true;home.classList.add('hidden');view.classList.add('active');view.innerHTML=previous.html;
 window.__items=previous.items;window.__url=previous.url;window.__familyItems=previous.familyItems;window.__familyUrl=previous.familyUrl;
 navigationState.restoring=false;requestAnimationFrame(()=>window.scrollTo({top:previous.scrollY||0,behavior:'smooth'}));
}
function crumbs(t){return `<div class="crumbs"><button class="back" onclick="smartBack()">${uiIcon('back','button-svg')}<span>رجوع</span></button><button class="back nav-home" onclick="goHome()">${uiIcon('home','button-svg')}<span>الرئيسية</span></button><b class="crumb-current">${t}</b></div>`}
function searchAll(q){q=q.trim();document.querySelectorAll('.journey-card').forEach(x=>x.style.display=!q||x.dataset.search.includes(q)?'block':'none')}
const rentalDocumentation = DATA.rentals.find(item => item.name.includes('توثيق عقود الإيجار'));
if (rentalDocumentation) {
  rentalDocumentation.name = 'توثيق عقود الإيجار (جديد / تجديد)';
  rentalDocumentation.desc = 'هذه الخدمة تختص بتوثيق عقود الإيجار.';
  rentalDocumentation.procedures = rentalDocumentation.procedures.map(step =>
    step.replace('طلب توثيق عقد جديد أو تجديد إلكترونية', 'طلب توثيق عقد جديد أو تجديد')
      .replace('التوقيع الإلكتروني للمؤجر والمستأجر', 'توقيع المؤجر والمستأجر')
  );
  rentalDocumentation.docs = [
    'البطاقات الشخصية للطرفين.',
    'الوكالات الشرعية مع الإعلام الشرعي.',
    'السجل التجاري للشركات.',
    'استمارة عقد الإيجار موقعة من المؤجر والمستأجر.',
    'إثبات التملك (الملكية) والرسم المساحي.',
    'مخالصة عقد إيجار في حال كان العقار مؤجرًا سابقًا.',
    'شهادة إتمام بناء في حال لم يسبق تأجير العقار.',
    'في حالة التجديد: أصل عقد الإيجار للعقار، بالإضافة إلى الترخيص البلدي.'
  ];
}
const rentalCancellation = DATA.rentals.find(item => item.name.includes('إلغاء عقد الإيجار'));
if (rentalCancellation) {
  rentalCancellation.name = 'إلغاء عقد الإيجار';
  rentalCancellation.desc = 'هذه الخدمة تختص بإلغاء عقود الإيجار.';
  rentalCancellation.procedures = rentalCancellation.procedures.map(step =>
    step.replace('تعبئة الاستمارة الإلكترونية والحقول كاملة مع التوقيع الإلكتروني للمؤجر والمستأجر وإرفاق المستندات المطلوبة.', 'تعبئة الاستمارة والحقول كاملة مع توقيع المؤجر والمستأجر وإرفاق المستندات المطلوبة.')
  );
  rentalCancellation.docs = [
    'البطاقات الشخصية للطرفين.',
    'الوكالات الشرعية.',
    'أصل عقد الإيجار المعتمد من دائرة البلدية.',
    'استمارة فسخ عقد الإيجار موقعة من المؤجر والمستأجر.'
  ];
}
DATA.rentals = DATA.rentals.filter(item => !item.name.includes('طلب تسجيل المبنى لعقد الإيجار'));

const vehicleLicense = DATA.municipal.find(item => item.name.includes('إصدار ترخيص بلدي جديد / تجديد للمركبات'));
if (vehicleLicense) {
  vehicleLicense.name = 'إصدار ترخيص بلدي جديد / تجديد للمركبات';
  vehicleLicense.desc = 'إصدار أو تجديد الموافقة البلدية للمركبات بعد التأكد من استيفاء المتطلبات المعتمدة.';
  vehicleLicense.docs = [
    'ورقة تأمين المركبة.',
    'صور لأبواب المركبة وجسمها.',
    'البطاقة الشخصية لصاحب المركبة.',
    'ملكية المركبة.',
    'السجل التجاري.'
  ];
}
DATA.municipal = DATA.municipal.filter(item =>
  item.name !== 'ترخيص البلدية (إلغاء)' &&
  item.name !== 'طلب الخدمات البلدية' &&
  item.name !== 'إلغاء ترخيص الإعلان'
);
const advertisementLicense = DATA.municipal.find(item => item.name.includes('ترخيص الإعلان (جديد / تجديد)'));
if (advertisementLicense) {
  advertisementLicense.procedures = advertisementLicense.procedures.map(item =>
    item.replace('تعبئة الاستمارة الإلكترونية وإرفاق المستندات المطلوبة.', 'تعبئة الاستمارة وإرفاق المستندات المطلوبة.')
  );
  advertisementLicense.docs = advertisementLicense.docs
    .filter(item => !item.includes('عدم ممانعة من الشؤون الفنية'))
    .map(item => item.replace('موافقة وزارة التجارة والصناعة لإعلان التنازلات.', 'موافقة وزارة التجارة والصناعة للإعلان.'));
  if (!advertisementLicense.docs.includes('ترخيص بلدي ساري المفعول.')) {
    advertisementLicense.docs.push('ترخيص بلدي ساري المفعول.');
  }
}

DATA.mobile_docs = DATA.mobile_docs.filter(item =>
  !item.includes('تصميم داخلي للمركبة') &&
  !item.includes('ثلاثية الأبعاد') &&
  !item.includes('عقد إيجار أو عقد استثمار')
);

/* تحديثات البناء والخدمات الفنية */
const CORAB_FIRST_STEP = 'تسجيل الطلب إلكترونيا عن طريق نظام الخدمات الإلكترونية (كوراب).';
const majorBuildingServices = DATA.technical['إباحات البناء الكبرى'];
const minorBuildingServices = DATA.technical['إباحات البناء الصغرى'];

DATA.technical['إباحات البناء الكبرى'] = majorBuildingServices.filter(service =>
  !service.name.includes('الحصول على ترخيص إباحة بناء كبرى (سور / صيانة / ترميم)')
);

Object.values(DATA.technical).flat().forEach(service => {
  if (Array.isArray(service.procedures) && service.procedures.length) {
    service.procedures[0] = CORAB_FIRST_STEP;
  }
});

[...DATA.technical['إباحات البناء الكبرى'], ...minorBuildingServices]
  .filter(service => service.name.includes('إباحة بناء'))
  .forEach(service => {
    if (!service.docs.includes('البطاقة الشخصية للمالك.')) {
      service.docs.unshift('البطاقة الشخصية للمالك.');
    }
  });

const consultantReports = DATA.technical['إباحات البناء الكبرى'].find(service =>
  service.name.includes('تقارير الاستشاري')
);
if (consultantReports?.procedures?.length >= 4) {
  consultantReports.procedures[3] = 'اعتماد الطلب.';
}

const majorCompletion = DATA.technical['إباحات البناء الكبرى'].find(service =>
  service.name.includes('طلب شهادة إكمال الأعمال وتوصيل الخدمات')
);
if (majorCompletion) {
  majorCompletion.docs = majorCompletion.docs.filter(doc =>
    !doc.includes('طلب استرداد مبلغ تأمين إزالة المخلفات') &&
    doc !== 'استمارة نقل المخلفات.'
  );
  const additionalCompletionDocs = [
    'شهادة من المقاول المشرف بإتمام الأعمال حسب الشروط والمواصفات بالخرائط والإباحة المعتمدة.',
    'استمارة نقل المخلفات مع إرفاق أصل الإيصال.',
    'موافقات الجهات الحكومية وفق طبيعة المشروع وأي موافقة أخرى تطلبها البلدية.'
  ];
  additionalCompletionDocs.forEach(doc => {
    if (!majorCompletion.docs.includes(doc)) majorCompletion.docs.push(doc);
  });
}

const majorStartPermit = DATA.technical['إباحات البناء الكبرى'].find(service =>
  service.name.includes('طلب تصريح الشروع في البناء')
);
if (majorStartPermit) {
  majorStartPermit.docs = majorStartPermit.docs.filter(doc =>
    doc !== 'تعهدات المقاول والاستشاري.'
  );
}

const temporaryUtilities = DATA.technical['إباحات البناء الكبرى'].find(service =>
  service.name.includes('طلب توصيل خدمات مؤقتة أثناء فترة التنفيذ')
);
if (temporaryUtilities) {
  temporaryUtilities.docs = [
    'سند التملك.',
    'الرسم المساحي.',
    'نسخة من الترخيص الصادر.',
    'نسخة من ترخيص الشروع في العمل.'
  ];
}

/* تحديثات إباحات البناء الصغرى */
const minorStartPermit = DATA.technical['إباحات البناء الصغرى'].find(service =>
  service.name.includes('طلب تصريح الشروع في البناء')
);
if (minorStartPermit) {
  minorStartPermit.docs = minorStartPermit.docs.filter(doc =>
    doc !== 'تعهدات المقاول والاستشاري.'
  );
}

const minorCompletion = DATA.technical['إباحات البناء الصغرى'].find(service =>
  service.name.includes('شهادة إكمال الأعمال وتوصيل الخدمات')
);
if (minorCompletion) {
  minorCompletion.docs = [
    'شهادة من الاستشاري المشرف بإتمام الأعمال حسب الشروط والمواصفات (إن وجد).',
    'شهادة من المقاول المشرف بإتمام الأعمال.',
    'استمارة نقل المخلفات مع إرفاق أصل الإيصال.'
  ];
}

/* تحديثات تصاريح الحفر */
const excavationTemporaryUtilities = DATA.technical['تصاريح الحفر'].find(service =>
  service.name.includes('طلب توصيل خدمات مؤقتة أثناء فترة التنفيذ')
);
if (excavationTemporaryUtilities) {
  excavationTemporaryUtilities.docs = [
    'نسخة من ترخيص الحفر.',
    'رسالة من الجهة المالكة لطلب الخدمة.'
  ];
}

const excavationCompletion = DATA.technical['تصاريح الحفر'].find(service =>
  service.name.includes('طلب شهادة إكمال الأعمال')
);
if (excavationCompletion) {
  excavationCompletion.docs = [
    'شهادة من الاستشاري المشرف بإتمام الأعمال حسب الشروط والمواصفات.',
    'شهادة من المقاول بإتمام الأعمال.',
    'رسالة من الجهة المالكة بإتمام الأعمال.'
  ];
}

/* الخدمات العامة التابعة للشؤون الفنية حسب تفاصيل النظام الرسمي */
const GENERAL_TECHNICAL_SERVICES = [
  {
    name:'تشجير خارج المنزل',code:'BP-TS-13-13',
    desc:'تصريح يصدر من البلدية لتنفيذ أعمال مدنية خارج حدود قطعة الأرض لغرض التشجير.',
    procedures:['تقديم طلب لتنفيذ أعمال مدنية خارج حدود قطعة الأرض لغرض التشجير وفقًا للمستندات المرفقة.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد في حال تطلب الأمر إجراء معاينة فنية.','إصدار التصريح.'],
    docs:['نسخة من سند الملكية والرسم المساحي.','موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','نسخة إلكترونية بصيغة PDF من خريطة توضيحية لموقع التشجير.','تعهد بإزالة الأعمال وإعادة فتح الموقع متى ما طلبت البلدية ذلك.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'تصريح هدم',code:'BP-TS-13-2',
    desc:'تصريح بالهدم يصدر من البلدية لتنفيذ أعمال الهدم وفقًا للمستندات المعتمدة.',
    procedures:['تعبئة بيانات طلب تصريح الهدم متضمنًا كامل بيانات المالك وقطعة الأرض والمقاول المنفذ.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بتحديد موعد الزيارة للقيام بالمعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير.','تسجيل المقاول تأمينًا للهدم، سواء كان نقدًا أو ضمانًا بنكيًا.','إصدار التصريح ودفع الرسوم.'],
    docs:['نسخة من سند الملكية والرسم المساحي.','نسخة إلكترونية بصيغة PDF من خرائط توضيحية لموقع الهدم.','موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','موافقة هيئة الدفاع المدني والإسعاف على الهدم.','تعهد المقاول بإزالة المخلفات.','نسخة من مستندات الترخيص البلدي وغرفة تجارة وصناعة عُمان والسجل التجاري ساري المفعول للمقاول المنفذ.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'تصريح قطع جبل',code:'BP-TS-13-3',
    desc:'تصريح يصدر من البلدية لتنفيذ أعمال قطع جبل.',
    procedures:['تقديم طلب لتنفيذ أعمال قطع جبل طبقًا للمستندات المرفقة.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بتحديد موعد الزيارة للقيام بالمعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير.','تسجيل المقاول تأمينًا لقطع الجبل، سواء كان نقدًا أو ضمانًا بنكيًا.','إصدار التصريح ودفع الرسوم.'],
    docs:['نسخة من سند الملكية والرسم المساحي.','موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','تعهد المقاول بإزالة المخلفات.','نسخة من مستندات الترخيص البلدي وغرفة تجارة وصناعة عُمان والسجل التجاري ساري المفعول للمقاول المنفذ.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'تركيب لافتة إعلانية على الطريق',code:'BP-TS-13-4',
    desc:'تصريح يصدر من البلدية لتركيب لوحة إعلانية على الطريق.',
    procedures:['تقديم طلب تركيب لوحة إعلانية وفقًا للمستندات المرفقة.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بموعد الزيارة لإجراء المعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير بذلك.','دفع مبلغ تأمين لتسوية تأمين المقاول بالدائرة نقدًا أو بضمان بنكي.','إصدار التصريح ودفع الرسوم.'],
    docs:['موافقة الجهات المعنية، ومنها هيئة الدفاع المدني والإسعاف.','موافقة الرقابة الصحية على إقامة اللوحة الإعلانية.','نسخة إلكترونية بصيغة PDF من خريطة تفصيلية توضح موقع اللوحة وأبعادها.','صورة توضيحية للوحة.','شهادة من الاستشاري بتحمل المبنى للأعمال المطلوبة.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'تركيب بلاط متشابك «إنترلوك»',code:'BP-TS-13-5',
    desc:'تصريح يصدر من البلدية لتنفيذ أعمال تركيب البلاط المتشابك وفقًا للمستندات المعتمدة.',
    procedures:['تقديم طلب لتنفيذ أعمال تركيب البلاط المتشابك.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بتحديد موعد الزيارة للقيام بالمعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير.','تسجيل المقاول تأمينًا لإزالة مخلفات البناء، سواء كان نقدًا أو ضمانًا بنكيًا.','إصدار التصريح.'],
    docs:['نسخة من سند الملكية والرسم المساحي.','نسخة إلكترونية بصيغة PDF من مخطط موقع الرصف.','موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','تعهد المقاول بإزالة المخلفات.','نسخة من مستندات الترخيص البلدي وغرفة تجارة وصناعة عُمان والسجل التجاري ساري المفعول للمقاول المنفذ.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'إقامة سكن عمال مؤقت',code:'BP-TS-13-6',
    desc:'تصريح يصدر من البلدية بإقامة سكن عمال وفقًا للمستندات المعتمدة.',
    procedures:['تقديم طلب للحصول على تصريح سكن العمال وفقًا للمستندات المرفقة.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بموعد الزيارة لإجراء المعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير بذلك.','دفع مبلغ تأمين لإزالة المخلفات، نقدًا أو بضمان بنكي.','إصدار التصريح.'],
    docs:['نسخة من سند الملكية والرسم المساحي.','نسخة إلكترونية بصيغة PDF من خريطة الصرف الصحي.','تعهد المقاول بإزالة المخلفات.','نسخة من رخصة البلدية المقدمة إلى غرفة تجارة وصناعة عُمان والسجل التجاري ساري المفعول للمقاول المنفذ.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'محطات غسيل السيارات خارج المنزل',code:'BP-TS-13-7',
    desc:'تصريح يصدر من البلدية لإقامة محطات غسيل السيارات أمام المنازل خارج حدود قطعة الأرض وفقًا للمستندات والخرائط المعتمدة.',
    procedures:['تقديم طلب إقامة محطات غسيل السيارات خارج حدود قطعة الأرض.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد في حال تطلب الأمر إجراء معاينة فنية.','إصدار التصريح ودفع الرسوم.'],
    docs:['نسخة إلكترونية بصيغة PDF من خريطة الموقع العام.','نسخة إلكترونية بصيغة PDF من الخرائط التفصيلية للمظلة.','موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','تعهد بإزالة المحطة متى ما طلب الأمر.','نسخة من سند الملكية والرسم المساحي.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'تركيب لوحة إعلانات فوق المبنى',code:'BP-TS-13-8',
    desc:'تصريح يصدر من البلدية لتركيب لوحة إعلانية فوق المبنى.',
    procedures:['تقديم طلب تركيب لوحة إعلانية فوق المبنى وفقًا للمستندات المرفقة.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بموعد الزيارة لإجراء المعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير بذلك.','إصدار التصريح ودفع الرسوم.'],
    docs:['موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','موافقة شرطة عُمان السلطانية «المرور».','موافقة الرقابة الصحية على إقامة اللوحة الإعلانية.','موافقة وزارة النقل والاتصالات.','صورة توضيحية للوحة.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  },
  {
    name:'تسوية الأرض',code:'BP-TS-13-9',
    desc:'تصريح يصدر من البلدية لتسوية أرض.',
    procedures:['تقديم طلب لتنفيذ أعمال تسوية أرض طبقًا للمستندات المرفقة.','إشعار المستفيد بقبول الطلب.','إشعار المستفيد بتحديد موعد الزيارة للقيام بالمعاينة الفنية للموقع.','إجراء المعاينة الفنية للموقع وإعداد تقرير.','تسجيل المقاول تأمينًا لتسوية الأرض، سواء كان نقدًا أو ضمانًا بنكيًا.','إصدار التصريح ودفع الرسوم.'],
    docs:['نسخة من سند الملكية والرسم المساحي.','موافقة الجهات المعنية، مثل الشركة العمانية للاتصالات وشركة أوريدو والهيئة العامة للكهرباء والمياه.','نسخة من استمارة تسليم المعالم.','تعهد المقاول بإزالة المخلفات.','نسخة من مستندات الترخيص البلدي وغرفة تجارة وصناعة عُمان والسجل التجاري ساري المفعول للمقاول المنفذ.'],
    duration:'5 أيام عمل رسمي',fees:'وفق الرسوم المقررة.'
  }
];

DATA.technical['الخدمات العامة'] = [
  ...GENERAL_TECHNICAL_SERVICES,
  ...DATA.technical['الخدمات العامة'].filter(service =>
    !service.name.includes('طلب الحصول على الخدمات العامة')
  )
];

/* الأنشطة المهنية والصناعية البسيطة: المواد (157–159) من القرار 29/2016 */
const INDUSTRIAL_LOCATION_REQUIREMENT = 'أن يكون موقع الورشة في المنطقة الصناعية.';
const ENVIRONMENT_REQUIREMENT = 'اتباع القواعد والمعايير البيئية ذات الصلة بالحماية من التلوث والضوضاء الصادرة عن الجهة المختصة.';
const VEHICLE_ENVIRONMENT_REQUIREMENTS = `<strong>استيفاء الاشتراطات البيئية الصادرة عن الجهة المختصة:</strong><ul class="sub-requirements"><li>تغطية أرضيات مواقع الصيانة والغسيل بمواد مناسبة وعازلة لمنع تسرب الملوثات إلى التربة أو المياه الجوفية.</li><li>توفير وحدات لفصل الزيوت عن المياه العادمة في مواقع الغسيل والصيانة التي تستلزم ذلك.</li><li>تجميع الزيوت المستعملة والأحماض والأصباغ وسائر المواد الكيميائية في حاويات مستقلة ومحكمة.</li><li>عدم تصريف الزيوت أو المواد الكيميائية في شبكة الصرف أو على الأرض.</li><li>التخلص من المخلفات والزيوت والمواد الكيميائية في المواقع وبالوسائل التي تحددها البلدية والجهة البيئية المختصة.</li><li>اتباع ضوابط الحد من التلوث والضوضاء والأبخرة والروائح.</li></ul>`;
const SCRAP_ENVIRONMENT_REQUIREMENTS = `<strong>الاشتراطات البيئية:</strong><ul class="sub-requirements"><li>فرز الخردة وتصنيفها حسب نوعها، وتخصيص مواقع واضحة ومنفصلة لتجميع كل نوع.</li><li>تخزين الخردة داخل حدود الموقع المرخص، وعدم تكديسها أو عرضها في الطرق أو الساحات والأراضي المجاورة.</li><li>أن تكون أرضية مناطق التجميع والتخزين صلبة وغير منفذة، بما يمنع تسرب الزيوت أو السوائل الملوثة إلى التربة والمياه الجوفية.</li><li>تجميع الزيوت والوقود والسوائل المتسربة والبطاريات والمواد الخطرة في حاويات مستقلة ومحكمة وموسومة، وتسليمها إلى جهة مرخصة للتعامل معها.</li><li>منع حرق الخردة أو الأسلاك أو الإطارات أو أي مخلفات أخرى داخل الموقع.</li><li>اتخاذ التدابير اللازمة للحد من تطاير الغبار والروائح والضوضاء، وعدم التسبب في أي تلوث أو إزعاج للمناطق المحيطة.</li><li>تغطية الخردة القابلة للتطاير أو التأثر بالعوامل الجوية، وتأمينها أثناء التخزين والنقل لمنع تناثرها أو تساقطها.</li><li>المحافظة على نظافة الموقع بصورة مستمرة، ومنع تراكم المياه والمخلفات غير المرتبطة بالنشاط.</li><li>التخلص من المخلفات غير القابلة للتدوير في المواقع وبالوسائل المعتمدة من البلدية والجهة البيئية المختصة.</li><li>الالتزام بأي اشتراطات أو موافقات بيئية إضافية تصدر عن الجهة المختصة.</li></ul>`;
const WELDING_REQUIREMENTS = [
  'أن تتناسب مساحة المحل أو الورشة مع حجم العمل واحتياجات النشاط.',
  'تجهيز المحل أو الورشة بجميع الأدوات والمعدات اللازمة لممارسة النشاط.',
  'فصل مكان استقبال الزبائن عن مكان العمل بحاجز من مادة غير قابلة للاشتعال وبارتفاع مناسب.',
  ENVIRONMENT_REQUIREMENT,
  'تخصيص مكان جيد التهوية لوضع أجهزة اللحام، على أن يكون بعيدًا عن حركة سير العمال.',
  'عدم ممارسة النشاط بعد غروب الشمس.'
];
const WORKSHOP_REQUIREMENTS = [
  'أن تكون مساحة الورشة مناسبة لحجم العمل واحتياجات النشاط.',
  'تجهيز الورشة بجميع الأدوات والمعدات اللازمة لممارسة النشاط.',
  'عدم استبدال المعدات والأدوات المستخدمة بأخرى أكبر منها أو ذات أصوات أعلى إلا بعد موافقة الجهة المختصة.',
  ENVIRONMENT_REQUIREMENT,
  'عدم ممارسة النشاط بعد غروب الشمس.'
];
const VEHICLE_SERVICE_REQUIREMENTS = [
  'أن يكون موقع الورشة أو المغسلة في المنطقة الصناعية، ويجوز إقامة مغسلة سيارات في محطة تعبئة الوقود بشرط ألا يزيد عدد المغاسل على مغسلتين؛ إحداهما آلية والأخرى يدوية، وألا يزيد عدد الروافع على رافعتين.',
  'أن تتناسب مساحة الورشة أو المغسلة مع حجم العمل واحتياجات النشاط.',
  'تجهيز الورشة أو المغسلة بجميع المعدات والأدوات اللازمة لممارسة النشاط.',
  ENVIRONMENT_REQUIREMENT,
  'تجهيز المغسلة بخزان تحليل لا هوائي يتبعه خزان لاحتجاز المياه العادمة، وخزان آخر مانع لتسرب المياه الناتجة عن الغسيل، على أن يبعد عن أي مصدر للمياه الجوفية مسافة لا تقل عن 100 متر.',
  'تجهيز الورشة أو المغسلة بوحدات لفصل الزيوت عن المياه العادمة، وتجميع الزيوت والمواد الكيميائية في حاويات مستقلة لحين التخلص منها في المواقع وبالوسائل التي تحددها البلدية.',
  'تغطية حوائط وأرضيات الورشة أو المغسلة ببلاط مناسب ومواد عازلة لمنع تسرب الملوثات إلى المياه الجوفية، وتصميم الأرضية بميل مناسب لتسهيل التنظيف.'
];
const ELECTRICAL_REPAIR_REQUIREMENTS = [
  'أن تتناسب مساحة المحل مع حجم العمل واحتياجات النشاط.',
  'تجهيز المحل بجميع الأدوات والمعدات اللازمة لممارسة النشاط.',
  ENVIRONMENT_REQUIREMENT,
  'تجميع المخلفات الكيميائية الخطرة، كالأحماض وغيرها، في حاويات مستقلة لحين التخلص منها في المواقع وبالوسائل التي تحددها البلدية.'
];
const PROFESSIONAL_HEALTH_ACTIVITIES = [
  {name:'بيع وتصليح إطارات المركبات',icon:'🛞',req:['أن يكون موقع المحل في موقع ذي استخدام تجاري على شارع رئيسي، أو في محطة تعبئة وقود، أو في منطقة صناعية.','أن تكون مساحة المحل مناسبة لحجم العمل واحتياجات النشاط.','تجهيز المحل بالأدوات والمعدات اللازمة لممارسة النشاط.']},
  {name:'تغيير زيوت السيارات',icon:'🛢️',req:VEHICLE_SERVICE_REQUIREMENTS},
  {name:'مصانع الفخار التقليدية',icon:'🏺',req:['أن تكون مساحة المصنع مناسبة لحجم العمل واحتياجات النشاط.','تجهيز المصنع بمدخنة ذات كفاءة عالية لسحب الدخان ومطابقة للمواصفات المعتمدة.','أن يكون سقف المصنع مرتفعًا بما يتناسب مع طبيعة النشاط.','ألا تكون غرف المصنع وممراته منخفضة عن سطح الأرض.','توفير نوافذ كافية للتهوية والإضاءة في غرف المصنع.','تجهيز المصنع بمراوح لشفط الغبار المتطاير من ممارسة النشاط.']},
  {name:'محلات لحام المعادن',icon:'⚙️',req:[...WELDING_REQUIREMENTS,INDUSTRIAL_LOCATION_REQUIREMENT]},
  {name:'ورش النجارة',icon:'🪚',req:[...WORKSHOP_REQUIREMENTS,INDUSTRIAL_LOCATION_REQUIREMENT]},
  {name:'ورش الحدادة',icon:'🔨',req:[...WELDING_REQUIREMENTS,INDUSTRIAL_LOCATION_REQUIREMENT]},
  {name:'ورش الخراطة',icon:'⚙️',req:[...WORKSHOP_REQUIREMENTS,INDUSTRIAL_LOCATION_REQUIREMENT]},
  {name:'ورش الألمنيوم',icon:'🏗️',req:[...WORKSHOP_REQUIREMENTS,INDUSTRIAL_LOCATION_REQUIREMENT]},
  {name:'ورش إصلاح المركبات',icon:'🔧',req:[...VEHICLE_SERVICE_REQUIREMENTS]},
  {name:'مغاسل السيارات',icon:'🚿',req:[...VEHICLE_SERVICE_REQUIREMENTS]},
  {name:'كهرباء السيارات',icon:'🔌',req:ELECTRICAL_REPAIR_REQUIREMENTS},
  {name:'مراكز العناية بالسيارات',icon:'🚘',req:['استيفاء الاشتراطات الصحية العامة الخاصة بالمبنى والكهرباء والمياه والصرف الصحي والسلامة العامة.','تحديد الأنشطة التي ستمارس داخل المركز، وتخصيص موقع مستقل ومناسب لكل نشاط بحسب طبيعته.','تطبق الاشتراطات الصحية الخاصة بكل نشاط يمارس داخل المركز، مثل غسيل السيارات أو تنظيفها وتلميعها أو تغيير الزيوت أو إصلاح المركبات أو كهرباء السيارات أو بيع وتصليح الإطارات.','توفير الأدوات والمعدات والتجهيزات اللازمة لكل نشاط، والمحافظة على نظافتها وصيانتها بصورة دورية.',VEHICLE_ENVIRONMENT_REQUIREMENTS,'يحدد موقع المركز وفق الأنشطة المرخصة داخله والاشتراطات المقررة لكل نشاط.']},
  {name:'وكالات السيارات ومراكز الخدمة التابعة لها',icon:'🚗',req:['استيفاء الاشتراطات الصحية العامة الخاصة بالمبنى والكهرباء والمياه والصرف الصحي والسلامة العامة.','تطبق الاشتراطات الصحية الخاصة بكل نشاط يمارس داخل الوكالة أو مركز الخدمة بحسب طبيعته، مثل إصلاح المركبات أو كهرباء السيارات أو تغيير الزيوت أو غسيل السيارات.',VEHICLE_ENVIRONMENT_REQUIREMENTS]},
  {name:'إصلاح الأجهزة الكهربائية والإلكترونية وأجهزة التبريد والتكييف',icon:'🧰',req:ELECTRICAL_REPAIR_REQUIREMENTS},
  {name:'مصانع الطابوق والبلاط',icon:'🧱',req:['أن تتناسب مساحة المصنع مع حجم العمل واحتياجات النشاط.','تجهيز المصنع بجميع الأدوات والمعدات اللازمة لممارسة النشاط.',ENVIRONMENT_REQUIREMENT,'تجميع المخلفات الكيميائية السائلة، كالزيوت والأصباغ وغيرها، في حاويات مستقلة لحين التخلص منها في المواقع وبالوسائل التي تحددها البلدية.','التخلص من المخلفات الصلبة غير الخطرة في الأماكن وبالوسائل التي تحددها البلدية.','أن يكون موقع المصنع في المنطقة الصناعية.']},
  {name:'محلات تنظيف وتلميع السيارات',icon:'✨',req:['أن يكون موقع المحل في موقع ذي استخدام تجاري.','أن تتناسب مساحة المحل مع حجم العمل واحتياجات النشاط.','يمنع غسل السيارات إلا لغرض التلميع.','عند استخدام وسائل رش مائية عالية الضغط بغرض التلميع، يجب تجهيز المحل بمجاري صرف داخلية مكشوفة ومبطنة بالبلاط أو مادة معتمدة، ومغطاة بشبك من مادة غير قابلة للصدأ.','تجهيز المحل بجميع الأدوات والمعدات اللازمة لممارسة النشاط.','تجميع مخلفات المواد المستخدمة في حاويات مستقلة لحين التخلص منها في المواقع وبالوسائل التي تحددها البلدية.']},
  {name:'جمع وتداول الخردة',icon:'♻️',req:['استيفاء الاشتراطات الصحية العامة الخاصة بالمبنى والكهرباء والمياه والصرف الصحي والسلامة العامة.',SCRAP_ENVIRONMENT_REQUIREMENTS,'أن يكون موقع نشاط جمع وتداول الخردة في المنطقة الصناعية.']},
  {name:'بيع أسطوانات غاز الطبخ',icon:'🔥',req:['أن يكون الموقع في المنطقة الصناعية.','أن تتناسب مساحة الموقع مع حجم العمل واحتياجات النشاط.','تجهيز الموقع بجميع الأدوات والمعدات اللازمة لممارسة النشاط.',ENVIRONMENT_REQUIREMENT,'عدم عرض الأسطوانات الفارغة خارج حدود الموقع.']}
].map(activity=>({...activity,source:'المواد (157–159) من لائحة الاشتراطات الصحية الصادرة بالقرار الوزاري رقم 29/2016.'}));

const professionalActivityNames = new Set(PROFESSIONAL_HEALTH_ACTIVITIES.map(activity=>activity.name));
DATA.health = [
  ...DATA.health.filter(activity=>!professionalActivityNames.has(activity.name)),
  ...PROFESSIONAL_HEALTH_ACTIVITIES
];

const preliminaryStudyService = DATA.technical['الخدمات العامة'].find(service =>
  service.name === 'طلب دراسة أولية'
);
if (preliminaryStudyService) {
  preliminaryStudyService.docs = preliminaryStudyService.docs.map(doc => {
    if (doc === 'تقرير فحص التربة.') return 'تقرير فحص التربة إن تطلب الأمر.';
    if (doc === 'موافقات الجهات الحكومية.') return 'موافقات الجهات الحكومية إن تطلب الأمر.';
    return doc;
  });
}

const generalServicesCompletion = DATA.technical['الخدمات العامة'].find(service =>
  service.name === 'شهادة إكمال الأعمال للخدمات العامة'
);
if (generalServicesCompletion) {
  generalServicesCompletion.docs = ['المستندات المطلوبة حسب كل خدمة.'];
}

/* فصل أنواع طلب إباحة البناء الكبرى في قائمة منسدلة مستقلة. */
const majorBuildingPermit = DATA.technical['إباحات البناء الكبرى'].find(service =>
  service.name.includes('طلب إباحة بناء كبرى')
);
if (majorBuildingPermit) {
  const standardMajorPermitProcedures = [
    CORAB_FIRST_STEP,
    'إرفاق المستندات المطلوبة.',
    'دفع رسوم طلب الحصول على الخدمة.',
    'إشعار المستفيد بقبول الطلب أو استيفاء الملاحظات إن وجدت.',
    'إشعار المستفيد بموعد المعاينة الفنية إن تطلب الأمر.',
    'دفع الرسوم.',
    'إصدار الترخيص.'
  ];
  const standardMajorPermitDocs = [
    'البطاقة الشخصية للمالك.',
    'الرسم المساحي.',
    'الخرائط التفصيلية المصدقة للمخططات المعمارية.',
    'الخرائط التفصيلية المصدقة للمخططات الإنشائية.',
    'الحسابات الإنشائية.',
    'سند الملكية.',
    'موافقة الجهات المعنية، ومنها شركات الاتصالات والجهة المختصة بالكهرباء والمياه، وفق الآلية المتبعة للمناطق غير المخططة، وأي موافقة أخرى تطلبها البلدية.',
    'الخرائط المعتمدة من هيئة الدفاع المدني والإسعاف للمباني التي تنطبق عليها المتطلبات المعتمدة.',
    'تقرير فحص التربة من أحد المعامل المتخصصة داخل السلطنة للمباني التي يزيد ارتفاعها على ثلاثة طوابق، ويجوز الاكتفاء بتقرير الاستشاري المصمم إذا كان عدد الطوابق ثلاثة فأقل.',
    'موافقات الجهات الحكومية وفق طبيعة المشروع، وأي موافقة أخرى تطلبها البلدية.'
  ];
  const standardMajorPermitFee = '5 ريالات عمانية، وفي حالة الزيادة عن 400 م² تُحسب الزيادة بـ 0.020 ريال للمتر الواحد.';
  majorBuildingPermit.name = 'طلب إباحة بناء كبرى';
  majorBuildingPermit.variants = [
    {
      label:'جديد',
      name:'طلب إباحة بناء كبرى — جديد',code:'BP-TS-01-N',
      desc:'ترخيص بالبناء يصدر من البلدية طبقًا للمستندات والخرائط المعتمدة من قبلها.',
      procedures:[...standardMajorPermitProcedures],docs:[...standardMajorPermitDocs],
      duration:'من 3 إلى 10 أيام عمل رسمي',fees:standardMajorPermitFee
    },
    {
      label:'تجديد',
      name:'طلب إباحة بناء كبرى — تجديد',code:'BP-TS-01-R',
      desc:'تجديد ترخيص البناء لمواصلة الأعمال.',
      procedures:[CORAB_FIRST_STEP,'إرفاق المستندات المطلوبة.','دفع رسوم طلب الحصول على الخدمة.','إشعار المستفيد بقبول الطلب أو استيفاء الملاحظات إن وجدت.','إشعار المستفيد بموعد المعاينة الفنية.','إجراء المعاينة الفنية للمبنى وإعداد التقرير الفني.','دفع الرسوم.','إصدار الترخيص.'],
      docs:['البطاقة الشخصية للمالك.','سند الملكية والرسم المساحي.','نسخة إلكترونية بصيغة PDF شاملة المخططات المعمارية والإنشائية «الخرائط التفصيلية للبناء المصدق عليها»، بالإضافة إلى كتيب الحسابات الإنشائية.','الخرائط المعتمدة من الجهات المعنية إن وجدت.','تقرير فحص التربة إن وجد للإباحة السابقة.','موافقات الجهات الحكومية.'],
      duration:'من يوم إلى 5 أيام عمل رسمي',fees:standardMajorPermitFee
    },
    {
      label:'إضافة',
      name:'طلب إباحة بناء كبرى — إضافة',code:'BP-TS-01-A',
      desc:'إضافة على إباحة بناء كبرى سابقة.',
      procedures:[...standardMajorPermitProcedures],
      docs:['البطاقة الشخصية للمالك.','نسخة إلكترونية بصيغة PDF شاملة المخططات المعمارية والإنشائية «الخرائط التفصيلية للبناء المراد إضافته» مصدقة من المكتب الاستشاري المصمم، بالإضافة إلى كتيب الحسابات الإنشائية.','موافقة الجهات المعنية، ومنها شركات الاتصالات والجهة المختصة بالكهرباء والمياه، وفق الآلية المتبعة للمناطق غير المخططة، وأي موافقة أخرى تطلبها البلدية.','الخرائط المعتمدة من هيئة الدفاع المدني والإسعاف للمباني التي تنطبق عليها المتطلبات المعتمدة.','تقرير فحص التربة من أحد المعامل المتخصصة داخل السلطنة للمباني التي يزيد ارتفاعها على ثلاثة طوابق، ويجوز الاكتفاء بتقرير الاستشاري المصمم إذا كان عدد الطوابق ثلاثة فأقل.','موافقات الجهات الحكومية وفق طبيعة المشروع، وأي موافقة أخرى تطلبها البلدية.','نسخة من سند الملكية والرسم المساحي.'],
      duration:'من 3 إلى 10 أيام عمل رسمي',fees:standardMajorPermitFee
    },
    {
      label:'تعلية',
      name:'طلب إباحة بناء كبرى — تعلية',code:'BP-TS-01-H',
      desc:'ترخيص بالبناء يصدر من البلدية طبقًا للمستندات والخرائط المعتمدة من قبلها للتعلية على مبنى قائم صادرة له إباحة بناء.',
      procedures:[CORAB_FIRST_STEP,'إرفاق المستندات المطلوبة.','دفع رسوم طلب الحصول على الخدمة.','إشعار المستفيد بقبول الطلب أو استيفاء الملاحظات إن وجدت.','إشعار المستفيد بموعد المعاينة الفنية للموقع.','إجراء المعاينة الفنية للمبنى المطلوب تعليته من قبل فني المباني وإعداد التقرير الفني، مع إرفاق صور فوتوغرافية للموقع توضح معالمه.','دفع الرسوم.','إصدار الترخيص.'],
      docs:['البطاقة الشخصية للمالك.','الإباحة والخرائط المعتمدة سابقًا.','نسخة من سند الملكية والرسم المساحي.','نسخة إلكترونية بصيغة PDF شاملة المخططات المعمارية والإنشائية «الخرائط التفصيلية للبناء مصدق عليها من المكتب الاستشاري المصمم»، بالإضافة إلى كتيب الحسابات الإنشائية.','الخرائط المعتمدة من هيئة الدفاع المدني والإسعاف للمباني التي تنطبق عليها المتطلبات المعتمدة.','تقرير من الاستشاري المصمم بتحمل المبنى للتعلية المطلوبة.','موافقات الجهات الحكومية وفق طبيعة المشروع، وأي موافقة أخرى تطلبها البلدية.'],
      duration:'من 3 إلى 10 أيام عمل رسمي',fees:standardMajorPermitFee
    },
    {
      label:'تعديل المستفيد',
      name:'طلب إباحة بناء كبرى — تعديل المستفيد',code:'BP-TS-01-M',
      desc:'تعديل في بيانات طلب الترخيص السابق، ويشمل تعديل الخرائط أو بيانات المالك أو بيانات الاستشاري المصمم والمشرف أو بيانات المقاول.',
      procedures:[CORAB_FIRST_STEP,'إرفاق المستندات المطلوبة.','دفع رسوم طلب الحصول على الخدمة.','إشعار المستفيد بقبول الطلب أو استيفاء الملاحظات إن وجدت.','دفع الرسوم بعد الموافقة.','إصدار الترخيص.'],
      docs:['البطاقة الشخصية للمالك.','إرفاق المستندات التي تم تعديل بياناتها في طلب الإباحة السابق.','نسخة من سند الملكية والرسم المساحي.'],
      duration:'من يوم إلى 3 أيام عمل رسمي',fees:standardMajorPermitFee
    },
    {
      label:'تعديل بيانات المبنى أو قطعة الأرض',
      name:'طلب إباحة بناء كبرى — تعديل بيانات المبنى أو قطعة الأرض',code:'BP-TS-01-E',
      desc:'ترخيص بالبناء يصدر من البلدية طبقًا للمستندات والخرائط المعتمدة من قبلها.',
      procedures:[...standardMajorPermitProcedures],docs:[...standardMajorPermitDocs],
      duration:'من 3 إلى 10 أيام عمل رسمي',fees:standardMajorPermitFee
    },
    {
      label:'فصل / دمج وحدات بعد إصدار شهادة إكمال الأعمال',
      name:'طلب إباحة بناء كبرى — فصل / دمج وحدات بعد إصدار شهادة إكمال الأعمال',code:'BP-TS-01-R',
      desc:'فصل أو دمج وحدات بعد إصدار شهادة إكمال الأعمال.',
      procedures:[],docs:[],duration:'من يوم إلى 5 أيام عمل رسمي',fees:'غير محددة في المصدر المرفق.'
    }
  ];
}
function serviceCard(d,url){let pr=(d.procedures||[]).length?`<ol>${d.procedures.map(x=>`<li>${x}</li>`).join('')}</ol>`:'—';let dc=(d.docs||[]).length?`<ul>${d.docs.map(x=>`<li>${x}</li>`).join('')}</ul>`:'لا توجد مستندات ظاهرة في المصدر المرسل.';return `<div class="detail"><div class="detail-top"><h3>${d.name}</h3>${d.code?`<span class="code">${d.code}</span>`:''}</div><div class="rows"><div class="row"><div class="label">${uiIcon('docs','label-svg')}<span>وصف الخدمة</span></div><div class="value">${d.desc||'—'}</div></div><div class="row"><div class="label">${uiIcon('steps','label-svg')}<span>الإجراءات</span></div><div class="value">${pr}</div></div><div class="row"><div class="label">${uiIcon('docs','label-svg')}<span>المستندات المطلوبة</span></div><div class="value">${dc}</div></div><div class="row"><div class="label">${uiIcon('clock','label-svg')}<span>مدة الإنجاز</span></div><div class="value">${d.duration||'—'}</div></div><div class="row"><div class="label">${uiIcon('money','label-svg')}<span>الرسوم</span></div><div class="value">${d.fees||'—'}</div></div></div><div class="actions"><a class="primary" href="${url}" target="_blank">تقديم الطلب عبر إنجاز ↗</a><button class="impact-btn" onclick='openImpactSurvey(${JSON.stringify(d.name)})'>قيّم تجربتك</button></div></div>`}
const serviceCardOriginalOrder = serviceCard;
function orderedServiceCard(d, url) {
  const template = document.createElement('template');
  template.innerHTML = serviceCardOriginalOrder(d, url).trim();
  const rows = template.content.querySelector('.rows');
  if (rows) {
    const entries = [...rows.querySelectorAll(':scope > .row')];
    const procedures = entries.find(row => row.querySelector('.label span')?.textContent.trim() === 'الإجراءات');
    const documents = entries.find(row => row.querySelector('.label span')?.textContent.trim() === 'المستندات المطلوبة');
    if (procedures && documents) rows.insertBefore(documents, procedures);
  }
  return template.innerHTML;
}
function majorPermitPickerCard(d,url){
  window.__majorPermitVariants=d.variants;
  window.__majorPermitUrl=url;
  return `<section class="general-service-picker major-permit-picker"><div class="general-picker-heading"><span class="general-picker-icon">${uiIcon('docs','label-svg')}</span><div><label for="majorPermitSelect">حدّد نوع طلب إباحة البناء الكبرى</label><p>اختر النوع لعرض إجراءاته ومستنداته ومدته ورسومه</p></div><span class="general-service-count" id="majorPermitCount">1 من ${d.variants.length}</span></div><div class="general-select-shell"><select id="majorPermitSelect" onchange="pickMajorPermitVariant(this.value)">${d.variants.map((variant,index)=>`<option value="${index}">${variant.label}</option>`).join('')}</select><span class="general-select-arrow" aria-hidden="true">⌄</span></div></section><div id="majorPermitDetail">${orderedServiceCard(d.variants[0],url)}</div>`;
}
function pickMajorPermitVariant(index){
  const selected=window.__majorPermitVariants?.[Number(index)];
  const slot=document.getElementById('majorPermitDetail');
  if(!selected||!slot)return;
  slot.innerHTML=orderedServiceCard(selected,window.__majorPermitUrl);
  const counter=document.getElementById('majorPermitCount');
  if(counter)counter.textContent=`${Number(index)+1} من ${window.__majorPermitVariants.length}`;
}
serviceCard = function(d, url) {
  return Array.isArray(d.variants)&&d.variants.length?majorPermitPickerCard(d,url):orderedServiceCard(d,url);
};
function renderList(title,items,url){hideHome();view.innerHTML=crumbs(title)+`<div class="page-head"><h2>${title}</h2><p>اختر الخدمة من القائمة لعرض جميع تفاصيلها في نفس الشاشة.</p></div><div class="master"><div class="list">${items.map((x,i)=>`<button class="${i===0?'active':''}" onclick="pick(this,${i})"><span>${x.name}</span><span class="mini-arrow">${uiIcon('back','mini-svg')}</span></button>`).join('')}</div><div id="detailSlot"></div></div>`;window.__items=items;window.__url=url;pick(document.querySelector('.list button'),0)}
function pick(btn,i){
 document.querySelectorAll('.list button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');detailSlot.innerHTML=serviceCard(window.__items[i],window.__url);
 if(window.innerWidth<=1180)requestAnimationFrame(()=>detailSlot.scrollIntoView({behavior:'smooth',block:'start'}));
}
function renderGeneralServicesDropdown(title,items,url){
  hideHome();
  view.innerHTML=crumbs(title)+`<div class="general-services-page"><section class="general-services-hero"><span class="general-services-kicker">البناء والخدمات الفنية</span><h2>${title}</h2><p>حدّد نوع الخدمة، وستظهر لك المستندات والإجراءات والمدة والرسوم مباشرة.</p></section><section class="general-service-picker"><div class="general-picker-heading"><span class="general-picker-icon">${uiIcon('docs','label-svg')}</span><div><label for="generalServiceSelect">ما الخدمة التي تريد الاطلاع عليها؟</label><p>اضغط على القائمة واختر الخدمة المطلوبة</p></div><span class="general-service-count" id="generalServiceCount">1 من ${items.length}</span></div><div class="general-select-shell"><select id="generalServiceSelect" onchange="pickGeneralService(this.value)">${items.map((x,i)=>`<option value="${i}">${x.name}</option>`).join('')}</select><span class="general-select-arrow" aria-hidden="true">⌄</span></div></section><div class="general-detail-label"><span></span>تفاصيل الخدمة<span></span></div><div id="detailSlot" class="general-detail-slot"></div></div>`;
  window.__items=items;
  window.__url=url;
  pickGeneralService(0);
}
function pickGeneralService(i){
  const selected=window.__items[Number(i)];
  if(selected){
    detailSlot.innerHTML=serviceCard(selected,window.__url);
    const counter=document.getElementById('generalServiceCount');
    if(counter) counter.textContent=`${Number(i)+1} من ${window.__items.length}`;
  }
}
function openFeedback(){
 hideHome();
 const d={name:'تقديم مقترح أو شكوى أو بلاغ',code:'FB-01',desc:'خدمة تتيح للمستفيد تقديم مقترح أو شكوى أو بلاغ أو ملاحظة تتعلق بالخدمات البلدية.',procedures:['اختيار نوع الطلب: مقترح أو شكوى أو بلاغ.','توضيح موضوع الطلب وإدخال التفاصيل اللازمة.','إرفاق ما يدعم الطلب عند الحاجة.','إرسال الطلب للجهة المختصة للمتابعة.'],docs:[],duration:'بحسب نوع الطلب والجهة المختصة',fees:'لا توجد رسوم مذكورة في الدليل الحالي.'};
 view.innerHTML=crumbs(d.name)+`<div class="page-head"><h2>${d.name}</h2><p>${d.desc}</p></div><div class="detail" style="margin-top:22px"><div class="detail-top"><h3>منصة تجاوب</h3><span class="code">TAJAWOB</span></div><div class="rows"><div class="row"><div class="label">${uiIcon('docs','label-svg')}<span>الوصول للخدمة</span></div><div class="value"><div style="display:flex;align-items:center;justify-content:center;gap:34px;flex-wrap:wrap;padding:22px"><a href="https://tajawob.om/p/home" target="_blank" style="display:block"><img src="assets/images/tajawob-logo.webp" alt="شعار منصة تجاوب" style="width:240px;max-width:46vw;height:auto;object-fit:contain;border-radius:18px"></a><div class="qr" style="flex-direction:column;text-align:center;background:#fff"><img src="assets/qr/tajawob-qr.png" alt="رمز QR لمنصة تجاوب" style="width:150px;height:150px"><b>امسح الرمز للدخول إلى منصة تجاوب من هاتفك</b></div></div></div></div></div><div class="actions"><a class="primary" href="https://tajawob.om/p/home" target="_blank">الدخول إلى منصة تجاوب ↗</a><button class="impact-btn" onclick='openImpactSurvey("تقديم مقترح أو شكوى أو بلاغ")'>قيّم تجربتك</button></div></div>`;
}
function openTechnical(){hideHome();let groups=Object.keys(DATA.technical);view.innerHTML=crumbs('البناء والخدمات الفنية')+`<div class="page-head"><h2>البناء والخدمات الفنية</h2><p>اختر نوع الخدمة ثم استعرض التفاصيل الرسمية.</p></div><div class="category-grid">${groups.map(g=>`<button class="cat" onclick='openTechGroup(${JSON.stringify(g)})'><h3>${g}</h3><p>${DATA.technical[g].length} خدمة</p><span class="pill">عرض التفاصيل</span></button>`).join('')}</div>`}
function openTechGroup(g){g==='الخدمات العامة'?renderGeneralServicesDropdown(g,DATA.technical[g],TECH):renderList(g,DATA.technical[g],TECH)} function openRentals(){renderList('عقود الإيجار',DATA.rentals,APPLY)} function openMunicipal(){
 hideHome();
 view.innerHTML=crumbs('التراخيص البلدية وعقود الإيجار')+`
 <div class="page-head"><h2>التراخيص البلدية وعقود الإيجار</h2><p>اختر نوع الخدمة من البطاقات الرئيسية، ثم تظهر الخدمات التابعة لها بالترتيب نفسه المستخدم في منصة إنجاز.</p></div>
 <div class="license-families">
   <button class="license-family" onclick="openLicenseFamily('rentals',this)">
     <div class="family-ico">${uiIcon('rent','family-svg')}</div><h3>عقد الإيجار (جديد / تجديد / إلغاء)</h3><p>توثيق عقود الإيجار أو إلغاؤها.</p><span class="pill">عرض الخدمات</span>
   </button>
   <button class="license-family" onclick="openLicenseFamily('municipal',this)">
     <div class="family-ico">${uiIcon('checklist','family-svg')}</div><h3>تراخيص البلدية</h3><p>إصدار أو تجديد الترخيص البلدي، إلغاء الترخيص، وطلب الخدمات البلدية.</p><span class="pill">عرض الخدمات</span>
   </button>
   <button class="license-family" onclick="openLicenseFamily('ads',this)">
     <div class="family-ico">${uiIcon('advert','family-svg')}</div><h3>تراخيص الإعلانات</h3><p>ترخيص الإعلان (جديد / تجديد) وإلغاء ترخيص الإعلان.</p><span class="pill">عرض الخدمات</span>
   </button>
 </div>
 <div id="familyServices" class="family-services"></div>`;
}
function openLicenseFamily(type,btn){
 document.querySelectorAll('.license-family').forEach(x=>x.classList.remove('active'));
 if(btn)btn.classList.add('active');
 let title='',items=[],url=HEALTH;
 if(type==='rentals'){title='عقد الإيجار';items=DATA.rentals;url=APPLY;}
 if(type==='municipal'){title='تراخيص البلدية';items=DATA.municipal.filter(x=>!x.name.includes('الإعلان'));}
 if(type==='ads'){title='تراخيص الإعلانات';items=DATA.municipal.filter(x=>x.name.includes('الإعلان'));}
 familyServices.innerHTML=`<div class="master"><div class="list">${items.map((x,i)=>`<button class="${i===0?'active':''}" onclick="pickFamily(this,'${type}',${i})"><span>${x.name}</span><span class="mini-arrow">${uiIcon('back','mini-svg')}</span></button>`).join('')}</div><div id="familyDetail"></div></div>`;
 window.__familyItems=items;window.__familyUrl=url;
 pickFamily(familyServices.querySelector('.list button'),type,0);
}
function pickFamily(btn,type,i){
 familyServices.querySelectorAll('.list button').forEach(b=>b.classList.remove('active'));
 btn.classList.add('active');
 familyDetail.innerHTML=serviceCard(window.__familyItems[i],window.__familyUrl);
 if(window.innerWidth<=1180)requestAnimationFrame(()=>familyDetail.scrollIntoView({behavior:'smooth',block:'start'}));
}
const HEALTH_CONTROL_SERVICE_GROUPS = [
  {title:'النظافة والمياه والمرافق',icon:'💧',items:['تنظيف المنطقة من مخلفات الأشجار ومخلفات البناء مجهولة المصدر','تجمعات مياه الأمطار','تسربات مياه المجاري أو الغسيل من المباني','تنظيف المرافق العامة','تنظيف مجاري الأودية من الأشجار','عمل حواجز لجوانب الأودية','مياه راكدة','نظافة المقابر']},
  {title:'المخلفات والمشوهات',icon:'♻️',items:['مخلفات استهلاكية أمام المنازل','مخلفات استهلاكية صادرة من مبنى تجاري','مخلفات استهلاكية صادرة من مبنى سكني','مخلفات حوادث المركبات أو المخلفات في الشارع','نظافة الشواطئ','مركبات مهملة','مشوهات في المنطقة']},
  {title:'الصحة العامة والحيوانات',icon:'🌿',items:['حشائش ضارة','نقل الحيوانات السائبة','مكافحة القوارض','طلب رش مبيد حشري']}
];
function openHealthControl(){
  hideHome();
  view.innerHTML=crumbs('الرقابة الصحية')+`<div class="health-control-shell health-cards-version"><div class="health-control-hero"><span>قسم الرقابة الصحية</span><h2>اختر المسار المناسب</h2><p>وصول سريع وواضح إلى اشتراطات الأنشطة أو خدمات الرقابة الصحية والبلاغات.</p></div><div class="health-control-options"><button class="health-control-option activities" onclick="openActivities('health')"><span class="health-card-top"><span class="health-card-number">01</span><span class="health-option-icon">${uiIcon('conditions','heading-svg')}</span></span><small>اشتراطات وترخيص</small><h3>الأنشطة الصحية</h3><p>الاشتراطات العامة والخاصة للأنشطة الصحية والمهنية والصناعية البسيطة.</p><span class="health-card-footer"><b>${DATA.health.length} نشاطًا</b><span class="health-card-action"><em>عرض المسار</em><span class="health-card-arrow">${uiIcon('back','mini-svg')}</span></span></span></button><button class="health-control-option services" onclick="openHealthServices()"><span class="health-card-top"><span class="health-card-number">02</span><span class="health-option-icon">${uiIcon('docs','heading-svg')}</span></span><small>خدمات وبلاغات</small><h3>خدمات الرقابة الصحية</h3><p>خدمات النظافة والمياه والمخلفات والصحة العامة عبر منصة تجاوب.</p><span class="health-card-footer"><b>${HEALTH_CONTROL_SERVICE_GROUPS.flatMap(group=>group.items).length} خدمة</b><span class="health-card-action"><em>عرض المسار</em><span class="health-card-arrow">${uiIcon('back','mini-svg')}</span></span></span></button></div></div>`;
}
function openHealthServices(){
  hideHome();
  const services=HEALTH_CONTROL_SERVICE_GROUPS.flatMap(group=>group.items);
  view.innerHTML=crumbs('خدمات الرقابة الصحية')+`<div class="health-flat-services-page"><div class="health-services-head"><div><span class="health-services-kicker">الرقابة الصحية</span><h2>خدمات الرقابة الصحية</h2><p>اضغط على الخدمة المطلوبة للانتقال إلى مسار التقديم المناسب.</p></div></div><div class="health-flat-toolbar"><span>${services.length} خدمة متاحة</span><button onclick="openActivities('health')">عرض الأنشطة الصحية</button></div><div class="health-flat-services-grid">${services.map((item,index)=>{const isPesticide=item==='طلب رش مبيد حشري';const isRodent=item==='مكافحة القوارض';const isFormService=isPesticide||isRodent;const specialClass=isRodent?'featured-health-service':isPesticide?'featured-pesticide-service':'';return `<a class="health-flat-service-card ${specialClass}" href="${isFormService?'#':'https://tajawob.om/#/home'}" ${isFormService?'':`target="_blank" rel="noopener"`} onclick="${isPesticide?'openPesticideService(event)':isRodent?'openRodentForm(event)':'openTajawobService(event)'}" aria-label="${isFormService?'عرض الاستمارة':'تقديم بلاغ:'} ${item}"><span class="health-flat-service-number">${String(index+1).padStart(2,'0')}</span><strong>${item}</strong><span class="health-flat-service-arrow">${isFormService?'←':'↗'}</span></a>`}).join('')}</div><div class="health-services-note">تنتقل خدمات البلاغات إلى منصة تجاوب، أما مكافحة القوارض ورش المبيد الحشري للمنازل فتُقدَّمان من خلال النماذج المعتمدة المعروضة داخل الدليل.</div></div>`;
}
function openRodentForm(event){
  if(event) event.preventDefault();
  hideHome();
  view.innerHTML=crumbs('طلب مكافحة القوارض')+`<div class="pesticide-form-page"><div class="pesticide-form-head"><div><span>رسالة رسمية</span><h2>طلب مكافحة القوارض</h2><p>تُعبّأ الرسالة المعتمدة وتُقدَّم إلى قسم الرقابة والتراخيص الصحية.</p></div><button onclick="openHealthServices()">العودة إلى الخدمات</button></div><div class="pesticide-form-layout has-permanent-qr"><div><div class="pesticide-form-frame"><img src="assets/forms/rodent-control-request.webp" alt="رسالة طلب مكافحة القوارض"></div><p class="pesticide-submit-note">تُقدَّم لقسم الرقابة والتراخيص الصحية — ولا ترتبط هذه الخدمة بمنصة تجاوب.</p></div>${formShareCard('rodent')}</div></div>`;
}
function openPesticideService(event){
  if(event) event.preventDefault();
  hideHome();
  view.innerHTML=crumbs('طلب رش مبيد حشري')+`<div class="pesticide-service-page"><div class="pesticide-service-head"><span>خدمة الرقابة الصحية</span><h2>طلب رش مبيد حشري</h2><p>اختر نوع الخدمة المطلوبة للانتقال إلى مسار التقديم الصحيح.</p></div><div class="pesticide-paths"><a href="https://tajawob.om/#/home" target="_blank" rel="noopener" onclick="openTajawobService(event)" class="pesticide-path neighborhood"><span class="pesticide-path-icon">${uiIcon('conditions','heading-svg')}</span><small>المسار الأول</small><h3>رش الحي</h3><p>تقديم البلاغ إلكترونيًا عبر منصة تجاوب.</p><b>الانتقال إلى تجاوب ↗</b></a><button class="pesticide-path home" onclick="openPesticideForm()"><span class="pesticide-path-icon">${uiIcon('docs','heading-svg')}</span><small>المسار الثاني</small><h3>رش مبيد حشري للمنازل فقط</h3><p>يتطلب تعبئة الاستمارة الرسمية الخاصة بالخدمة.</p><b>عرض الاستمارة ←</b></button></div></div>`;
}
function openPesticideForm(){
  hideHome();
  view.innerHTML=crumbs('استمارة رش مبيد حشري للمنازل')+`<div class="pesticide-form-page"><div class="pesticide-form-head"><div><span>استمارة رسمية</span><h2>طلب رش مبيد حشري للمنازل فقط</h2><p>يمكن معاينة الاستمارة كاملة بوضوح داخل الدليل.</p></div><button onclick="openPesticideService()">العودة إلى المسارات</button></div><div class="pesticide-form-layout has-permanent-qr"><div><div class="pesticide-form-frame"><img src="assets/forms/home-pesticide-request.webp" alt="استمارة طلب رش مبيد حشري للمنازل فقط"></div><p class="pesticide-submit-note">تُقدَّم لقسم الرقابة والتراخيص الصحية</p></div>${formShareCard('pesticide')}</div></div>`;
}
function openTajawobService(event){
  if(event) event.preventDefault();
  const link=document.createElement('a');
  link.href='https://tajawob.om/#/home';
  link.target='_blank';
  link.rel='noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
function openHealthServiceInTajawob(select){
  if(!select.value) return;
  openTajawobService();
  select.value='';
}
function openActivities(kind){let arr=kind==='food'?DATA.food:DATA.health,title=kind==='food'?'الأنشطة الغذائية':'الأنشطة الصحية وذات الصلة بالصحة العامة';hideHome();view.innerHTML=crumbs(title)+`<div class="page-head"><h2>${title}</h2>${kind==='food'?'<p style="color:#7a858d">تم التركيز على الأنشطة الأكثر شيوعًا وطلبًا. وللاستفسار عن الأنشطة غير المذكورة، يرجى مراجعة قسم الرقابة والتراخيص الغذائية.</p>':'<p>اختر النشاط لعرض الاشتراطات الصحية. المستند المطلوب لهذه الأنشطة هو عقد الإيجار.</p>'}</div>${kind==='health'?`<div class="health-path-switch"><button class="active">الأنشطة الصحية</button><button onclick="openHealthServices()">خدمات الرقابة الصحية</button></div>`:''}<div class="category-grid">${arr.map((a,i)=>`<button class="cat" onclick="openActivity('${kind}',${i})"><div class="cat-head">${activityIcon(kind)}<h3>${a.name}</h3></div><p>اشتراطات صحية خاصة بالنشاط</p><span class="pill">عرض الاشتراطات</span></button>`).join('')}${kind==='food'?`<button class="cat" onclick="openMobile()"><div class="cat-head">${uiIcon('mobile','heading-svg')}<h3>مقهى متنقل</h3></div><p>المستندات والاستمارة والاشتراطات الخاصة بالنشاط</p><span class="pill">عرض التفاصيل</span></button>`:''}</div>`}
function renderActivityRequirement(item,kind){
 const isGeneralRequirement=item.includes('استيفاء الاشتراطات الصحية العامة');
 if(!isGeneralRequirement) return `<div class="req">${item}</div>`;
 return `<button type="button" class="req general-requirement-link" onclick="openGeneralRequirements('${kind}')"><span>${item}</span><b>عرض الاشتراطات العامة ←</b></button>`;
}
function openActivity(kind,i){
 let a=(kind==='food'?DATA.food:DATA.health)[i];
 let specificRequirements=(typeof REVIEWED_REQUIREMENTS!=='undefined'&&REVIEWED_REQUIREMENTS[kind]&&REVIEWED_REQUIREMENTS[kind][a.name])?REVIEWED_REQUIREMENTS[kind][a.name]:a.req;
 if(kind==='food'&&!specificRequirements.some(item=>item.includes('كاميرات مراقبة'))){specificRequirements=[...specificRequirements,FOOD_SURVEILLANCE_REQUIREMENT]}
 if(kind==='food'&&a.name==='بيع وشواء الأسماك'&&!specificRequirements.some(item=>item.includes('وزارة الثروة الزراعية والسمكية وموارد المياه'))){specificRequirements=['موافقة وزارة الثروة الزراعية والسمكية وموارد المياه على النشاط.',...specificRequirements]}
 const SKETCH_REQUIREMENT='ضرورة إرفاق سكتش (مخطط) للمنشأة موضحًا به المساحات والتقسيمات الداخلية للمنشأة.';
 if(kind==='food'&&a.name!=='محل بيع مواد غذائية'&&!specificRequirements.some(item=>item.includes('إرفاق سكتش (مخطط)'))){specificRequirements=[...specificRequirements,SKETCH_REQUIREMENT]}
 if(kind==='health'&&['تصفيف الشعر والتجميل للنساء','حلاقة الرجال'].includes(a.name)&&!specificRequirements.some(item=>item.includes('إرفاق سكتش (مخطط)'))){specificRequirements=[...specificRequirements,SKETCH_REQUIREMENT]}
 let legalUpdate=(a.name==='إعداد وبيع المشاوي'||a.name==='بيع وشواء الأسماك')?`<div class="alert" style="margin-bottom:14px"><b>اشتراطات محدثة من القرار الوزاري رقم ٢٩/٢٠١٦</b><br>تمت مراجعة هذا النشاط وفق مواده الخاصة.</div>`:'';
 hideHome();
 view.innerHTML=crumbs(a.name)+`
 <div class="detail">
   <div class="detail-top"><div class="cat-head">${activityIcon(kind)}<h3>${a.name}</h3></div></div>
   <div class="rows">
     <div class="row">
       <div class="label">${uiIcon('conditions','label-svg')}<span>الاشتراطات الصحية</span></div>
       <div class="value">${legalUpdate}<div class="requirements">${specificRequirements.map(x=>renderActivityRequirement(x,kind)).join('')}</div>${a.source?`<p class="source-note">المرجع: ${a.source}</p>`:(legalUpdate?'<p class="source-note">المشاوي: المواد (٤٤–٤٦). الأسماك: المواد (١٢٥–١٢٧) من القرار الوزاري رقم ٢٩/٢٠١٦.</p>':'')}${kind==='food'?'<div class="food-review-notice">يرجى التكرم بمراجعة قسم الرقابة والتراخيص الغذائية قبل البدء في تنفيذ أي أعمال أو تعديلات على الموقع؛ وذلك للتنسيق بشأن الاشتراطات والمتطلبات الواجب استيفاؤها.</div>':''}</div>
     </div>
     <div class="row">
       <div class="label">${uiIcon('docs','label-svg')}<span>المستندات المطلوبة</span></div>
       <div class="value">
         <button class="lease-link" onclick="goToRentalLicenses()">${uiIcon('rent','button-svg')}<span>عقد الإيجار</span></button>
         <p style="margin:12px 0 0;color:var(--muted)">${kind==='food' ? 'استكمل أولاً متطلبات عقد الإيجار، ثم راجع قسم الرقابة والتراخيص الغذائية.' : 'استكمل أولاً متطلبات عقد الإيجار، ثم راجع قسم الرقابة والتراخيص الصحية.'}</p>
       </div>
     </div>
   </div>
 </div>`;
}
function goToRentalLicenses(){
 openMunicipal();
 setTimeout(()=>{
   const cards=document.querySelectorAll('.license-family');
   if(cards.length){openLicenseFamily('rentals',cards[0]);cards[0].scrollIntoView({behavior:'smooth',block:'start'});}
 },0);
}
function openMobile(){hideHome();view.innerHTML=crumbs('ترخيص مقهى متنقل')+`<div class="detail"><div class="detail-top"><h3>${uiIcon('mobile','heading-svg')}<span>ترخيص مقهى متنقل</span></h3></div><div class="rows"><div class="row"><div class="label">${uiIcon('docs','label-svg')}<span>المستندات المطلوبة</span></div><div class="value"><ul>${DATA.mobile_docs.map(x=>`<li>${x}</li>`).join('')}</ul></div></div><div class="row"><div class="label">${uiIcon('conditions','label-svg')}<span>أهم الاشتراطات</span></div><div class="value"><div class="alert"><b>شرط المسافة:</b> يجب ألا تقل المسافة بين موقع المقهى المتحرك، سواء كان في موقع عام أو في ملكية خاصة، وأقرب مطعم أو مقهى ثابت عن ٢٠٠ متر.</div><ul><li>يقتصر النشاط على تقديم الوجبات الخفيفة المعدة بالكامل في المقهى، أو الأغذية الجاهزة من محل مرخص؛ ومنها الشطائر، والمشروبات الساخنة والمعبأة أو الجاهزة والغازية، والمياه المعدنية، والعصائر الجاهزة، والآيس كريم، والأغذية المطبوخة والمحضرة من جهات مرخصة.</li><li>تتطلب المشروبات الأخرى استيفاء اشتراطاتها الخاصة وموافقة البلدية المختصة.</li><li>تستخدم المواقد الكهربائية لإعداد المواد الغذائية المصرح بها، ويجوز استخدام مصدر آخر بعد موافقة الهيئة العامة للدفاع المدني والإسعاف.</li><li>لا يمارس النشاط إلا في المواقع التي تحددها البلدية بعد أخذ الموافقات اللازمة، ويسمح بالتنقل بين المواقع المحددة داخل حدود البلدية التي أصدرت الترخيص.</li><li>يجوز المشاركة في الفعاليات والمناسبات الوطنية المحلية بعد الحصول على موافقة كتابية من البلدية المشرفة على موقع الفعالية.</li><li>يعد تغيير موقع المركبة المحدد من البلدية مخالفة تستوجب غرامة مقدارها ٥٠ ريالًا عمانيًا مع تصحيح المخالفة خلال المهلة المحددة.</li></ul><p class="source-note">المصدر: القرار الوزاري رقم ٣٢٥/٢٠١٩ المعدّل للائحة الاشتراطات الصحية الخاصة بالأنشطة ذات الصلة بالصحة العامة.</p></div></div><div class="row"><div class="label">${uiIcon('form','label-svg')}<span>استمارة المقهى المتنقل</span></div><div class="value">
<div class="qr">
  <img src="assets/qr/mobile-cafe-qr.png" alt="باركود استمارة المقهى المتنقل">
  <div>
    <b>امسح الباركود لفتح استمارة ترخيص المقهى المتنقل</b>
    <button class="secondary" onclick="document.getElementById('mobileFormPreview').style.display='block'">معاينة الاستمارة</button>
  </div>
</div>
<div id="mobileFormPreview" style="display:none;margin-top:16px;text-align:center">
  <img src="assets/forms/mobile-cafe-request.webp" alt="استمارة ترخيص المقهى المتنقل" style="max-width:100%;border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 25px rgba(10,68,70,.08)">
</div>
<p style="margin:14px 0 0;color:var(--muted);font-size:14px">استكمل أولاً المستندات المطلوبة، ثم راجع قسم الرقابة والتراخيص الغذائية.</p>
</div></div></div></div>`;const mobileConditions=view.querySelector('.rows .row:nth-child(2) .value');if(mobileConditions){const mobileConditionsList=mobileConditions.querySelector('ul');if(mobileConditionsList){mobileConditionsList.insertAdjacentHTML('beforeend','<li>صورة أو رسوم فوتوغرافية (ثلاثية الأبعاد) تعكس الشكل الخارجي الذي ستكون عليه المركبة.</li>')}mobileConditions.insertAdjacentHTML('beforeend','<div class="food-review-notice">يرجى التكرم بمراجعة قسم الرقابة والتراخيص الغذائية قبل البدء في تنفيذ أي أعمال أو تعديلات على الموقع؛ وذلك للتنسيق بشأن الاشتراطات والمتطلبات الواجب استيفاؤها.</div>')}}
function openLease(){leaseModal.classList.add('show');leaseContent.innerHTML=`<div class="category-grid">${DATA.rentals.map((r,i)=>`<button class="cat" onclick="leaseDetail(${i})"><h3>${r.name}</h3><p>${r.duration}</p><span class="pill">عرض المستندات</span></button>`).join('')}</div><div id="leaseDetail" style="margin-top:18px"></div>`} function leaseDetail(i){document.getElementById('leaseDetail').innerHTML=serviceCard(DATA.rentals[i],APPLY)} function closeLease(){leaseModal.classList.remove('show')}
leaseModal.addEventListener('click',e=>{if(e.target.id==='leaseModal')closeLease()})

/* requirements-legal-review-2026 */
/* مراجعة موحدة: القرار الوزاري 29/2016 وتعديل المقاهي المتنقلة 325/2019. */
const GENERAL_HEALTH_REQUIREMENTS = [
  {title:'أولًا: اشتراطات المبنى',items:[
    'أن يكون المبنى مشيدًا من مواد ثابتة، مثل الطابوق والأسمنت، ومطابقًا للمواصفات الفنية والقياسية المعتمدة.',
    'ألا يقل ارتفاع الأسقف عن ٣ أمتار، وأن تكون مطلية بلون فاتح ومصممة لمنع تراكم المخلفات والرطوبة وإيواء الحشرات والقوارض، ويجوز تركيب سقف معلق عند زيادة الارتفاع على ٣ أمتار.',
    'أن تكون الأرضيات من بلاط أو رخام متين أو مادة مانعة للانزلاق وسهلة التنظيف، وأن تكسى الحوائط من الداخل بالبلاط حتى السقف.',
    'توفير الإضاءة والتهوية والتكييف المناسب، وتغطية النوافذ بسلك شبكي ضيق النسيج لمنع دخول الحشرات والقوارض.',
    'الحصول على موافقة البلدية قبل إجراء أي تعديل في تصميم المبنى أو ساحته الخارجية.',
    'توفير أجهزة إنذار كهربائية للتنبيه في الحالات الطارئة.'
  ]},
  {title:'ثانيًا: اشتراطات الكهرباء',items:[
    'أن تكون جميع التمديدات والتركيبات الكهربائية مطابقة للمواصفات الفنية والقياسية المعتمدة.',
    'وضع الأجهزة الكهربائية في مواقع مناسبة تسهّل عملية التنظيف.'
  ]},
  {title:'ثالثًا: اشتراطات المياه',items:[
    'أن تكون المياه المستخدمة مطابقة للمواصفة القياسية المعتمدة لمياه الشرب.',
    'أن تكون خزانات المياه مطابقة للمواصفات وذات أغطية محكمة الإغلاق.',
    'أن تكون الأنابيب والمغاسل والتجهيزات الصحية من مواد غير قابلة للصدأ أو التفاعل مع المياه ومطابقة للمواصفات.',
    'تركيب مرشحات مياه ذات كفاءة مناسبة ومطابقة للمواصفات الفنية.',
    'تنظيف خزان المياه وتطهيره مرتين على الأقل سنويًا، مع إبقائه محكم الإغلاق.'
  ]},
  {title:'رابعًا: اشتراطات دورات المياه',items:[
    'توفير عدد مناسب من المراحيض والمغاسل، ودورات مياه خاصة بالنساء عند تخصيص مكان للعائلات.',
    'ألا تفتح دورة المياه مباشرة على صالة الطعام، إلا إذا كان النشاط في مجمع تجاري توجد فيه دورات مياه مشتركة.',
    'تغطية الأرضيات والحوائط ببلاط سهل التنظيف، وأن تكون الأرضية مانعة للانزلاق.',
    'توفير مغسلة أيدٍ ومواد مطهرة ووسيلة للتجفيف ومراوح شفط ذاتية الغلق.',
    'توفير أوعية نفايات تفتح بالقدم أو بوسيلة لا تتطلب اللمس المباشر، والمحافظة المستمرة على النظافة.'
  ]},
  {title:'خامسًا: اشتراطات الصرف الصحي',items:[
    'أن تكون جميع توصيلات الصرف الصحي مطابقة للمواصفات الفنية المعتمدة.',
    'تزويد أحواض الغسيل بمحابس تمنع رجوع المياه العادمة، وربطها بطريقة تمنع تسرب المياه والروائح الكريهة.',
    'معالجة المخلفات السائلة الناتجة عن التصنيع وتصريفها وفق التشريعات والقرارات المعمول بها.'
  ]},
  {title:'سادسًا: اشتراطات السلامة العامة',items:[
    'توفير صندوق إسعافات أولية مزود بالمستلزمات الطبية اللازمة.',
    'عدم استخدام الديزل في إعداد المواد الغذائية.',
    'تنفيذ عازل حراري للحائط عند بناء فرن ملاصق له.'
  ]},
  {title:'سابعًا: اشتراطات النظافة العامة',items:[
    'تنظيف مرافق المبنى والأجهزة والأدوات وخزانات المياه، وتطهير الأرضيات والحوائط والأسطح والأجهزة والأدوات يوميًا بمواد معتمدة لا تؤثر في الغذاء أو مياه الشرب.',
    'توفير أوعية نفايات مقاومة للحريق تفتح بالقدم أو دون لمس مباشر، واستخدام أكياس بلاستيكية والتخلص منها في المواقع المخصصة.',
    'توفير حاويات كبيرة ونقل النفايات باستمرار للأنشطة التي تنتج كميات كبيرة منها.',
    'تخصيص عامل واحد على الأقل لأعمال النظافة.'
  ]},
  {title:'ثامنًا: مكافحة الحشرات والقوارض',items:[
    'توفير الوسائل والأدوات المناسبة لمكافحة الحشرات والقوارض، والتعاقد مع شركة متخصصة في الحالات التي تحددها البلدية.'
  ]},
  {title:'تاسعًا: اشتراطات العاملين',items:[
    'حصول العاملين على بطاقات صحية سارية تثبت خلوهم من الأمراض المعدية، وإجراء الفحوصات الطبية الدورية.',
    'التحاق العاملين في المنشآت الغذائية بالدورة التدريبية التي تحددها البلدية.',
    'ألا يكون سكن العاملين مفتوحًا على أي مرفق من مرافق المنشأة، مع توفير غرفة لراحتهم أثناء العمل.',
    'توفير مغاسل لغسل أيدي العاملين مزودة بالصابون السائل والمواد المعقمة.',
    'منع التدخين داخل المنشأة، والالتزام بالنظافة الشخصية وملابس العمل والقبعات والكمامات والقفازات وفق متطلبات المهنة.',
    'عدم ارتداء الساعات والخواتم والحلي أثناء العمل في المنشآت الغذائية.',
    'التزام العامل بممارسة النشاط المحدد في بطاقته الصحية.'
  ]},
  {title:'عاشرًا: الاشتراطات الفنية',items:[
    'توفير أجهزة فعالة لسحب الأبخرة والدخان، وتركيب مداخن فوق مواقع الطبخ مزودة بمرشحات للدخان والزيت ومطابقة للمواصفات.',
    'أن تكون الأجهزة والمعدات والأدوات من مواد غير قابلة للصدأ أو التفاعل مع الأغذية والمشروبات وسهلة التنظيف.',
    'توفير أجهزة حفظ حراري مطابقة للمواصفات وبسعة تتناسب مع حجم العمل عند الحاجة.',
    'تزويد الثلاجات والبرادات وسيارات نقل الأغذية المبردة والمجمدة بأجهزة قياس حرارة، وتدوين درجات الحرارة في سجل خاص.',
    'عدم إضافة نشاط أو مرفق إلا بعد موافقة البلدية، ومزاولة النشاط داخل حدود المنشأة.'
  ]}
];

function renderGeneralRequirements() {
  return GENERAL_HEALTH_REQUIREMENTS.map(group => `
    <section class="requirement-category">
      <h4>${group.title}</h4>
      <ul>${group.items.map(item => `<li>${item}</li>`).join('')}</ul>
    </section>`).join('');
}

function renderRequirementSections(specificRequirements) {
  return `
    <details class="requirement-section" open>
      <summary>الاشتراطات الصحية العامة لجميع الأنشطة</summary>
      <div class="requirement-section-body">${renderGeneralRequirements()}</div>
    </details>
    <details class="requirement-section" open>
      <summary>الاشتراطات الخاصة بهذا النشاط</summary>
      <div class="requirement-section-body"><div class="requirements">${specificRequirements.map(item => `<div class="req">${item}</div>`).join('')}</div></div>
    </details>
    <p class="source-note">المرجع: المادة (٩) من لائحة الاشتراطات الصحية الصادرة بالقرار الوزاري رقم ٢٩/٢٠١٦، إضافة إلى الاشتراطات الخاصة بكل نشاط.</p>`;
}

const REVIEWED_REQUIREMENTS = {
  food: {
    'مطعم': [
      'يجب أن يكون المبنى مُشيّدًا من مواد ثابتة ومتينة، مثل الطابوق والأسمنت، وأن يكون المطبخ مُنشأً بالخرسانة المسلحة.',
      'تُحدد مرافق المطعم في: مخزن، وموقع للتحضير والإعداد، وموقع للطبخ، وموقع للغسيل، وموقع للخدمة، وصالة لتقديم الطعام، ودورة مياه.',
      'ألا تقل مساحة المخزن عن ٩ م²، وألا يقل طول أي ضلع عن ٣ أمتار، مع توفير البرادات والثلاجات وأرفف من معدن غير قابل للصدأ ترتفع ٣٠ سم على الأقل عن الأرض.',
      'ألا تقل مساحة موقع التحضير والإعداد عن ٩ م²، مع فصل تحضير الأسماك واللحوم والدواجن والخضروات، أو استخدام ألواح تقطيع مختلفة الألوان لكل مادة.',
      'ألا تقل مساحة موقع الطبخ عن ٢٥ م²، وأن تكون أجهزة الطبخ من معدن غير قابل للصدأ وقابلة للتحريك، مع توفير مدخنة ومرشحات للزيت ومراوح شفط ذاتية الغلق.',
      'ألا تقل مساحة موقع الغسيل عن ٩ م²، وأن يزوّد بمغسلة أوانٍ ذات ثلاثة أحواض من معدن غير قابل للصدأ ومصدر للمياه الساخنة والباردة.',
      'ألا تقل مساحة موقع الخدمة عن ١٢ م²، مع توفير سخان لحفظ الطعام الساخن عند درجة لا تقل عن ٦٣°م، وبراد للأغذية التي تقدم باردة.',
      'ألا تقل مساحة صالة الطعام عن ٣٠ م²، وأن تترك مسافة لا تقل عن متر واحد بين الطاولات.',
      'إذا كانت مرافق التحضير والإعداد والطبخ والغسيل والخدمة بنظام مفتوح، فيجب ألا تقل مساحتها الإجمالية عن ٧٠ م².',
      'يجب أن تكون مساحة المرافق الصحية وعددها متناسبين مع مساحة صالة الرواد وطاقتها الاستيعابية الإجمالية، وعند تجاوز الصالة المساحة المحددة وفق القرار يجب توفير مرافق صحية إضافية تتناسب مع مساحة المنشأة وطاقتها الاستيعابية.',
      'يجب ألا تفتح دورة المياه مباشرة على صالة الطعام، مع توفير دورة مياه خاصة بالنساء عند تخصيص مكان للعائلات.',
      'يجب تركيب نظام كاميرات مراقبة إلكترونية، مع توفير شاشة مخصصة للمراقبة والمتابعة.',
      'يلزم توفير غرفة للعاملين ملحقة بها دورة مياه لا تفتح مباشرة على أي من مرافق المطعم، وبطاقات صحية سارية للعاملين والالتزام بالنظافة والزي المخصص للعمل.'
    ],
    'مقهى': [
      'يجب أن يكون المبنى مُشيّدًا من مواد ثابتة ومتينة، مثل الطابوق والأسمنت، وأن يكون المطبخ مُنشأً بالخرسانة المسلحة.',
      'تُحدد مرافق المقهى في: مطبخ، وموقع خدمة للفئة الأولى، وصالة طعام ما لم يكن المقهى داخل مجمع تجاري ذي صالة مشتركة.',
      'الفئة الأولى: ألا تقل مساحة المطبخ عن ٢٤ م² وصالة الطعام عن ٢٠ م²؛ ويسمح بتقديم المشروبات الساخنة والباردة والشطائر والحلويات الجاهزة، وللمقاهي العالمية أو المتخصصة تقديم وجباتها بعد موافقة البلدية.',
      'الفئة الثانية: ألا تقل مساحة المطبخ عن ١٤ م² وصالة الطعام عن ١٠ م²؛ ويسمح بتقديم المشروبات الساخنة والباردة والشطائر، وتقديم الشاورما أو الفطائر بعد استيفاء اشتراطات النشاط.',
      'يجهز المطبخ بطاولتين من معدن غير قابل للصدأ لا يقل طول كل منهما عن متر، ومغسلة كفؤة، وألواح تقطيع مختلفة الألوان حسب نوع المادة الغذائية.',
      'توفير مغسلة للأيدي ومواد مطهرة ووسيلة للتجفيف، وتعمل دون لمس مباشر باليد في مقاهي الفئة الأولى، مع مغسلة أوانٍ ذات حوضين أو أكثر ومياه ساخنة وباردة.',
      'تكون الحوائط والأرضية مكسوة ببلاط فاتح سهل التنظيف، وتكون الأرضية مانعة للانزلاق، مع أجهزة طبخ من معدن غير قابل للصدأ وقابلة للتحريك.',
      'حفظ الأغذية الساخنة عند درجة لا تقل عن ٦٣°م، والأغذية الباردة عند درجة لا تزيد على ٤°م، وتوفير التهوية والشفط والثلاجات والبرادات المناسبة.',
      'تترك مسافة لا تقل عن متر واحد بين الطاولات، ولا توضع طاولات خارج المقهى إلا بعد موافقة البلدية.',
      'يجب أن تكون مساحة المرافق الصحية وعددها متناسبين مع مساحة صالة الرواد وطاقتها الاستيعابية الإجمالية، وعند تجاوز الصالة المساحة المحددة وفق القرار يجب توفير مرافق صحية إضافية تتناسب مع مساحة المنشأة وطاقتها الاستيعابية.',
      'يجب ألا تفتح دورة المياه مباشرة على صالة الطعام، مع توفير دورة مياه خاصة بالنساء عند تخصيص مكان للعائلات.',
      'يجب تركيب نظام كاميرات مراقبة إلكترونية، مع توفير شاشة مخصصة للمراقبة والمتابعة.'
    ],
    'مطبخ عام': [
      'تُحدد مرافق المطبخ العام في: مخزن للمواد الغذائية، ومخزن للأواني والأدوات، وموقع للتحضير والإعداد، وموقع للطبخ، وموقع للغسيل، وموقع لاستقبال وتسليم الطلبات، ودورة مياه.',
      'ألا تقل مساحة مخزن المواد الغذائية عن ٤٠ م²، مع توفير البرادات والثلاجات والأرفف غير القابلة للصدأ، وفصل مواد التنظيف والتطهير عن الأغذية.',
      'ألا تقل مساحة مخزن الأواني والأدوات عن ٤٠ م²، وأن يجهز بأرفف من معدن غير قابل للصدأ.',
      'ألا تقل مساحة موقع التحضير والإعداد عن ٣٠ م²، وأن يقع بين المخزن وموقع الطبخ، مع تخصيص تجهيزات منفصلة لتحضير الأسماك واللحوم والدواجن والخضروات.',
      'ألا تقل مساحة موقع الطبخ عن ٦٠ م²، مع توفير أجهزة ومدخنة ومراوح شفط ومصدر مياه وتجهيزات من معدن غير قابل للصدأ.',
      'ألا تقل مساحة موقع الغسيل عن ٣٠ م²، وأن يجهز بمغسلة أوانٍ ذات ثلاثة أحواض ومياه ساخنة وباردة وأرفف مناسبة.',
      'تسلّم الوجبات في أوانٍ معدنية غير قابلة للصدأ، مع توفير جهاز مناسب للمحافظة على سخونتها لحين التسليم.',
      'يستخدم الغاز لإعداد الطعام، ولا يجوز استخدام الخشب وقودًا.',
      'لا يسمح بتقديم الوجبات داخل المنشأة إلا بعد إضافة نشاط مطعم واستيفاء اشتراطات موقع الخدمة أو صالة الطعام.',
      'تستوفي دورة المياه الاشتراطات العامة وألا تفتح مباشرة على موقع تداول الطعام.'
    ],
    'مخبز': [
      'في المخبز الآلي تخصص مرافق مستقلة لمخزن المواد الأولية، والعجن، والخبيز، وتهوية الخبز، والغسيل، والعرض والبيع، وأي نشاط إضافي مرخص.',
      'يجهز مخزن المواد الأولية بأرفف من معدن غير قابل للصدأ ترتفع ٣٠ سم على الأقل عن الأرض، مع فصل مواد التنظيف عن المواد الغذائية.',
      'يجهز موقع العجن بمعاجن آلية ومصدر مباشر للمياه الساخنة والباردة المرشحة، وطاولات وأدوات غير قابلة للصدأ، ومغسلة أيدٍ، وموقع مناسب لتخمير العجين.',
      'ألا تقل مساحة موقع الخبيز في المخبز الآلي عن ٢٤ م²، مع توفير أجهزة شفط ومداخن مزودة بمرشحات للدخان والزيت وتهوية مناسبة.',
      'عدم بناء الأفران بجوار الحوائط المتصلة بالمباني، وعند ملاصقة الفرن للحائط يجب تنفيذ عازل حراري مناسب.',
      'في المخبز اليدوي ألا تقل المساحة الإجمالية عن ٢٠ م²، وألا تقل مساحة مخزن المواد الأولية عن ٨ م².',
      'يستخدم غاز الطبخ في تشغيل فرن المخبز اليدوي، وتستوفى اشتراطات الدفاع المدني والسلامة للتوصيلات.',
      'عند إعداد الفطائر أو الحلويات يجب تخصيص موقع مستوفٍ للاشتراطات الصحية الخاصة بذلك النشاط والحصول على الموافقات اللازمة.'
    ],
    'محل بيع مواد غذائية': [
      'ألا تقل مساحة المحل عن ٢٤ م²، مع توفير مخزن مستقل لا تقل مساحته عن ١٢ م² عند تخزين المواد الغذائية.',
      'تفصل المواد الغذائية عن غيرها، ويخصص مكان مستقل للمبيدات والمنظفات والمطهرات.',
      'يمنع عرض المواد الغذائية على الأرض أو في الممرات، كما يمنع عرض الأغذية غير المعبأة مكشوفة أو عرض البضائع خارج المحل.',
      'يحظر عرض أو بيع المواد الغذائية منتهية الصلاحية أو التالفة أو غير المطابقة للمواصفات المعتمدة.',
      'توفير برادات وثلاجات مزودة بأجهزة قياس درجة الحرارة، وحفظ المبردات بين ١ و٤°م والمجمدات عند سالب ١٨°م أو أقل بحسب نوع الغذاء.',
      'ترتب المواد داخل المخزن على أرفف مناسبة مرتفعة عن الأرض وبما يسمح بالتنظيف والتهوية والمراقبة.',
      'يلزم الحصول على موافقة البلدية واستيفاء اشتراطات التعبئة إذا مارس المحل تعبئة المواد الغذائية.',
      'المحافظة المستمرة على نظافة المحل والمعروضات والتخلص من النفايات أولًا بأول في الحاويات المخصصة.'
    ],
    'إعداد وبيع المشاوي': [
      'تُحدد المرافق في: موقع للتحضير، وموقع للشواء، وموقع لغسيل وحفظ الأواني، وموقع لتخزين الفحم، وصالة طعام عند الحاجة، ومخزن للغذاء عند تخزين كميات كبيرة.',
      'ألا تقل مساحة الموقع عن ٢٠ م²، وأن تكون الأرضية مانعة للانزلاق والحوائط والأرضية مكسوة ببلاط فاتح سهل التنظيف.',
      'توفير مدخنة مستوفية للاشتراطات الفنية، ومصدر للمياه الباردة والساخنة، وطاولات ومغاسل من معدن غير قابل للصدأ.',
      'توفير طاولة تحضير من الرخام أو الجرانيت أو معدن غير قابل للصدأ، لا يقل طولها عن متر واحد، وموصولة بمغسلة عالية الكفاءة من معدن غير قابل للصدأ.',
      'توفير مغسلة للأيدي تعمل بضغط القدم أو بوسيلة تمنع اللمس المباشر، ومزودة بمواد مطهرة ووسيلة للتجفيف.',
      'توفير مغسلة للأواني ذات حوضين أو أكثر من معدن غير قابل للصدأ.',
      'توفير براد لحفظ اللحوم في درجة حرارة من ١ إلى ٤ درجات مئوية.',
      'توفير أوعية نفايات مقاومة للحريق ذات أغطية تفتح بالقدم، وصاعق للحشرات.',
      'أن تكون الشواية والمعدات والأدوات من مواد مناسبة أو معدن غير قابل للصدأ، وأن تكون الأجهزة قابلة للتحريك لتسهيل التنظيف، مع المحافظة الدائمة على نظافتها وصلاحيتها.',
      'عند تخزين كميات كبيرة من الفحم، يخصص له مخزن مستقل لا تقل مساحته عن ٩ م².',
      'عند وجود صالة طعام، توزع الطاولات بمسافة فاصلة لا تقل عن متر واحد بين كل طاولة وأخرى.',
      'عند وجود مخزن للمواد الغذائية، تتناسب مساحته مع حجم العمل وألا تقل عن ٩ م².',
      'يكون شيّ اللحم عند الطلب فقط، وتستخدم مواد تغليف صالحة لحفظ المشاوي وغير متفاعلة معها، ولا يجوز إعادة استخدامها.'
    ],
    'بيع وشواء الأسماك': [
      'موافقة وزارة الثروة الزراعية والسمكية وموارد المياه على النشاط.',
      'أن تتناسب مساحة المحل مع حجم العمل وألا تقل عن ٢٠ م²، ويجوز أن تكون ٦ م² على الأقل إذا كان محل الأسماك ملحقًا بمحل لبيع المواد الغذائية.',
      'توفير مصدرين للمياه الصالحة للشرب، أحدهما للمياه الباردة والآخر للمياه الساخنة، مع استيفاء العاملين للاشتراطات الصحية العامة.',
      'تغطية أرضية المحل وحوائطه ببلاط مناسب فاتح اللون بارتفاع مترين على الأقل، مع توفير التهوية والإضاءة والتكييف الجيد.',
      'توفير آلات وأجهزة وأدوات التقطيع من مواد غير قابلة للصدأ، ومغسلة للأيدي تعمل بضغط القدم أو بوسيلة تمنع اللمس المباشر، ومزودة بمواد مطهرة ووسيلة للتجفيف.',
      'عند بيع الأسماك المجمدة، يوفَّر منشار كهربائي من معدن غير قابل للصدأ.',
      'توفير برادات لحفظ وعرض الأسماك الطازجة المبردة، وثلاجات مزودة بمقياس حرارة لحفظ الأسماك المجمدة.',
      'تحفظ الأسماك المبردة في درجة حرارة من ١ إلى ٤ درجات مئوية، والمجمدة في درجة حرارة لا تزيد على سالب ١٨ درجة مئوية.',
      'تنقل الأسماك في أوعية مناسبة مزودة بالثلج وبوسائل نقل مستوفية لاشتراطات نقل الأغذية المبردة والمجمدة، ويجوز عرض الأسماك الطازجة محاطة بثلج مطابق للمواصفات.',
      'الالتزام ببطاقة بيانات المنتج وفترات الصلاحية، وتوفير ميزان مطابق للمواصفات القياسية المعتمدة.',
      'توفير أوعية نفايات تفتح بالقدم، والتخلص من النفايات بعد كل استخدام، وتنظيف وتطهير الأجهزة والأدوات بعد كل استخدام والأرضيات والحوائط يوميًا بمطهرات لا تؤثر في الأسماك.',
      'توفير مراوح لشفط الهواء وعدد مناسب من مصائد الحشرات، واتخاذ التدابير اللازمة لمنع دخول الحشرات والقوارض.',
      'فصل الأسماك المجهزة والمقطعة عن الأسماك والأحياء البحرية غير المقطعة عند عرضها للبيع.',
      'يفصل موقع انتظار الزبائن عن مكان تنظيف وتقطيع الأسماك بفاصل زجاجي.',
      'يحظر إنشاء دورات مياه داخل المحل، كما يحظر وضع الأسماك المجمدة في الماء أو على الأرض بغرض التخزين أو العرض.',
      'عند ممارسة شواء الأسماك يجب استيفاء جميع الاشتراطات الصحية الخاصة بإعداد وبيع المشاوي.'
    ],
    'محل متعدد الأنشطة والبرادات': [
      'ألا تقل مساحة المحل عن ١٠٠ م².',
      'توفير مخزن معزول عن أقسام المحل ومستوفٍ لاشتراطات مخازن الأغذية، وألا تقل مساحته عن ٥٠ م².',
      'تخصيص وفصل مواقع الأنشطة المختلفة بطريقة تمنع التلوث التبادلي وتسهّل التنظيف والمراقبة.',
      'استيفاء الاشتراطات الصحية الخاصة بكل نشاط مرخص داخل المحل.',
      'يمنع عرض البضائع خارج المحل أو عرض المواد المنتهية أو التالفة أو غير المطابقة للمواصفات.'
    ],
    'مركز تسوق': [
      'يجب استيفاء الاشتراطات الصحية الخاصة بكل نشاط يمارس داخل مركز التسوق بصورة مستقلة.',
      'تفصل مواقع بيع المواد الغذائية والخضروات والفواكه والمخابز واللحوم والأسماك والدواجن بما يمنع التلوث التبادلي.',
      'توفير مساحات تخزين وتبريد وتجميد مناسبة لكل نشاط، مع مراقبة درجات الحرارة والمحافظة على النظافة.',
      'توفير الممرات والمرافق والخدمات الصحية والنفايات والتهوية بما يتناسب مع مساحة المركز وطاقته الاستيعابية.',
      'يمنع عرض أو تداول الأغذية المنتهية أو التالفة أو غير المطابقة للمواصفات القياسية المعتمدة.'
    ],
    'بيع وتحميص وطحن البن والبهارات والمكسرات': [
      'ألا تقل مساحة مخزن المواد الخام غير المحمصة والعبوات الفارغة عن ١٦ م²، وأن يستوفي اشتراطات مخازن المواد الغذائية الجافة.',
      'ألا تقل مساحة موقع التحميص والطحن عن ١٦ م²، مع تخصيص موقع مستقل للعرض والبيع.',
      'توفير مدخنة وأجهزة فعالة لسحب الدخان والأبخرة والغبار الناتج عن التحميص والطحن.',
      'أن تكون آلات الطحن والطاولات والأدوات والأسطح الملامسة للغذاء من مواد غير قابلة للصدأ أو التفاعل وسهلة التنظيف.',
      'حفظ البن والبهارات والمكسرات والعبوات بطريقة تمنع الرطوبة والتلوث ودخول الحشرات والقوارض.',
      'عند تعبئة المنتجات يجب استخدام عبوات مناسبة ووضع بيانات المنتج وفق المواصفات المعتمدة.'
    ]
  },
  health: {
    'تصفيف الشعر والتجميل للنساء': [
      'تُحدد المرافق في: موقع لاستقبال وانتظار الزبائن، وموقع لتصفيف الشعر والتجميل، ودورة مياه.',
      'يكون جميع العاملين من النساء، ويكون سكن العاملات منفصلًا عن المحل.',
      'تكون الواجهة حاجبة للرؤية من الخارج، وعند استخدام الزجاج تركب ستائر داخلية، وتوضع لافتة بالعربية والإنجليزية توضح أن النشاط للنساء فقط.',
      'ألا تقل مساحة موقع الاستقبال والانتظار عن ٩ م²، مع توفير ثلاثة مقاعد انتظار على الأقل لكل كرسي تصفيف.',
      'ألا تقل مساحة موقع تصفيف الشعر والتجميل عن ٢٠ م²، وألا تقل المسافة بين كراسي التصفيف عن ١٫٥ متر.',
      'توفير مغاسل للأيدي والأدوات متصلة بالمياه الساخنة، وجهاز تعقيم معتمد مقابل كل كرسي، ومطهرات ومنظفات وأدراج لحفظ الأدوات النظيفة.',
      'تخصيص موقع مستقل لنقش الحناء، وموقع منفصل ومجهز لإزالة الشعر أو تنظيف الوجه عند تقديم هذه الخدمات.',
      'يحظر إجراء حقن البوتكس ومواد التعبئة، والتقشير المتوسط أو القوي، وشفط الدهون، وثقب الأذن، والوشم، أو أي إجراء علاجي غير مصرح به.',
      'لا تستخدم المستحضرات والمواد الكيميائية إلا إذا كانت مصرحًا بها من الجهات المختصة.'
    ],
    'حلاقة الرجال': [
      'تصنف محلات الحلاقة إلى فئتين؛ وتضم الفئة الأولى غرفة انتظار وغرفة أو أكثر للحلاقة، بينما تضم الفئة الثانية موقع انتظار وموقع حلاقة.',
      'توفير طاولات ومرايا وأدوات حلاقة كافية، ومغسلة أيدٍ متصلة بالمياه الساخنة، ومنظفات ومطهرات مناسبة.',
      'توفير جهاز تعقيم مطابق للمواصفات مقابل كل كرسي حلاقة، وتنظيف وتطهير الأدوات بعد كل استخدام وحفظ النظيفة بعيدًا عن المستعملة.',
      'توفير ثلاثة كراسي انتظار مقابل كل كرسي حلاقة، ومرايل وفوط نظيفة من قماش غير قابل للامتصاص.',
      'في الفئة الأولى ألا تقل مساحة غرفة الانتظار عن ١٦ م² ولا مساحة غرفة الحلاقة عن ٢٠ م²، مع تخصيص موقع شبه مستقل لكل كرسي.',
      'في الفئة الثانية ألا تقل مساحة المحل عن ٢٠ م²، وألا تقل المسافة بين كراسي الحلاقة عن ١٫٥ متر، وبين الحلاقة والانتظار عن مترين عندما يكون الانتظار خلف موقع الحلاقة.',
      'تخصص مواقع إضافية منفصلة عند تقديم صبغ الشعر أو تنظيف الوجه.',
      'لا تستخدم المستحضرات الكيميائية إلا إذا كانت مصرحًا بها من الجهات المختصة.'
    ],
    'كي الملابس': [
      'ألا تقل مساحة المحل عن ٢٤ م²، ويقسم إلى موقع لتسلم وتسليم الملابس وموقع منفصل لحفظ الملابس وكيها.',
      'يكون موقع الاستلام والتسليم في الجزء الأمامي، ويفصل موقع انتظار الزبائن عن بقية الأقسام عند توفيره.',
      'توفير أرفف أو خزانات مناسبة، ويفضل أن تكون بواجهات زجاجية، لحفظ الملابس المكوية حتى تسليمها.',
      'توفير حاويات وطاولات وأجهزة كي مناسبة، وأن تكون الطاولات من مادة غير قابلة للصدأ ومغطاة بقماش نظيف يستبدل دوريًا.',
      'تغلف الملابس بعد الكي بأكياس نظيفة، ويحظر استخدام ورق الصحف لهذا الغرض.',
      'عند تسلم الملابس لغسلها يجب أن يكون المحل متعاقدًا مع مغسلة مرخصة.',
      'يحظر تسلم ملابس المستشفيات أو العيادات لغسلها أو كيها ضمن النشاط العادي.'
    ],
    'غسيل وكي الملابس': [
      'تُحدد المرافق في: موقع مستقل لتسلم وفرز الملابس، وموقع للغسيل والتجفيف، ومخزن، وموقع للكي عند تقديمه، وموقع لتسليم الملابس.',
      'يجهز موقع الاستلام والفرز بحاويات معدنية غير قابلة للصدأ وطاولات مناسبة، ويمنع اتصاله ببقية مواقع المغسلة.',
      'توزع آلات الغسيل والتجفيف بما يوفر ممرات واسعة وآمنة، وتكون توصيلات الكهرباء والمياه الساخنة والباردة والبخار مطابقة للمواصفات.',
      'يفصل مسار الملابس النظيفة عن غير النظيفة لمنع اختلاطها أو تلوثها، مع تخصيص مواقع مناسبة للحفظ والتسليم.',
      'يلتزم العاملون بملابس عمل بيضاء ونظيفة، وتطبق إجراءات النظافة والتطهير والصيانة الدورية للمعدات.',
      'عند ممارسة الكي تطبق كذلك جميع الاشتراطات الصحية الخاصة بنشاط كي الملابس.',
      'يحظر التعامل مع ملابس المستشفيات أو العيادات ضمن المغاسل العادية إلا وفق ترخيص واشتراطات خاصة.'
    ]
  }
};

for (const [kind, activities] of Object.entries(REVIEWED_REQUIREMENTS)) {
  for (const activity of DATA[kind] || []) {
    if (activities[activity.name]) activity.req = activities[activity.name];
  }
}

const versionBadge = document.createElement('span');
versionBadge.className = 'site-version-badge';
versionBadge.textContent = 'الإصدار ٤٤ — استكمال مستندات توثيق عقد الإيجار';
document.body.appendChild(versionBadge);

const FOOD_SURVEILLANCE_REQUIREMENT =
  'يجب تركيب نظام كاميرات مراقبة إلكترونية، مع توفير شاشة مخصصة للمراقبة والمتابعة.';

for (const activity of DATA.food || []) {
  if (!activity.req.some(item => item.includes('كاميرات مراقبة'))) {
    activity.req.push(FOOD_SURVEILLANCE_REQUIREMENT);
  }
}

function openGeneralRequirements(kind) {
  const isFood = kind === 'food';
  const title = isFood ? 'الاشتراطات الصحية العامة للأنشطة الغذائية' : 'الاشتراطات الصحية العامة للأنشطة الصحية';
  hideHome();
  view.innerHTML = crumbs('الاشتراطات الصحية العامة') + `
    <div class="detail">
      <div class="detail-top"><div class="cat-head">${uiIcon('conditions','heading-svg')}<h3>${title}</h3></div></div>
      <div class="rows">
        <div class="row">
          <div class="label">${uiIcon('conditions','label-svg')}<span>المادة (٩)</span></div>
          <div class="value">${renderGeneralRequirements()}<p class="source-note">المرجع: المادة (٩) من لائحة الاشتراطات الصحية الصادرة بالقرار الوزاري رقم ٢٩/٢٠١٦.</p></div>
        </div>
      </div>
    </div>`;
}

const openActivitiesReviewed = openActivities;
openActivities = function (kind) {
  openActivitiesReviewed(kind);
  const grid = view.querySelector('.category-grid');
  const head = view.querySelector('.page-head');
  if (!grid || !head || head.querySelector('[data-general-requirements-button]')) return;
  const intro = head.querySelector('p');
  if (kind === 'food' && intro) {
    intro.textContent = 'تم التركيز على الأنشطة الأكثر شيوعًا وطلبًا. وللاستفسار عن الأنشطة غير المذكورة، يرجى مراجعة قسم الرقابة والتراخيص الغذائية.';
    intro.style.color = '#7a858d';
  }
  head.classList.add('activities-page-head');
  const copy = document.createElement('div');
  while (head.firstChild) copy.appendChild(head.firstChild);
  head.appendChild(copy);
  const button = document.createElement('button');
  button.className = 'general-requirements-button';
  button.dataset.generalRequirementsButton = kind;
  button.onclick = () => openGeneralRequirements(kind);
  button.innerHTML = `<span class="general-requirements-icon">${uiIcon('conditions','heading-svg')}</span><span>الاشتراطات الصحية العامة</span>`;
  head.appendChild(button);
};

const openMobileReviewed = openMobile;
openMobile = function () {
  openMobileReviewed();
  const documentsTitle = view.querySelector('.rows .row:first-child .label span');
  if (documentsTitle) documentsTitle.textContent = 'المستندات المطلوبة حسب الآلية المعتمدة في الدائرة';
  const conditionsList = view.querySelector('.alert + ul');
  if (conditionsList && !conditionsList.textContent.includes('كاميرات مراقبة')) {
    const item = document.createElement('li');
    item.textContent = FOOD_SURVEILLANCE_REQUIREMENT;
    conditionsList.appendChild(item);
  }
  const rows = view.querySelector('.rows');
  if (rows && !view.querySelector('[data-mobile-fees]')) {
    rows.insertAdjacentHTML('beforeend', `
      <div class="row" data-mobile-fees>
        <div class="label">${uiIcon('fees','label-svg')}<span>الرسوم ذات الصلة</span></div>
        <div class="value">
          <ul>
            <li>أنشطة المطاعم وخدمات الأطعمة المتنقلة: ١٠٠ ريال عماني سنويًا.</li>
            <li>الأنشطة الأخرى الخاصة بالمطاعم وخدمات الأطعمة المتنقلة: ١٠٠ ريال عماني سنويًا.</li>
            <li>الرخصة الصحية لسيارات الشركات الخاصة ببيع المواد الغذائية: ٥٠ ريالًا عمانيًا سنويًا.</li>
            <li>تصريح الأكشاك والعربات المؤقتة: ٢٠ ريالًا عمانيًا شهريًا.</li>
          </ul>
          <p class="source-note">المصدر: القرار الوزاري رقم ٣٢/٢٠١٨ الخاص بالرسوم البلدية. تحدد البلدية الرسم النهائي وفق التصنيف الفعلي للنشاط ونوع الترخيص.</p>
        </div>
      </div>`);
  }
};

/* impact-survey-engine */
const IMPACT_FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSeQjeTokcPuPHVotzxijiEW23FplodDmVtr-uPANFh7BDZCNg/formResponse';
const IMPACT_FORM_FIELDS={found:'entry.280567159',service:'entry.2144749650',rating:'entry.304971573',note:'entry.861508914'};
let impactState={step:1,service:'',found:'',rating:0,note:'',submitting:false,error:''};
function impactEscape(value){return String(value||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function openImpactSurvey(service){
 impactState={step:1,service:service||'',found:'',rating:0,note:'',submitting:false,error:''};
 document.getElementById('impactModal').classList.add('show');document.getElementById('impactModal').setAttribute('aria-hidden','false');renderImpactStep();
}
function closeImpactSurvey(){document.getElementById('impactModal').classList.remove('show');document.getElementById('impactModal').setAttribute('aria-hidden','true')}
function renderImpactStep(){
 const b=document.getElementById('impactBody'),p=document.getElementById('impactProgress'); if(!b||!p)return;
 p.style.width=(Math.min(impactState.step,4)*25)+'%';
 const svc=`<div class="impact-service">${tr('survey.currentService')}<b>${impactState.service}</b></div>`;
 if(impactState.step===1){b.innerHTML=svc+`<div class="impact-kicker">${tr('survey.step1')}</div><h4 class="impact-question">${tr('survey.foundQuestion')}</h4><div class="impact-options"><button class="impact-choice" onclick="setImpactFound('نعم')">👍 ${tr('common.yes')}</button><button class="impact-choice" onclick="setImpactFound('لا')">👎 ${tr('common.no')}</button></div><div class="impact-note">${tr('survey.privacy')}</div>`;return}
 if(impactState.step===2){b.innerHTML=svc+`<div class="impact-kicker">${tr('survey.step2')}</div><h4 class="impact-question">${tr('survey.ratingQuestion')}</h4><div class="impact-stars">${[1,2,3,4,5].map(n=>`<button class="impact-star ${impactState.rating>=n?'selected':''}" onclick="setImpactRating(${n})" aria-label="${n}">★</button>`).join('')}</div><div class="impact-nav"><button class="impact-back" onclick="impactBack()">${tr('nav.previous')}</button><button class="impact-next" ${impactState.rating?'':'disabled'} onclick="impactNext()">${tr('nav.next')}</button></div>`;return}
 if(impactState.step===3){b.innerHTML=svc+`<div class="impact-kicker">${tr('survey.step3')}</div><h4 class="impact-question">${tr('survey.noteQuestion')}</h4><textarea id="impactNote" class="impact-textarea" placeholder="${tr('common.optional')}" ${impactState.submitting?'disabled':''}>${impactEscape(impactState.note)}</textarea>${impactState.error?`<div class="impact-note" style="color:#a33;font-weight:700">${impactState.error}</div>`:''}<div class="impact-nav"><button class="impact-back" onclick="impactBack()" ${impactState.submitting?'disabled':''}>${tr('nav.previous')}</button><button class="impact-next" onclick="finishImpactSurvey()" ${impactState.submitting?'disabled':''}>${impactState.submitting?tr('survey.sending'):tr('survey.submit')}</button></div>`;return}
 b.innerHTML=`<div class="impact-success"><div class="tick">✓</div><h4>${tr('survey.successTitle')}</h4><p>${tr('survey.successText')}</p><button class="impact-next" onclick="closeImpactSurvey()">${tr('common.close')}</button></div>`;
}
function setImpactFound(v){impactState.found=v;impactState.step=2;renderImpactStep()}
function setImpactRating(v){impactState.rating=v;renderImpactStep()}
function impactNext(){if(impactState.step===2&&impactState.rating){impactState.step=3;renderImpactStep()}}
function impactBack(){if(impactState.step>1){if(impactState.step===3){const t=document.getElementById('impactNote');if(t)impactState.note=t.value.trim()}impactState.step--;renderImpactStep()}}
function submitImpactForm(fields){
 return new Promise((resolve,reject)=>{
  if(!navigator.onLine){reject(new Error('offline'));return}
  const frameName=`impact-response-${Date.now()}`;
  const frame=document.createElement('iframe');
  frame.name=frameName;frame.hidden=true;frame.title='إرسال التقييم';
  const form=document.createElement('form');
  form.method='POST';form.action=IMPACT_FORM_URL;form.target=frameName;form.hidden=true;
  fields.forEach((value,name)=>{const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;form.appendChild(input)});
  let timeout;
  const cleanup=()=>{clearTimeout(timeout);form.remove();frame.remove()};
  frame.addEventListener('load',()=>{
   frame.addEventListener('load',()=>{cleanup();resolve()},{once:true});
   timeout=setTimeout(()=>{cleanup();reject(new Error('timeout'))},15000);
   form.submit();
  },{once:true});
  frame.addEventListener('error',()=>{cleanup();reject(new Error('network'))},{once:true});
  document.body.append(frame,form);
  frame.src='about:blank#impact-ready';
 });
}
async function finishImpactSurvey(){
 if(impactState.submitting)return;
 const t=document.getElementById('impactNote');impactState.note=t?t.value.trim():'';
 impactState.submitting=true;impactState.error='';renderImpactStep();
 const response=new URLSearchParams();
 response.append(IMPACT_FORM_FIELDS.found,impactState.found);
 response.append(IMPACT_FORM_FIELDS.service,impactState.service);
 response.append(IMPACT_FORM_FIELDS.rating,String(impactState.rating));
 response.append(IMPACT_FORM_FIELDS.note,impactState.note);
 try{
   await submitImpactForm(response);
   impactState.submitting=false;impactState.step=4;renderImpactStep();
 }catch(error){
   impactState.submitting=false;
   impactState.error=tr('survey.error');
   renderImpactStep();
 }
}
document.getElementById('impactModal')?.addEventListener('click',e=>{if(e.target.id==='impactModal')closeImpactSurvey()});

/* translation-engine */
let siteLanguage='ar';
const AR_TRANSLATION_KEYS=window.I18N_ARABIC_KEY;
function translateText(input){
 const lead=input.match(/^\s*/)[0],trail=input.match(/\s*$/)[0],core=input.trim();
 if(!core)return input;
 const key=AR_TRANSLATION_KEYS[core];
 return lead+(key?tr(key):core)+trail;
}
function walkTranslate(root,lang){
 const keyedElements=root.querySelectorAll?[...root.querySelectorAll('[data-i18n]')]:[];
 if(root.matches?.('[data-i18n]'))keyedElements.unshift(root);
 keyedElements.forEach(el=>{
   const key=el.dataset.i18n;
   if(window.I18N_MESSAGES[key])el.textContent=window.I18N_MESSAGES[key][lang];
 });
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
 nodes.forEach(n=>{
   const p=n.parentElement; if(!p||['SCRIPT','STYLE','NOSCRIPT'].includes(p.tagName)) return;
   if(n.__arText===undefined) n.__arText=n.nodeValue;
   n.nodeValue=lang==='en'?translateText(n.__arText):n.__arText;
 });
 document.querySelectorAll('input[placeholder]').forEach(el=>{
   if(!el.dataset.arPlaceholder) el.dataset.arPlaceholder=el.getAttribute('placeholder')||'';
   const key=el.dataset.i18nPlaceholder||AR_TRANSLATION_KEYS[el.dataset.arPlaceholder];
   el.setAttribute('placeholder',lang==='en'&&key?tr(key):el.dataset.arPlaceholder);
 });
}
function setPageDirection(lang){
 const html=document.documentElement; html.lang=lang; html.dir=lang==='en'?'ltr':'rtl';
 document.body.style.direction=lang==='en'?'ltr':'rtl';
 const t=document.getElementById('languageToggleText'); if(t) t.textContent=lang==='en'?'العربية':'English';
 document.querySelectorAll('.journey-card,.cat,.list button').forEach(el=>el.style.textAlign=lang==='en'?'left':'right');
 try{localStorage.setItem('municipalityLanguage',lang)}catch(e){}
}
function applyLocalLanguage(lang){ setPageDirection(lang); walkTranslate(document.body,lang); }
function toggleSiteLanguage(){ siteLanguage=siteLanguage==='ar'?'en':'ar'; applyLocalLanguage(siteLanguage); }
const langObserver=new MutationObserver(muts=>{ if(siteLanguage==='en'){ muts.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1) walkTranslate(n,'en'); else if(n.nodeType===3 && n.parentElement){if(n.__arText===undefined)n.__arText=n.nodeValue;n.nodeValue=translateText(n.__arText)}})); }});
document.addEventListener('DOMContentLoaded',()=>{
 let saved='ar'; try{saved=localStorage.getItem('municipalityLanguage')||'ar'}catch(e){}
 siteLanguage=saved==='en'?'en':'ar'; applyLocalLanguage(siteLanguage); langObserver.observe(document.body,{childList:true,subtree:true});
});

/* kiosk-visits-and-universal-feedback */
(function(){
  /*
    احتساب المستفيدين على شاشة الكشك:
    - لا يُحتسب فتح الصفحة تلقائياً.
    - تبدأ جلسة مستفيد عند أول لمسة أو نقرة أو استخدام للوحة المفاتيح.
    - تنتهي الجلسة بعد 90 ثانية من عدم النشاط، ثم تعود الشاشة للرئيسية.
    - أول تفاعل بعد ذلك يُحتسب مستفيداً جديداً.
  */
  const TOTAL_KEY='alsuwaiqKioskBeneficiariesTotal';
  const DAILY_KEY='alsuwaiqKioskBeneficiariesDaily';
  const IDLE_MS=90000;
  let beneficiaryActive=false,idleTimer=null;
  const arabicNumber=n=>Number(n||0).toLocaleString('ar-OM');
  const localDateKey=()=>{
    const d=new Date(),y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');
    return `${y}-${m}-${day}`;
  };
  function readStats(){
    let total=Number(localStorage.getItem(TOTAL_KEY)||0),daily={};
    try{daily=JSON.parse(localStorage.getItem(DAILY_KEY)||'{}')||{}}catch(e){daily={}}
    return {total,daily};
  }
  function showStats(){
    try{
      const stats=readStats(),today=Number(stats.daily[localDateKey()]||0);
      const todayNode=document.getElementById('visitorToday'),totalNode=document.getElementById('visitorTotal');
      if(todayNode)todayNode.textContent=arabicNumber(today);
      if(totalNode)totalNode.textContent=arabicNumber(stats.total);
    }catch(e){}
  }
  function countBeneficiary(){
    try{
      const stats=readStats(),today=localDateKey();
      stats.total+=1;stats.daily[today]=Number(stats.daily[today]||0)+1;
      localStorage.setItem(TOTAL_KEY,String(stats.total));
      localStorage.setItem(DAILY_KEY,JSON.stringify(stats.daily));
      showStats();
    }catch(e){}
  }
  function finishBeneficiary(){
    beneficiaryActive=false;idleTimer=null;
    try{closeImpactSurvey()}catch(e){}
    try{closeLease()}catch(e){}
    try{goHome()}catch(e){window.scrollTo(0,0)}
    const welcome=document.getElementById('welcomeScreen');
    if(welcome)welcome.classList.remove('is-hidden');
    document.documentElement.classList.add('welcome-open');
  }
  function registerActivity(){
    if(!beneficiaryActive)return;
    clearTimeout(idleTimer);idleTimer=setTimeout(finishBeneficiary,IDLE_MS);
  }
  window.startKioskExperience=function(){
    if(!beneficiaryActive){beneficiaryActive=true;countBeneficiary()}
    const welcome=document.getElementById('welcomeScreen');
    if(welcome)welcome.classList.add('is-hidden');
    document.documentElement.classList.remove('welcome-open');
    clearTimeout(idleTimer);idleTimer=setTimeout(finishBeneficiary,IDLE_MS);
    window.scrollTo({top:0,behavior:'smooth'});
  };
  window.returnToWelcome=function(){finishBeneficiary()};
  window.toggleWelcomeLanguage=function(){
    toggleSiteLanguage();
    document.getElementById('welcomeKicker').textContent=tr('welcome.kicker');
    document.getElementById('welcomeTitle').textContent=tr('welcome.title');
    document.getElementById('welcomeText').textContent=tr('welcome.text');
    document.getElementById('welcomeStartText').textContent=tr('welcome.start');
    document.getElementById('welcomeHint').textContent=tr('welcome.hint');
    const languageLabel=document.getElementById('welcomeLanguageLabel');
    if(languageLabel)languageLabel.textContent=siteLanguage==='en'?'العربية':'English';
  };
  document.documentElement.classList.add('welcome-open');
  const headerTools=document.querySelector('header .tools');
  if(headerTools&&!document.getElementById('returnToWelcomeButton')){
    const returnButton=document.createElement('button');
    returnButton.id='returnToWelcomeButton';returnButton.type='button';returnButton.className='welcome-return-btn';
    returnButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5"/><path d="M9 20v-6h6v6"/></svg><span>العودة للواجهة</span>';
    returnButton.addEventListener('click',window.returnToWelcome);headerTools.appendChild(returnButton);
  }
  const scrollCue=document.createElement('button');
  scrollCue.id='touchScrollCue';scrollCue.type='button';scrollCue.className='touch-scroll-cue';
  scrollCue.setAttribute('aria-label','اسحب للأعلى لمشاهدة المزيد');
  scrollCue.innerHTML='<span>اسحب للأعلى لمشاهدة المزيد</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg><small>أو اضغط هنا</small>';
  document.body.appendChild(scrollCue);
  function updateScrollCue(){
    const welcome=document.getElementById('welcomeScreen');
    const pageIsOpen=welcome&&welcome.classList.contains('is-hidden');
    const hasMoreBelow=document.documentElement.scrollHeight>window.innerHeight+120;
    scrollCue.classList.toggle('show',Boolean(pageIsOpen&&hasMoreBelow&&window.scrollY<140));
  }
  scrollCue.addEventListener('click',()=>{
    const onHome=!home.classList.contains('hidden')&&!view.classList.contains('active');
    const target=onHome?(document.querySelector('#home .section-title')||document.querySelector('#home .journey')):null;
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
    else window.scrollBy({top:Math.round(window.innerHeight*.68),behavior:'smooth'});
  });
  window.addEventListener('scroll',updateScrollCue,{passive:true});
  new MutationObserver(updateScrollCue).observe(document.getElementById('welcomeScreen'),{attributes:true,attributeFilter:['class']});
  new MutationObserver(updateScrollCue).observe(home,{attributes:true,attributeFilter:['class']});
  new MutationObserver(()=>requestAnimationFrame(updateScrollCue)).observe(view,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});
  updateScrollCue();
  showStats();
  ['pointerdown','keydown'].forEach(eventName=>document.addEventListener(eventName,registerActivity,{capture:true,passive:true}));

  /* يضمن ظهور التقييم داخل كل تفاصيل خدمة، بما فيها الأنشطة الغذائية والصحية. */
  function addFeedbackToEveryService(root){
    (root||document).querySelectorAll('.detail').forEach(detail=>{
      if(detail.querySelector('.impact-btn'))return;
      const title=(detail.querySelector('.detail-top h3')||detail.querySelector('h3'));
      const serviceName=title?title.textContent.trim():'خدمة بلدية';
      const actions=document.createElement('div');
      actions.className='actions service-feedback-only';
      const button=document.createElement('button');
      button.className='impact-btn';
      button.type='button';
      button.textContent=(typeof siteLanguage!=='undefined'&&siteLanguage==='en')?'Rate Your Experience':'قيّم تجربتك — هل استفدت؟';
      button.addEventListener('click',()=>openImpactSurvey(serviceName));
      actions.appendChild(button);
      detail.appendChild(actions);
    });
  }
  addFeedbackToEveryService(document);
  const viewNode=document.getElementById('view');
  if(viewNode)new MutationObserver(()=>addFeedbackToEveryService(viewNode)).observe(viewNode,{childList:true,subtree:true});
  const leaseNode=document.getElementById('leaseContent');
  if(leaseNode)new MutationObserver(()=>addFeedbackToEveryService(leaseNode)).observe(leaseNode,{childList:true,subtree:true});
})();

/* permanent-form-qr-script */
const FORM_CONFIG={
    rodent:{title:'رسالة طلب مكافحة القوارض',file:'رسالة_طلب_مكافحة_القوارض.webp',url:'assets/forms/rodent-control-request.webp',alt:'رسالة طلب مكافحة القوارض',qr:'assets/qr/rodent-control-qr.png'},
    pesticide:{title:'استمارة رش مبيد حشري للمنازل',file:'استمارة_رش_مبيد_حشري_للمنازل.webp',url:'assets/forms/home-pesticide-request.webp',alt:'استمارة طلب رش مبيد حشري للمنازل فقط',qr:'assets/qr/home-pesticide-qr.png'},
    mobile:{title:'استمارة ترخيص مقهى متنقل',file:'استمارة_ترخيص_مقهى_متنقل.docx',url:'assets/forms/mobile-cafe-license.docx',preview:'assets/forms/mobile-cafe-request.webp',qr:'assets/qr/mobile-cafe-qr.png'}
};
function formUrl(id){return FORM_CONFIG[id].url}
function downloadDisplayedForm(id){
    const config=FORM_CONFIG[id];
    if(!config)return;
    if(id==='mobile'){downloadMobileForm();return;}
    const image=[...document.querySelectorAll('#view img')].find(img=>img.alt===config.alt);
    if(!image)return;
    const link=document.createElement('a');
    link.href=image.src;link.download=config.file;
    document.body.appendChild(link);link.click();link.remove();
}
function formShareCard(id){
    const config=FORM_CONFIG[id];
    return `<aside class="form-share-card" data-form-share="${id}"><span>الاستمارة عبر الهاتف</span><img src="${config.qr}" alt="باركود ${config.title}"><h3>امسح الباركود</h3><p>يفتح الباركود الاستمارة الصحيحة مباشرة على الهاتف.</p><a href="${formUrl(id)}" style="display:block;margin-top:14px;padding:12px;border:1px solid #b9d7cc;border-radius:12px;background:#edf6f2;color:#0a5c45;font-weight:900;text-decoration:none" target="_blank" rel="noopener">معاينة الاستمارة</a><button class="secondary" type="button" onclick="downloadDisplayedForm('${id}')">تحميل الاستمارة</button></aside>`;
}
function openDeepLinkedForm(){
    const id=new URLSearchParams(location.search).get('form');
    if(!FORM_CONFIG[id])return;
    const welcome=document.getElementById('welcomeScreen');
    if(welcome)welcome.classList.add('is-hidden');
    document.documentElement.classList.remove('welcome-open');
    if(id==='rodent')window.openRodentForm();
    if(id==='pesticide')window.openPesticideForm();
    if(id==='mobile')window.openMobile();
    window.scrollTo(0,0);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(openDeepLinkedForm,120),{once:true});
else setTimeout(openDeepLinkedForm,120);
window.addEventListener('pageshow',()=>setTimeout(openDeepLinkedForm,180));

/* base-11 */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
}
