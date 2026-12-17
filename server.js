const PDFDocument = require('pdfkit');
//const sendWhatsApp =require('./whatsapp');
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use(express.static(__dirname));
app.use('/uploads', express.static('uploads'));

/* ===========================
   MYSQL CONNECTION
=========================== */

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'clinic_db'
});

db.connect((err) => {

    if (err) {
        console.log(err);
    } else {
        console.log('MySQL Connected');
    }

});

/* ===========================
   MULTER SETUP
=========================== */

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }

});

const upload = multer({
    storage: storage
});

/* ===========================
   HOME PAGE
=========================== */

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

/* ===========================
   ADD PATIENT
=========================== */

app.post(
    '/add-patient',

    upload.fields([
        { name: 'photo', maxCount: 1 },
        { name: 'xray', maxCount: 1 },
        { name: 'report', maxCount: 1 }
    ]),

    (req, res) => {

        const {
            name,
            age,
            gender,
            phone,
            address,
            disease,
            referral_doctor,
            followup_date
        } = req.body;

        const patient_id =
            'PKT' +
            Math.floor(
                1000 + Math.random() * 9000
            );

        const photo =
            req.files?.photo
                ? req.files.photo[0].filename
                : '';

        const xray =
            req.files?.xray
                ? req.files.xray[0].filename
                : '';

        const report =
            req.files?.report
                ? req.files.report[0].filename
                : '';

        const sql = `
        INSERT INTO patients
        (
            patient_id,
            name,
            age,
            gender,
            phone,
            address,
            disease,
            referral_doctor,
            followup_date,
            photo,
            xray,
            report
        )
        VALUES(?,?,?,?,?,?,?,?,?,?,?,?)
        `;

        db.query(
            sql,
            [
                patient_id,
                name,
                age,
                gender,
                phone,
                address,
                disease,
                referral_doctor,
                followup_date,
                photo,
                xray,
                report
            ],
            (err, result) => {

                if (err) {
                    console.log(err);
                    res.status(500).send(err);
                } else {

                    res.send({
                        success: true,
                        patient_id: patient_id,
                        message: 'Patient Added Successfully'
                    });

                }

            }
        );

    }
);

/* ===========================
   GET ALL PATIENTS
=========================== */

app.get('/patients', (req, res) => {

    const sql =
        'SELECT * FROM patients ORDER BY id DESC';

    db.query(sql, (err, result) => {

        if (err) {
            res.status(500).send(err);
        } else {
            res.send(result);
        }

    });

});

/* ===========================
   SEARCH PATIENT
=========================== */

app.get('/search/:name', (req, res) => {

    const sql =
        'SELECT * FROM patients WHERE name LIKE ?';

    db.query(
        sql,
        [`%${req.params.name}%`],
        (err, result) => {

            if (err) {
                res.status(500).send(err);
            } else {
                res.send(result);
            }

        }
    );

});


/* ===========================
   REFERRAL DOCTOR
=========================== */

app.post('/referral-doctor', (req, res) => {

    const {
        doctor_name,
        phone,
        speciality,
        address,
        remarks
    } = req.body;

    const sql = `
    INSERT INTO referral_doctors
    (
        doctor_name,
        phone,
        address,
        speciality,
        remarks
    )
    VALUES(?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            doctor_name,
            phone,
            address,
            speciality,
            remarks
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                res.status(500).send(err);
            } else {
                res.send('Referral Doctor Added Successfully');
            }

        }
    );

});

app.get('/referral-doctors', (req, res) => {

    db.query(
        'SELECT * FROM referral_doctors ORDER BY id DESC',
        (err, result) => {

            if (err) {
                res.status(500).send(err);
            } else {
                res.send(result);
            }

        }
    );

});

/* ===========================
   FEEDBACK
=========================== */

app.post('/feedback', (req, res) => {

    const {
        patient_name,
        rating,
        comments
    } = req.body;

    const sql = `
    INSERT INTO feedback
    (
        patient_name,
        rating,
        comments
    )
    VALUES(?,?,?)
    `;

    db.query(
        sql,
        [
            patient_name,
            rating,
            comments
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                res.status(500).send(err);
            } else {
                res.send('Feedback Saved Successfully');
            }

        }
    );

});

app.get('/feedback', (req, res) => {

    db.query(
        'SELECT * FROM feedback ORDER BY id DESC',
        (err, result) => {

            if (err) {
                res.status(500).send(err);
            } else {
                res.send(result);
            }

        }
    );

});

/* ===========================
   FOLLOWUPS
=========================== */

app.post('/followup', (req, res) => {

    const {
        patient_id,
        patient_name,
        followup_date
    } = req.body;

    const sql = `
    INSERT INTO followups
    (
        patient_id,
        patient_name,
        followup_date
    )
    VALUES(?,?,?)
    `;

    db.query(
        sql,
        [
            patient_id,
            patient_name,
            followup_date
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                res.status(500).send(err);
            } else {
                res.send('Followup Added Successfully');
            }

        }
    );

});

app.get('/followups', (req, res) => {

    db.query(
        'SELECT * FROM followups ORDER BY id DESC',
        (err, result) => {

            if (err) {
                res.status(500).send(err);
            } else {
                res.send(result);
            }

        }
    );

});

/* ===========================
   APPOINTMENTS
=========================== */

app.post('/appointment', (req, res) => {

    const {
        patient_name,
        phone,
        appointment_date,
        appointment_time
    } = req.body;

    const sql = `
    INSERT INTO appointments
    (
        patient_name,
        phone,
        appointment_date,
        appointment_time
    )
    VALUES(?,?,?,?)
    `;

    db.query(
        sql,
        [
            patient_name,
            phone,
            appointment_date,
            appointment_time
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                res.status(500).send(err);
            } else {
                res.send('Appointment Booked Successfully');
            }

        }
    );

});

app.get('/appointments', (req, res) => {

    db.query(
        'SELECT * FROM appointments ORDER BY id DESC',
        (err, result) => {

            if (err) {
                res.status(500).send(err);
            } else {
                res.send(result);
            }

        }
    );

});

/* ===========================
   SERVER START
=========================== */
/* ===========================
   BILLING
=========================== */

app.post('/billing',(req,res)=>{

const{
patient_id,
patient_name,
consultation_fee,
xray_fee,
medicine_fee,
other_fee,
payment_status
}=req.body;

const total_amount=
Number(consultation_fee||0)+
Number(xray_fee||0)+
Number(medicine_fee||0)+
Number(other_fee||0);

const sql=`
INSERT INTO billing
(
patient_id,
patient_name,
consultation_fee,
xray_fee,
medicine_fee,
other_fee,
total_amount,
payment_status
)
VALUES(?,?,?,?,?,?,?,?)
`;

db.query(
sql,
[
patient_id,
patient_name,
consultation_fee,
xray_fee,
medicine_fee,
other_fee,
total_amount,
payment_status
],
(err,result)=>{

if(err){
res.status(500).send(err);
}else{
res.send('Bill Generated Successfully');
}

});

});

app.get('/billing',(req,res)=>{

db.query(
'SELECT * FROM billing ORDER BY id DESC',
(err,result)=>{

if(err){
res.status(500).send(err);
}else{
res.send(result);
}

});

});


/* ===========================
   PSO MANAGEMENT
=========================== */

app.post('/pso-visit',(req,res)=>{

const{
pso_name,
doctor_name,
phone,
address,
visit_date,
feedback,
referral_sent
}=req.body;

const sql=`
INSERT INTO pso_visits
(
pso_name,
doctor_name,
phone,
address,
visit_date,
feedback,
referral_sent
)
VALUES(?,?,?,?,?,?,?)
`;

db.query(
sql,
[
pso_name,
doctor_name,
phone,
address,
visit_date,
feedback,
referral_sent
],
(err,result)=>{

if(err){

console.log(err);
res.status(500).send(err);

}else{

res.send(
'PSO Visit Saved Successfully'
);

}

});

});

app.get('/pso-visits',(req,res)=>{

db.query(
'SELECT * FROM pso_visits ORDER BY id DESC',

(err,result)=>{

if(err){

res.status(500).send(err);

}else{

res.send(result);

}

});

});

app.post('/billing',(req,res)=>{

const data=req.body;

const bill_number=
'BILL-'+
new Date().getFullYear()+
'-'+
Date.now();

const sql=`
INSERT INTO billing
(
bill_number,
patient_name,
guardian_name,
address,
cr_no,
diagnosis,
bill_date,
room_charges,
icu_charges,
nursery_charges,
nursing_charges,
resident_doctor_fee,
operation_charges,
ot_lr_charges,
monitoring_charges,
anaesthesia_fee,
laboratory_fee,
consultant_fee,
blood_transfusion,
plaster_charges,
pop_cast_charges,
iv_infusion,
injections,
dressing,
xray_charges,
oxygen_charges,
medicine_charges,
ecg_charges,
miscellaneous,
total_amount,
discount_percent,
gst_percent,
advance_payment,
final_amount,
balance_amount,
payment_status
)
VALUES(
?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?
)
`;

db.query(sql,[

bill_number,
data.patient_name,
data.guardian_name,
data.address,
data.cr_no,
data.diagnosis,
data.bill_date,

data.room_charges,
data.icu_charges,
data.nursery_charges,
data.nursing_charges,
data.resident_doctor_fee,
data.operation_charges,
data.ot_lr_charges,
data.monitoring_charges,
data.anaesthesia_fee,
data.laboratory_fee,
data.consultant_fee,
data.blood_transfusion,
data.plaster_charges,
data.pop_cast_charges,
data.iv_infusion,
data.injections,
data.dressing,
data.xray_charges,
data.oxygen_charges,
data.medicine_charges,
data.ecg_charges,
data.miscellaneous,

data.total_amount,
data.discount_percent,
data.gst_percent,
data.advance_payment,
data.final_amount,
data.balance_amount,
data.payment_status

],(err,result)=>{

if(err){
console.log(err);
return res.status(500).send(err);
}

res.send({
success:true,
bill_number
});

});

});

app.get('/billing',(req,res)=>{

db.query(
'SELECT * FROM billing ORDER BY id DESC',
(err,result)=>{

if(err){
res.status(500).send(err);
}else{
res.send(result);
}

});

});

app.get(
'/patient-timeline/:patientId',

(req,res)=>{

const patientId =
req.params.patientId;

const sql = `

SELECT
'Visit' AS type,
created_at AS date,
disease AS details
FROM patients
WHERE patient_id=?

UNION ALL

SELECT
'Appointment',
appointment_date,
appointment_time
FROM appointments
WHERE patient_id=?

UNION ALL

SELECT
'Followup',
followup_date,
remarks
FROM followups
WHERE patient_id=?

UNION ALL

SELECT
'Bill',
bill_date,
final_amount
FROM billing
WHERE patient_id=?

ORDER BY date DESC

`;

db.query(
sql,
[
patientId,
patientId,
patientId,
patientId
],
(err,result)=>{

if(err){
res.status(500).send(err);
}
else{
res.send(result);
}

});

});

/* ===========================
   ADD IPD
=========================== */

app.post(
'/add-ipd',
(req,res)=>{

const {

ipd_no,
uhid,
patient_name,
admission_date,
ward,
room_no,
bed_no,
doctor_name,
diagnosis,
attendant_name,
attendant_mobile,
admission_status,
remarks

} = req.body;

const sql = `
INSERT INTO ipd
(
ipd_no,
uhid,
patient_name,
admission_date,
ward,
room_no,
bed_no,
doctor_name,
diagnosis,
attendant_name,
attendant_mobile,
admission_status,
remarks
)
VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
`;

db.query(
sql,
[
ipd_no,
uhid,
patient_name,
admission_date,
ward,
room_no,
bed_no,
doctor_name,
diagnosis,
attendant_name,
attendant_mobile,
admission_status,
remarks
],
(err,result)=>{

if(err){

console.log(err);
res.status(500).send(err);

}
else{

res.send(
"IPD Admission Saved"
);

}

});

});


/* ===========================
   ADD DISCHARGE
=========================== */

app.post(
'/add-discharge',
(req,res)=>{

const {

uhid,
patient_name,
admission_date,
discharge_date,
doctor_name,
final_diagnosis,
treatment_given,
discharge_advice,
condition_at_discharge,
next_followup

} = req.body;

const sql = `
INSERT INTO discharge
(
uhid,
patient_name,
admission_date,
discharge_date,
doctor_name,
final_diagnosis,
treatment_given,
discharge_advice,
condition_at_discharge,
next_followup
)
VALUES(?,?,?,?,?,?,?,?,?,?)
`;

db.query(
sql,
[
uhid,
patient_name,
admission_date,
discharge_date,
doctor_name,
final_diagnosis,
treatment_given,
discharge_advice,
condition_at_discharge,
next_followup
],
(err,result)=>{

if(err){

console.log(err);
res.status(500).send(err);

}
else{

res.send(
"Patient Discharged Successfully"
);

}

});

});


/* ===========================
   GET DISCHARGE LIST
=========================== */

app.get(
'/discharge-list',
(req,res)=>{

db.query(
'SELECT * FROM discharge ORDER BY id DESC',
(err,result)=>{

if(err){

res.status(500).send(err);

}
else{

res.send(result);

}

});

});

/* ===========================
   DISCHARGE PDF
=========================== */

app.get(
'/discharge-pdf/:id',
(req,res)=>{

const id = req.params.id;

db.query(
'SELECT * FROM discharge WHERE id=?',
[id],
(err,result)=>{

if(err || result.length===0){

return res.send(
'Discharge Record Not Found'
);

}

const data = result[0];

const doc = new PDFDocument();

res.setHeader(
'Content-Type',
'application/pdf'
);

res.setHeader(
'Content-Disposition',
`attachment; filename=Discharge_${data.uhid}.pdf`
);

doc.pipe(res);

doc.fontSize(20)
.text(
'Prabhoo Kirpa Trauma & Orthopedics Center',
{
align:'center'
}
);

doc.moveDown();

doc.fontSize(16)
.text('Discharge Summary');

doc.moveDown();

doc.fontSize(12);

doc.text(`UHID : ${data.uhid}`);

doc.text(`Patient Name : ${data.patient_name}`);

doc.text(`Doctor : ${data.doctor_name}`);

doc.text(`Admission Date : ${data.admission_date}`);

doc.text(`Discharge Date : ${data.discharge_date}`);

doc.moveDown();

doc.text(
`Final Diagnosis : ${data.final_diagnosis}`
);

doc.moveDown();

doc.text(
`Treatment Given : ${data.treatment_given}`
);

doc.moveDown();

doc.text(
`Discharge Advice : ${data.discharge_advice}`
);

doc.moveDown();

doc.text(
`Condition At Discharge : ${data.condition_at_discharge}`
);

doc.moveDown();

doc.text(
`Next Follow-up : ${data.next_followup}`
);

doc.moveDown(2);

doc.text(
'Dr. Gaurav Dev Sharma',
{
align:'right'
}
);

doc.text(
'Authorized Signature',
{
align:'right'
}
);

doc.end();

});

});

app.listen(5000, () => {

    console.log(
        'Server Running On Port 5000'
    );

});