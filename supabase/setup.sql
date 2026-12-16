-- MediBook academic demonstration data only; no patient records.
begin;

create table if not exists public.medibook_doctors (
  "id" integer primary key,
  "display_order" integer not null,
  "name" text not null,
  "specialization" text not null,
  "hospital" text not null,
  "location" text not null,
  "experience" text not null,
  "qualification" text not null,
  "rating" numeric not null,
  "consultationFee" integer not null,
  "hospitalPhone" text not null,
  "bio" text not null,
  "image" text not null,
  "address" text not null,
  "availableDays" text[] not null,
  "timeSlots" text[] not null
);

alter table public.medibook_doctors enable row level security;
revoke all privileges on table public.medibook_doctors from public, anon, authenticated;
grant select on table public.medibook_doctors to anon, authenticated;

drop policy if exists "Read demo doctors" on public.medibook_doctors;
create policy "Read demo doctors" on public.medibook_doctors
  for select to anon, authenticated using (true);

insert into public.medibook_doctors ("id", "display_order", "name", "specialization", "hospital", "location", "experience", "qualification", "rating", "consultationFee", "hospitalPhone", "bio", "image", "address", "availableDays", "timeSlots")
select "id", "display_order", "name", "specialization", "hospital", "location", "experience", "qualification", "rating", "consultationFee", "hospitalPhone", "bio", "image", "address", "availableDays", "timeSlots"
from jsonb_to_recordset($medibook$[
  {
    "id": 1,
    "name": "Dr. Aarav Sharma",
    "specialization": "Cardiologist",
    "hospital": "Apollo Hospital",
    "location": "Bannerghatta Road, Bengaluru",
    "experience": "14 Years",
    "qualification": "MBBS, MD (Cardiology)",
    "rating": 5,
    "consultationFee": 1200,
    "hospitalPhone": "+91-11-4567-8900",
    "bio": "Experienced cardiologist specializing in preventive heart care and minimally invasive procedures.",
    "image": "https://media.istockphoto.com/id/1298800629/photo/portrait-of-confident-male-doctor-looking-at-camera.jpg?b=1&s=612x612&w=0&k=20&c=JJKYjYFRtwNDGb4j-_uF6AD8qtMuZeREJSqD-QiQmNg=",
    "address": "Bannerghatta Road, Bengaluru - 560076",
    "availableDays": [
      "Monday",
      "Wednesday",
      "Friday"
    ],
    "timeSlots": [
      "09:00 AM - 10:00 AM",
      "11:00 AM - 12:00 PM",
      "03:00 PM - 04:00 PM"
    ],
    "display_order": 1
  },
  {
    "id": 2,
    "name": "Dr. Priya Nair",
    "specialization": "Neurologist",
    "hospital": "Fortis Hospital",
    "location": "Nagarbhavi, Bengaluru",
    "experience": "11 Years",
    "qualification": "MBBS, DM (Neurology)",
    "rating": 4.8,
    "consultationFee": 1500,
    "hospitalPhone": "+91-80-4567-2100",
    "bio": "Expert in stroke management and neurological disorders.",
    "image": "https://insider.wellnesshospitals.co.in/files/mamatha.png",
    "address": "Nagarbhavi, Bengaluru - 560072",
    "availableDays": [
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "timeSlots": [
      "10:00 AM - 11:00 AM",
      "01:00 PM - 02:00 PM",
      "04:00 PM - 05:00 PM"
    ],
    "display_order": 2
  },
  {
    "id": 3,
    "name": "Dr. Rohan Mehta",
    "specialization": "Orthopedic",
    "hospital": "Manipal Hospital",
    "location": "Old Airport Road, Bengaluru",
    "experience": "16 Years",
    "qualification": "MBBS, MS (Orthopedics)",
    "rating": 4.9,
    "consultationFee": 1100,
    "hospitalPhone": "+91-11-4789-1122",
    "bio": "Specialist in joint replacement and sports injuries.",
    "image": "https://insider.wellnesshospitals.co.in/files/Dr%20Devendharcb33b7.png",
    "address": "Old Airport Road, Bengaluru - 560017",
    "availableDays": [
      "Monday",
      "Thursday"
    ],
    "timeSlots": [
      "08:00 AM - 09:00 AM",
      "12:00 PM - 01:00 PM",
      "05:00 PM - 06:00 PM"
    ],
    "display_order": 3
  },
  {
    "id": 4,
    "name": "Dr. Ananya Kapoor",
    "specialization": "Gynecologist",
    "hospital": "Narayana Health",
    "location": "Electronic City, Bengaluru",
    "experience": "9 Years",
    "qualification": "MBBS, MD (Dermatology)",
    "rating": 4.7,
    "consultationFee": 900,
    "hospitalPhone": "+91-124-445-7788",
    "bio": "Treats skin, hair, and cosmetic dermatology cases.",
    "image": "https://insider.wellnesshospitals.co.in/files/prathyusha%20adavelli.png",
    "address": "Electronic City, Bengaluru - 560100",
    "availableDays": [
      "Wednesday",
      "Saturday"
    ],
    "timeSlots": [
      "11:00 AM - 12:00 PM",
      "02:00 PM - 03:00 PM",
      "06:00 PM - 07:00 PM"
    ],
    "display_order": 4
  },
  {
    "id": 5,
    "name": "Dr. Karnati Kumar",
    "specialization": "Pediatrician",
    "hospital": "Aster CMI Hospital",
    "location": "Hebbal, Bengaluru",
    "experience": "18 Years",
    "qualification": "MBBS, MD (Medicine)",
    "rating": 4.8,
    "consultationFee": 700,
    "hospitalPhone": "+91-11-2658-8500",
    "bio": "Provides comprehensive diagnosis and preventive care.",
    "image": "https://www.landmarkhospitals.net/jagadesh.png",
    "address": "Hebbal, Bengaluru - 560092",
    "availableDays": [
      "Tuesday",
      "Friday"
    ],
    "timeSlots": [
      "09:00 AM - 10:00 AM",
      "11:00 AM - 12:00 PM",
      "03:00 PM - 04:00 PM"
    ],
    "display_order": 5
  },
  {
    "id": 6,
    "name": "Dr. Sinduja Anala",
    "specialization": "General Physician",
    "hospital": "Columbia Asia Hospital",
    "location": "Whitefield, Bengaluru",
    "experience": "10 Years",
    "qualification": "MBBS, MD (Pediatrics)",
    "rating": 4.9,
    "consultationFee": 850,
    "hospitalPhone": "+91-141-456-9922",
    "bio": "Dedicated to child healthcare and vaccination programs.",
    "image": "https://insider.wellnesshospitals.co.in/files/sindhuja%20anala.png",
    "address": "Whitefield, Bengaluru - 560066",
    "availableDays": [
      "Monday",
      "Wednesday",
      "Friday"
    ],
    "timeSlots": [
      "10:00 AM - 11:00 AM",
      "01:00 PM - 02:00 PM",
      "04:00 PM - 05:00 PM"
    ],
    "display_order": 6
  },
  {
    "id": 7,
    "name": "Dr. Karan Malhotra",
    "specialization": "Psychiatrist",
    "hospital": "Cloudnine Hospital",
    "location": "Malleshwaram, Bengaluru",
    "experience": "13 Years",
    "qualification": "MBBS, MS (ENT)",
    "rating": 4.6,
    "consultationFee": 800,
    "hospitalPhone": "+91-33-3344-1122",
    "bio": "Experienced in sinus surgery and hearing disorders.",
    "image": "https://insider.wellnesshospitals.co.in/files/dr.chaitanya.png",
    "address": "Malleshwaram, Bengaluru - 560003",
    "availableDays": [
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "timeSlots": [
      "08:00 AM - 09:00 AM",
      "12:00 PM - 01:00 PM",
      "05:00 PM - 06:00 PM"
    ],
    "display_order": 7
  },
  {
    "id": 8,
    "name": "Dr. Sneha Joshi",
    "specialization": "Cardiologist",
    "hospital": "Apollo Hospital",
    "location": "Bannerghatta Road, Bengaluru",
    "experience": "15 Years",
    "qualification": "MBBS, MS (Gynecology)",
    "rating": 4.9,
    "consultationFee": 1300,
    "hospitalPhone": "+91-20-4433-7788",
    "bio": "Specialist in women's health and maternity care.",
    "image": "/doc8.png",
    "address": "Bannerghatta Road, Bengaluru - 560076",
    "availableDays": [
      "Monday",
      "Thursday"
    ],
    "timeSlots": [
      "11:00 AM - 12:00 PM",
      "02:00 PM - 03:00 PM",
      "06:00 PM - 07:00 PM"
    ],
    "display_order": 8
  },
  {
    "id": 9,
    "name": "Dr. Aditya Rao",
    "specialization": "Neurologist",
    "hospital": "Fortis Hospital",
    "location": "Nagarbhavi, Bengaluru",
    "experience": "12 Years",
    "qualification": "MBBS, MD (Psychiatry)",
    "rating": 4.8,
    "consultationFee": 1200,
    "hospitalPhone": "+91-22-4478-6655",
    "bio": "Focuses on anxiety, depression, and behavioral therapy.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHNou2o1WG_mGVKFVRwvVoZEJLHXM7DREgCtDp1jYQMQ&s",
    "address": "Nagarbhavi, Bengaluru - 560072",
    "availableDays": [
      "Wednesday",
      "Saturday"
    ],
    "timeSlots": [
      "09:00 AM - 10:00 AM",
      "11:00 AM - 12:00 PM",
      "03:00 PM - 04:00 PM"
    ],
    "display_order": 9
  },
  {
    "id": 10,
    "name": "Dr. Ishita Chawla",
    "specialization": "Orthopedic",
    "hospital": "Manipal Hospital",
    "location": "Old Airport Road, Bengaluru",
    "experience": "11 Years",
    "qualification": "MBBS, MS (Ophthalmology)",
    "rating": 4.7,
    "consultationFee": 950,
    "hospitalPhone": "+91-79-4012-1122",
    "bio": "Expert in cataract and LASIK surgeries.",
    "image": "https://insider.wellnesshospitals.co.in/files/dr.korem%20anusha.png",
    "address": "Old Airport Road, Bengaluru - 560017",
    "availableDays": [
      "Tuesday",
      "Friday"
    ],
    "timeSlots": [
      "10:00 AM - 11:00 AM",
      "01:00 PM - 02:00 PM",
      "04:00 PM - 05:00 PM"
    ],
    "display_order": 10
  },
  {
    "id": 12,
    "name": "Dr. Meera Iyer",
    "specialization": "Gynecologist",
    "hospital": "Narayana Health",
    "location": "Electronic City, Bengaluru",
    "experience": "17 Years",
    "qualification": "MBBS, DM (Neurology)",
    "rating": 4.9,
    "consultationFee": 1600,
    "hospitalPhone": "+91-44-2829-3333",
    "bio": "Treats epilepsy, Parkinson's disease, and migraine disorders.",
    "image": "https://drupal-cdn-hfaeddcdbng5hfbg.a01.azurefd.net/sites/default/files/styles/doctor_card/public/2026-02/dr-subhashini-prabhakar.jpg.webp?itok=LMaRYUJc",
    "address": "Electronic City, Bengaluru - 560100",
    "availableDays": [
      "Monday",
      "Wednesday",
      "Friday"
    ],
    "timeSlots": [
      "08:00 AM - 09:00 AM",
      "12:00 PM - 01:00 PM",
      "05:00 PM - 06:00 PM"
    ],
    "display_order": 11
  },
  {
    "id": 13,
    "name": "Dr. Premanand Gupta",
    "specialization": "Pediatrician",
    "hospital": "Aster CMI Hospital",
    "location": "Hebbal, Bengaluru",
    "experience": "14 Years",
    "qualification": "MBBS, MS (Orethopedics Surgery)",
    "rating": 4.8,
    "consultationFee": 1000,
    "hospitalPhone": "+91-20-6645-5100",
    "bio": "Experienced in Orethopedics and minimally invasive surgeries.",
    "image": "https://drupal-cdn-hfaeddcdbng5hfbg.a01.azurefd.net/sites/default/files/styles/doctor_card/public/2026-02/dr-p-l-dhingra_0.jpg.webp?itok=Yq3tg__7",
    "address": "Hebbal, Bengaluru - 560092",
    "availableDays": [
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "timeSlots": [
      "11:00 AM - 12:00 PM",
      "02:00 PM - 03:00 PM",
      "06:00 PM - 07:00 PM"
    ],
    "display_order": 12
  },
  {
    "id": 14,
    "name": "Dr. Kavya Reddy",
    "specialization": "General Physician",
    "hospital": "Columbia Asia Hospital",
    "location": "Whitefield, Bengaluru",
    "experience": "8 Years",
    "qualification": "MBBS, MD (Dermatology)",
    "rating": 4.7,
    "consultationFee": 900,
    "hospitalPhone": "+91-40-4567-3322",
    "bio": "Expert in acne treatment, pigmentation and cosmetic dermatology.",
    "image": "https://www.kanishkhospital.com/wp-content/uploads/2025/12/10.png",
    "address": "Whitefield, Bengaluru - 560066",
    "availableDays": [
      "Monday",
      "Thursday"
    ],
    "timeSlots": [
      "09:00 AM - 10:00 AM",
      "11:00 AM - 12:00 PM",
      "03:00 PM - 04:00 PM"
    ],
    "display_order": 13
  },
  {
    "id": 15,
    "name": "Dr. Arjun Patel",
    "specialization": "Psychiatrist",
    "hospital": "Cloudnine Hospital",
    "location": "Malleshwaram, Bengaluru",
    "experience": "13 Years",
    "qualification": "MBBS, MS (Orthopedics)",
    "rating": 4.8,
    "consultationFee": 1200,
    "hospitalPhone": "+91-172-567-7788",
    "bio": "Specializes in trauma surgery and sports injuries.",
    "image": "https://cms.renovahospitals.com/storage/doctors/small/jeuFNCVF8jc7zfceEzyw03nPOXHPSmtHVYXpomiY.jpg",
    "address": "Malleshwaram, Bengaluru - 560003",
    "availableDays": [
      "Wednesday",
      "Saturday"
    ],
    "timeSlots": [
      "10:00 AM - 11:00 AM",
      "01:00 PM - 02:00 PM",
      "04:00 PM - 05:00 PM"
    ],
    "display_order": 14
  },
  {
    "id": 16,
    "name": "Dr. Pooja Sharma",
    "specialization": "Cardiologist",
    "hospital": "Apollo Hospital",
    "location": "Bannerghatta Road, Bengaluru",
    "experience": "12 Years",
    "qualification": "MBBS, MS (OBG)",
    "rating": 4.9,
    "consultationFee": 1400,
    "hospitalPhone": "+91-80-4422-8899",
    "bio": "Dedicated to maternity care and women's wellness.",
    "image": "https://drupal-cdn-hfaeddcdbng5hfbg.a01.azurefd.net/sites/default/files/styles/doctor_card/public/2026-05/dr-meghna-pawar.jpg.webp?itok=vWcbwUoq",
    "address": "Bannerghatta Road, Bengaluru - 560076",
    "availableDays": [
      "Tuesday",
      "Friday"
    ],
    "timeSlots": [
      "08:00 AM - 09:00 AM",
      "12:00 PM - 01:00 PM",
      "05:00 PM - 06:00 PM"
    ],
    "display_order": 15
  },
  {
    "id": 17,
    "name": "Dr. Nikhil Gupta",
    "specialization": "Neurologist",
    "hospital": "Fortis Hospital",
    "location": "Nagarbhavi, Bengaluru",
    "experience": "10 Years",
    "qualification": "MBBS, MS (ENT)",
    "rating": 4.6,
    "consultationFee": 850,
    "hospitalPhone": "+91-124-667-3344",
    "bio": "Treats hearing disorders and advanced sinus problems.",
    "image": "https://static.vecteezy.com/system/resources/thumbnails/028/287/384/small/a-mature-indian-male-doctor-on-a-white-background-ai-generated-photo.jpg",
    "address": "Nagarbhavi, Bengaluru - 560072",
    "availableDays": [
      "Monday",
      "Wednesday",
      "Friday"
    ],
    "timeSlots": [
      "11:00 AM - 12:00 PM",
      "02:00 PM - 03:00 PM",
      "06:00 PM - 07:00 PM"
    ],
    "display_order": 16
  },
  {
    "id": 18,
    "name": "Dr. Riya Deshmukh",
    "specialization": "Orthopedic",
    "hospital": "Manipal Hospital",
    "location": "Old Airport Road, Bengaluru",
    "experience": "9 Years",
    "qualification": "MBBS, MD (Pediatrics)",
    "rating": 4.8,
    "consultationFee": 800,
    "hospitalPhone": "+91-40-6678-4411",
    "bio": "Focuses on child nutrition and preventive healthcare.",
    "image": "https://insider.wellnesshospitals.co.in/files/dr.Usha.png",
    "address": "Old Airport Road, Bengaluru - 560017",
    "availableDays": [
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "timeSlots": [
      "09:00 AM - 10:00 AM",
      "11:00 AM - 12:00 PM",
      "03:00 PM - 04:00 PM"
    ],
    "display_order": 17
  },
  {
    "id": 19,
    "name": "Dr. Manish Saxena",
    "specialization": "Gynecologist",
    "hospital": "Narayana Health",
    "location": "Electronic City, Bengaluru",
    "experience": "17 Years",
    "qualification": "MBBS, MD (Medicine)",
    "rating": 4.8,
    "consultationFee": 700,
    "hospitalPhone": "+91-11-4566-7788",
    "bio": "Experienced physician with expertise in chronic disease management.",
    "image": "https://drupal-cdn-hfaeddcdbng5hfbg.a01.azurefd.net/sites/default/files/styles/doctor_card/public/2026-06/dr-abhay-bhagwat_0.jpg.webp?itok=Isie518w",
    "address": "Electronic City, Bengaluru - 560100",
    "availableDays": [
      "Monday",
      "Thursday"
    ],
    "timeSlots": [
      "10:00 AM - 11:00 AM",
      "01:00 PM - 02:00 PM",
      "04:00 PM - 05:00 PM"
    ],
    "display_order": 18
  },
  {
    "id": 20,
    "name": "Dr. Tanvi Bhatia",
    "specialization": "Pediatrician",
    "hospital": "Aster CMI Hospital",
    "location": "Hebbal, Bengaluru",
    "experience": "15 Years",
    "qualification": "MBBS, DM (Cardiology)",
    "rating": 4.9,
    "consultationFee": 1500,
    "hospitalPhone": "+91-80-4455-9900",
    "bio": "Specialist in angioplasty and preventive cardiology.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcRrlDECVm6Y7AimOvCyjF_Omdxeh0a8_uwX8e9bw58w&s",
    "address": "Hebbal, Bengaluru - 560092",
    "availableDays": [
      "Wednesday",
      "Saturday"
    ],
    "timeSlots": [
      "08:00 AM - 09:00 AM",
      "12:00 PM - 01:00 PM",
      "05:00 PM - 06:00 PM"
    ],
    "display_order": 19
  },
  {
    "id": 21,
    "name": "Dr. Saurabh Khanna",
    "specialization": "General Physician",
    "hospital": "Columbia Asia Hospital",
    "location": "Whitefield, Bengaluru",
    "experience": "18 Years",
    "qualification": "MBBS, DM (Neurology)",
    "rating": 4.9,
    "consultationFee": 1700,
    "hospitalPhone": "+91-44-5566-2233",
    "bio": "Treats epilepsy, stroke and neurodegenerative disorders.",
    "image": "https://insider.wellnesshospitals.co.in/files/Dr.%20Gadde%20Harsha%20Vardhan%20.png",
    "address": "Whitefield, Bengaluru - 560066",
    "availableDays": [
      "Tuesday",
      "Friday"
    ],
    "timeSlots": [
      "11:00 AM - 12:00 PM",
      "02:00 PM - 03:00 PM",
      "06:00 PM - 07:00 PM"
    ],
    "display_order": 20
  },
  {
    "id": 22,
    "name": "Dr. Pramod Talwar",
    "specialization": "Psychiatrist",
    "hospital": "Cloudnine Hospital",
    "location": "Malleshwaram, Bengaluru",
    "experience": "11 Years",
    "qualification": "MBBS, MS (Ophthalmology)",
    "rating": 4.7,
    "consultationFee": 950,
    "hospitalPhone": "+91-79-4455-6677",
    "bio": "Expert in cataract surgery and retinal disorders.",
    "image": "https://www.st-thomashospital.com/assets/uploads/doctors/doctor-1602187274.jpeg",
    "address": "Malleshwaram, Bengaluru - 560003",
    "availableDays": [
      "Monday",
      "Wednesday",
      "Friday"
    ],
    "timeSlots": [
      "09:00 AM - 10:00 AM",
      "11:00 AM - 12:00 PM",
      "03:00 PM - 04:00 PM"
    ],
    "display_order": 21
  },
  {
    "id": 23,
    "name": "Dr. Aakriti Verma",
    "specialization": "Cardiologist",
    "hospital": "Apollo Hospital",
    "location": "Bannerghatta Road, Bengaluru",
    "experience": "19 Years",
    "qualification": "MBBS, MS (General Surgery)",
    "rating": 4.9,
    "consultationFee": 1300,
    "hospitalPhone": "+91-11-2658-9900",
    "bio": "Experienced in laparoscopic and emergency surgeries.",
    "image": "https://insider.wellnesshospitals.co.in/files/kanjula%20sirisha%20mahi.png",
    "address": "Bannerghatta Road, Bengaluru - 560076",
    "availableDays": [
      "Tuesday",
      "Thursday",
      "Saturday"
    ],
    "timeSlots": [
      "10:00 AM - 11:00 AM",
      "01:00 PM - 02:00 PM",
      "04:00 PM - 05:00 PM"
    ],
    "display_order": 22
  },
  {
    "id": 24,
    "name": "Dr. Samarth Saxena",
    "specialization": "Neurologist",
    "hospital": "Fortis Hospital",
    "location": "Nagarbhavi, Bengaluru",
    "experience": "10 Years",
    "qualification": "MBBS, MD (Psychiatry)",
    "rating": 4.8,
    "consultationFee": 1100,
    "hospitalPhone": "+91-141-4567-3344",
    "bio": "Focuses on anxiety, depression and behavioural therapy.",
    "image": "https://www.citizenshospitals.com/static/uploads/130789a4-764e-4ee3-88fe-68f9278452d6-1692966652977.png",
    "address": "Nagarbhavi, Bengaluru - 560072",
    "availableDays": [
      "Monday",
      "Thursday"
    ],
    "timeSlots": [
      "08:00 AM - 09:00 AM",
      "12:00 PM - 01:00 PM",
      "05:00 PM - 06:00 PM"
    ],
    "display_order": 23
  },
  {
    "id": 11,
    "name": "Dr. Harsh Vardhan",
    "specialization": "Orthopedic",
    "hospital": "Manipal Hospital",
    "location": "Old Airport Road, Bengaluru",
    "experience": "16 Years",
    "qualification": "MBBS, MCh (Urology)",
    "rating": 4.9,
    "consultationFee": 1450,
    "hospitalPhone": "+91-11-7788-4455",
    "bio": "Specialist in kidney stone treatment and minimally invasive urological surgeries.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvJ8nOj_jpzgew50h34aYxCFrkC7aM2a8W4AgzY6WB1G0LCBfz-6VS5dgF&s=10",
    "address": "Old Airport Road, Bengaluru - 560017",
    "availableDays": [
      "Wednesday",
      "Saturday"
    ],
    "timeSlots": [
      "11:00 AM - 12:00 PM",
      "02:00 PM - 03:00 PM",
      "06:00 PM - 07:00 PM"
    ],
    "display_order": 24
  }
]$medibook$::jsonb)
as records("id" integer, "display_order" integer, "name" text, "specialization" text, "hospital" text, "location" text, "experience" text, "qualification" text, "rating" numeric, "consultationFee" integer, "hospitalPhone" text, "bio" text, "image" text, "address" text, "availableDays" text[], "timeSlots" text[])
on conflict (id) do update set
  "display_order" = excluded."display_order",
  "name" = excluded."name",
  "specialization" = excluded."specialization",
  "hospital" = excluded."hospital",
  "location" = excluded."location",
  "experience" = excluded."experience",
  "qualification" = excluded."qualification",
  "rating" = excluded."rating",
  "consultationFee" = excluded."consultationFee",
  "hospitalPhone" = excluded."hospitalPhone",
  "bio" = excluded."bio",
  "image" = excluded."image",
  "address" = excluded."address",
  "availableDays" = excluded."availableDays",
  "timeSlots" = excluded."timeSlots";

commit;

select count(*) as doctor_count from public.medibook_doctors;
