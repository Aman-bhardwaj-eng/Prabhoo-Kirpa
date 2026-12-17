// =========================
// PATIENT SAVE
// =========================

const patientForm =
document.getElementById("patientForm");

if(patientForm){

patientForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const formData =
new FormData();

formData.append(
"name",
document.getElementById("name").value
);

formData.append(
"age",
document.getElementById("age").value
);

formData.append(
"gender",
document.getElementById("gender").value
);

formData.append(
"phone",
document.getElementById("phone").value
);

formData.append(
"address",
document.getElementById("address").value
);

formData.append(
"disease",
document.getElementById("disease").value
);

formData.append(
"referral_doctor",
document.getElementById("referralDoctor").value
);

formData.append(
"followup_date",
document.getElementById("followupDate").value
);

const photo =
document.getElementById("photo").files[0];

const xray =
document.getElementById("xray").files[0];

const report =
document.getElementById("report").files[0];

if(photo){
formData.append("photo",photo);
}

if(xray){
formData.append("xray",xray);
}

if(report){
formData.append("report",report);
}

try{

const response =
await fetch(
"http://localhost:5000/add-patient",
{
method:"POST",
body:formData
}
);

const data =
await response.json();

alert(
"Patient Saved\nID: "
+ data.patient_id
);

patientForm.reset();

loadPatients();

}catch(error){

console.log(error);

alert("Error Saving Patient");

}

});

}


// =========================
// LOAD PATIENTS
// =========================

async function loadPatients(){

const table =
document.getElementById("patientTable");

if(!table) return;

try{

const response =
await fetch(
"http://localhost:5000/patients"
);

const patients =
await response.json();

let html = `
<tr>

<th>ID</th>
<th>Name</th>
<th>Age</th>
<th>Phone</th>
<th>Disease</th>
<th>Referral</th>
<th>Photo</th>

</tr>
`;

patients.forEach(patient=>{

html += `
<tr>

<td>${patient.patient_id}</td>

<td>${patient.name}</td>

<td>${patient.age}</td>

<td>${patient.phone}</td>

<td>${patient.disease}</td>

<td>${patient.referral_doctor}</td>

<td>

${patient.photo ?

`<img
src="/uploads/${patient.photo}"
width="70">`

:

'No Photo'

}

</td>

</tr>
`;

});

table.innerHTML = html;

}catch(error){

console.log(error);

}

}

loadPatients();


// =========================
// REFERRAL DOCTOR SAVE
// =========================

const referralForm =
document.getElementById("referralForm");

if(referralForm){

referralForm.addEventListener(

"submit",

async function(e){

e.preventDefault();

const doctor_name =
document.getElementById(
"doctorName"
).value;

const phone =
document.getElementById(
"doctorPhone"
).value;

const speciality =
document.getElementById(
"speciality"
).value;

const address =
document.getElementById(
"doctorAddress"
).value;

const remarks =
document.getElementById(
"remarks"
).value;

const response =
await fetch(

"http://localhost:5000/referral-doctor",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

doctor_name,
phone,
speciality,
address,
remarks

})

}

);

const data =
await response.text();

alert(data);

referralForm.reset();

});

}


// =========================
// FEEDBACK SAVE
// =========================

const feedbackForm =
document.getElementById(
"feedbackForm"
);

if(feedbackForm){

feedbackForm.addEventListener(

"submit",

async function(e){

e.preventDefault();

const patient_name =
document.getElementById(
"feedbackPatient"
).value;

const rating =
document.getElementById(
"rating"
).value;

const comments =
document.getElementById(
"comments"
).value;

const response =
await fetch(

"http://localhost:5000/feedback",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

patient_name,
rating,
comments

})

}

);

const data =
await response.text();

alert(data);

feedbackForm.reset();

});

} 

/* ===========================
   APPOINTMENT SAVE
=========================== */

const appointmentForm =
document.getElementById("appointmentForm");

/* ===========================
   SAVE APPOINTMENT
=========================== */

if (appointmentForm) {

appointmentForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const uhid =
document.getElementById("uhid").value;

const patient_name =
document.getElementById("patient_name").value;

const phone =
document.getElementById("phone").value;

const doctor_name =
document.getElementById("doctor_name").value;

const patient_type =
document.getElementById("patient_type").value;

const consultation_fee =
document.getElementById("consultation_fee").value;

const appointment_date =
document.getElementById("appointment_date").value;

const appointment_time =
document.getElementById("appointment_time").value;

const referred_by =
document.getElementById("referred_by").value;

const complaint =
document.getElementById("complaint").value;

try{

const response =
await fetch(
"http://localhost:5000/appointment",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

uhid,
patient_name,
phone,
doctor_name,
patient_type,
consultation_fee,
appointment_date,
appointment_time,
referred_by,
complaint

})

}
);

const data =
await response.text();

alert(data);

appointmentForm.reset();

loadAppointments();

}catch(error){

console.log(error);

alert(
"Appointment Save Error"
);

}

});

}

/* ===========================
   LOAD APPOINTMENTS
=========================== */

async function loadAppointments(){

const table =
document.getElementById(
"appointmentTable"
);

if(!table) return;

try{

const response =
await fetch(
"http://localhost:5000/appointments"
);

const appointments =
await response.json();

let html = `

<tr>
<th>UHID</th>
<th>Patient</th>
<th>Phone</th>
<th>Doctor</th>
<th>Type</th>
<th>Fee</th>
<th>Date</th>
<th>Time</th>
<th>Referral</th>
<th>Status</th>
</tr>

`;

appointments.forEach(item=>{

html += `

<tr>

<td>${item.uhid || ""}</td>

<td>${item.patient_name || ""}</td>

<td>${item.phone || ""}</td>

<td>${item.doctor_name || ""}</td>

<td>${item.patient_type || ""}</td>

<td>₹${item.consultation_fee || 0}</td>

<td>${item.appointment_date || ""}</td>

<td>${item.appointment_time || ""}</td>

<td>${item.referred_by || ""}</td>

<td>${item.status || "Booked"}</td>

</tr>

`;

});

table.innerHTML = html;

}catch(error){

console.log(error);

}

}

loadAppointments();

/* ===========================
   DASHBOARD
=========================== */

async function loadDashboard(){

try{

const patients =
await fetch(
"http://localhost:5000/patients"
);

const patientData =
await patients.json();

const appointments =
await fetch(
"http://localhost:5000/appointments"
);

const appointmentData =
await appointments.json();

if(document.getElementById("totalPatients"))
document.getElementById("totalPatients").innerText =
patientData.length;

if(document.getElementById("totalAppointments"))
document.getElementById("totalAppointments").innerText =
appointmentData.length;

}catch(error){

console.log(error);

}

}

loadDashboard();

/* ===========================
   LOAD FOLLOWUPS
=========================== */

async function loadFollowups(){

const table =
document.getElementById(
"followupTable"
);

if(!table) return;

try{

const response =
await fetch(
"http://localhost:5000/followups"
);

const followups =
await response.json();

let html = `

<tr>

<th>Patient ID</th>

<th>Patient Name</th>

<th>Followup Date</th>

<th>Status</th>

</tr>

`;

followups.forEach(item=>{

html += `

<tr>

<td>${item.patient_id}</td>

<td>${item.patient_name}</td>

<td>${item.followup_date}</td>

<td>${item.status}</td>

</tr>

`;

});

table.innerHTML = html;

}catch(error){

console.log(error);

}

}

loadFollowups();

/* ===========================
   BILLING
=========================== */

const billingForm =
document.getElementById("billingForm");

if(billingForm){

billingForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const data = {

patient_name:
document.getElementById("patient_name").value,

guardian_name:
document.getElementById("guardian_name").value,

address:
document.getElementById("address").value,

cr_no:
document.getElementById("cr_no").value,

diagnosis:
document.getElementById("diagnosis").value,

bill_date:
document.getElementById("bill_date").value,

room_charges:
document.getElementById("room_charges").value,

icu_charges:
document.getElementById("icu_charges").value,

nursery_charges:
document.getElementById("nursery_charges").value,

nursing_charges:
document.getElementById("nursing_charges").value,

resident_doctor_fee:
document.getElementById("resident_doctor_fee").value,

operation_charges:
document.getElementById("operation_charges").value,

ot_lr_charges:
document.getElementById("ot_lr_charges").value,

monitoring_charges:
document.getElementById("monitoring_charges").value,

anaesthesia_fee:
document.getElementById("anaesthesia_fee").value,

laboratory_fee:
document.getElementById("laboratory_fee").value,

consultant_fee:
document.getElementById("consultant_fee").value,

blood_transfusion:
document.getElementById("blood_transfusion").value,

plaster_charges:
document.getElementById("plaster_charges").value,

pop_cast_charges:
document.getElementById("pop_cast_charges").value,

iv_infusion:
document.getElementById("iv_infusion").value,

injections:
document.getElementById("injections").value,

dressing:
document.getElementById("dressing").value,

xray_charges:
document.getElementById("xray_charges").value,

oxygen_charges:
document.getElementById("oxygen_charges").value,

medicine_charges:
document.getElementById("medicine_charges").value,

ecg_charges:
document.getElementById("ecg_charges").value,

miscellaneous:
document.getElementById("miscellaneous").value,

discount_percent:
document.getElementById("discount_percent").value,

gst_percent:
document.getElementById("gst_percent").value,

advance_payment:
document.getElementById("advance_payment").value,

total_amount:
document.getElementById("totalAmount").innerText,

final_amount:
document.getElementById("finalAmount").innerText,

balance_amount:
document.getElementById("balanceAmount").innerText,

payment_status:
document.getElementById("payment_status").value

};


const response=
await fetch(
"http://localhost:5000/billing",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
}
);

alert(await response.text());

billingForm.reset();

loadBilling();

});

}

async function loadBilling(){

const table=
document.getElementById("billingTable");

if(!table) return;

const response=
await fetch(
"http://localhost:5000/billing"
);

const bills=
await response.json();

let html=`
<tr>
<th>Patient</th>
<th>Total</th>
<th>Status</th>
</tr>
`;

bills.forEach(bill=>{

html+=`
<tr>
<td>${bill.patient_name}</td>
<td>₹${bill.total_amount}</td>
<td>${bill.payment_status}</td>
</tr>
`;

});

table.innerHTML=html;

}

loadBilling();


/* ===========================
   PSO SAVE
=========================== */

const psoForm =
document.getElementById(
"psoForm"
);

if(psoForm){

psoForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const data={

pso_name:
document.getElementById(
"pso_name"
).value,

doctor_name:
document.getElementById(
"doctor_name"
).value,

phone:
document.getElementById(
"phone"
).value,

address:
document.getElementById(
"address"
).value,

visit_date:
document.getElementById(
"visit_date"
).value,

feedback:
document.getElementById(
"feedback"
).value,

referral_sent:
document.getElementById(
"referral_sent"
).value

};

const response=
await fetch(
"http://localhost:5000/pso-visit",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
}
);

alert(
await response.text()
);

psoForm.reset();

loadPsoVisits();

});

}


/* ===========================
   LOAD PSO VISITS
=========================== */

async function loadPsoVisits(){

const table=
document.getElementById(
"psoTable"
);

if(!table) return;

const response=
await fetch(
"http://localhost:5000/pso-visits"
);

const visits=
await response.json();

let html=`

<tr>

<th>PSO</th>

<th>Doctor</th>

<th>Phone</th>

<th>Visit Date</th>

<th>Referrals</th>

<th>Feedback</th>

</tr>

`;

visits.forEach(item=>{

html+=`

<tr>

<td>${item.pso_name}</td>

<td>${item.doctor_name}</td>

<td>${item.phone}</td>

<td>${item.visit_date}</td>

<td>${item.referral_sent}</td>

<td>${item.feedback}</td>

</tr>

`;

});

table.innerHTML=html;

}

loadPsoVisits();

async function loadTimeline(){

const patientId =
document.getElementById(
"patientId"
).value;

const res =
await fetch(
`http://localhost:5000/patient-timeline/${patientId}`
);

const data =
await res.json();

let html = '';

data.forEach(item=>{

html += `

<div class="item">

<div class="date">

${item.date}

</div>

<h3>

${item.type}

</h3>

<p>

${item.details}

</p>

</div>

`;

});

document.getElementById(
"timeline"
).innerHTML = html;

}

/* ===========================
   IPD ADMISSION
=========================== */

const ipdForm =
document.getElementById("ipdForm");

if(ipdForm){

ipdForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const data = {

ipd_no:
document.getElementById("ipd_no").value,

uhid:
document.getElementById("uhid").value,

patient_name:
document.getElementById("patient_name").value,

admission_date:
document.getElementById("admission_date").value,

ward:
document.getElementById("ward").value,

room_no:
document.getElementById("room_no").value,

bed_no:
document.getElementById("bed_no").value,

doctor_name:
document.getElementById("doctor_name").value,

diagnosis:
document.getElementById("diagnosis").value,

attendant_name:
document.getElementById("attendant_name").value,

attendant_mobile:
document.getElementById("attendant_mobile").value,

admission_status:
document.getElementById("admission_status").value,

remarks:
document.getElementById("remarks").value

};

try{

const response =
await fetch(
"http://localhost:5000/add-ipd",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

}
);

const result =
await response.text();

alert(result);

ipdForm.reset();

loadIPD();

}catch(error){

console.log(error);

alert("IPD Save Error");

}

});

}

/* ===========================
   LOAD IPD
=========================== */

async function loadIPD(){

const table =
document.getElementById(
"ipdTable"
);

if(!table) return;

try{

const response =
await fetch(
"http://localhost:5000/ipd-list"
);

const data =
await response.json();

let html = `

<tr>
<th>IPD No</th>
<th>UHID</th>
<th>Patient</th>
<th>Ward</th>
<th>Room</th>
<th>Bed</th>
<th>Doctor</th>
<th>Admission Date</th>
<th>Status</th>
</tr>

`;

data.forEach(item=>{

html += `

<tr>

<td>${item.ipd_no}</td>

<td>${item.uhid}</td>

<td>${item.patient_name}</td>

<td>${item.ward}</td>

<td>${item.room_no}</td>

<td>${item.bed_no}</td>

<td>${item.doctor_name}</td>

<td>${item.admission_date}</td>

<td>${item.admission_status}</td>

</tr>

`;

});

table.innerHTML = html;

}catch(error){

console.log(error);

}

}

loadIPD();

/* ===========================
   DISCHARGE MODULE
=========================== */

const dischargeForm =
document.getElementById("dischargeForm");

if(dischargeForm){

dischargeForm.addEventListener(
"submit",

async function(e){

e.preventDefault();

const data = {

uhid:
document.getElementById("uhid").value,

patient_name:
document.getElementById("patient_name").value,

admission_date:
document.getElementById("admission_date").value,

discharge_date:
document.getElementById("discharge_date").value,

doctor_name:
document.getElementById("doctor_name").value,

final_diagnosis:
document.getElementById("final_diagnosis").value,

treatment_given:
document.getElementById("treatment_given").value,

discharge_advice:
document.getElementById("discharge_advice").value,

condition_at_discharge:
document.getElementById("condition_at_discharge").value,

next_followup:
document.getElementById("next_followup").value

};

try{

const response =
await fetch(
"http://localhost:5000/add-discharge",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

}
);

const result =
await response.text();

alert(result);

dischargeForm.reset();

loadDischarge();

}catch(error){

console.log(error);

alert(
"Discharge Save Error"
);

}

});

}

/* ===========================
   LOAD DISCHARGE LIST
=========================== */

async function loadDischarge(){

const table =
document.getElementById(
"dischargeTable"
);

if(!table) return;

try{

const response =
await fetch(
"http://localhost:5000/discharge-list"
);

const data =
await response.json();

let html = `

<tr>

<th>UHID</th>

<th>Patient</th>

<th>Doctor</th>

<th>Admission</th>

<th>Discharge</th>

<th>Follow-Up</th>
<th>PDF</th>
</tr>

`;

data.forEach(item=>{

html += `

<tr>

<td>
${item.uhid}
</td>

<td>
${item.patient_name}
</td>

<td>
${item.doctor_name}
</td>

<td>
${item.admission_date}
</td>

<td>
${item.discharge_date}
</td>

<td>
${item.next_followup || '-'}
</td>
<td>
<button onclick="
window.open(
'http://localhost:5000/discharge-pdf/${item.id}'
)">
PDF
</button>
</td>

</tr>

`;

});

table.innerHTML = html;

}catch(error){

console.log(error);

}

}

loadDischarge();