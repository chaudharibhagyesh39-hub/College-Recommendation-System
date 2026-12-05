/* =========================================================
   CollegeFinder — browser-only FE + DSE cutoff matcher
   Separate official 2026–27 CAP Round I FE and DSE datasets.
   ========================================================= */
"use strict";

function cutoff(exam, branch, category, value, round = 1, year = 2024) {
  const metric = exam === "Diploma-DSY" ? "percentage" : "percentile";
  return { year, exam, branch, category, round, metric, value };
}

const FE_DIRECTORY_URL = "https://fe2026.mahacet.org/StaticPages/frmInstituteList?did=1884";
const FE_PORTAL_URL = "https://fe2026.mahacet.org/StaticPages/frmNews";
const DSE_PORTAL_URL = "https://dse2026.mahacet.org.in/";
const FEE_PORTAL_URL = "https://ay26-27.mahafraportal.org/";

// Official CET Cell FE CAP institute directory entries.
// Institute name, institute code, status and intake are from the 2026–27 FE directory.
// Branches, fees, official college URLs and cutoff values are deliberately null/empty
// until verified from an official course/fee/cutoff record.
const BASE_COLLEGES = [
  { id: "01002", instituteCode: "01002", name: "Government College of Engineering, Amravati", city: "Amravati", state: "Maharashtra", status: "Government, Autonomous", intake: 390, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "01012", instituteCode: "01012", name: "Government College of Engineering, Yavatmal", city: "Yavatmal", state: "Maharashtra", status: "Government", intake: 300, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "01101", instituteCode: "01101", name: "Shri Sant Gajanan Maharaj College of Engineering, Shegaon", city: "Shegaon", state: "Maharashtra", status: "Unaided, Autonomous", intake: 420, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "01105", instituteCode: "01105", name: "Prof. Ram Meghe Institute of Technology & Research, Amravati", city: "Amravati", state: "Maharashtra", status: "Unaided, Autonomous", intake: 900, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "02008", instituteCode: "02008", name: "Government College of Engineering, Chhatrapati Sambhajinagar", city: "Chhatrapati Sambhajinagar", state: "Maharashtra", status: "Government, Autonomous", intake: 360, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "02020", instituteCode: "02020", name: "Shri Guru Gobind Singhji Institute of Engineering and Technology, Nanded", city: "Nanded", state: "Maharashtra", status: "Government-aided, Autonomous", intake: 610, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "03012", instituteCode: "03012", name: "Veermata Jijabai Technological Institute (VJTI), Mumbai", city: "Mumbai", state: "Maharashtra", status: "Government-aided, Autonomous", intake: 540, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "03014", instituteCode: "03014", name: "Sardar Patel College of Engineering, Andheri", city: "Mumbai", state: "Maharashtra", status: "Government-aided, Autonomous", intake: 180, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "03036", instituteCode: "03036", name: "Institute of Chemical Technology, Matunga, Mumbai", city: "Mumbai", state: "Maharashtra", status: "Deemed University, Autonomous", intake: 209, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "04004", instituteCode: "04004", name: "Government College of Engineering, Chandrapur", city: "Chandrapur", state: "Maharashtra", status: "Government", intake: 330, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "04025", instituteCode: "04025", name: "Government College of Engineering, Nagpur", city: "Nagpur", state: "Maharashtra", status: "Government", intake: 300, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" },
  { id: "03139", instituteCode: "03139", name: "Vidyalankar Institute of Technology, Wadala, Mumbai", city: "Mumbai", state: "Maharashtra", status: "Unaided, Autonomous", intake: 720, branches: [], annualFee: null, hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null, feCutoffs: [], dseCutoffs: [], sourceUrl: FE_DIRECTORY_URL, sourceLabel: "Maharashtra CET Cell FE CAP directory", dseParticipation: "unverified" }
];

// Curated Maharashtra FE CAP shortlist (not an official CET Cell or NIRF ranking).
// All institute codes/names/status/intakes below are cross-checked against the
// 2026–27 CET Cell FE institute directory. The order is an editorial shortlist,
// informed by available public ranking signals and established engineering reputation;
// it is not a claim that every college has comparable published performance data.
const TOP_COLLEGE_DATA = [
  [1,"16006","COEP Technological University","Pune","University, Autonomous",1185],
  [2,"03012","Veermata Jijabai Technological Institute (VJTI), Matunga, Mumbai","Mumbai","Government-Aided, Autonomous",540],
  [3,"03036","Institute of Chemical Technology, Matunga, Mumbai","Mumbai","Deemed University, Autonomous",209],
  [4,"06271","Pune Institute of Computer Technology","Pune","Un-Aided, Autonomous",780],
  [5,"06273","Vishwakarma Institute of Technology, Bibwewadi, Pune","Pune","Un-Aided, Autonomous",3720],
  [6,"06007","Walchand College of Engineering, Sangli","Sangli","Government-Aided, Autonomous",720],
  [7,"03014","Sardar Patel College of Engineering, Andheri","Mumbai","Government-Aided, Autonomous",180],
  [8,"03215","Bhartiya Vidya Bhavan's Sardar Patel Institute of Technology, Andheri, Mumbai","Mumbai","Un-Aided, Autonomous",480],
  [9,"02020","Shri Guru Gobind Singhji Institute of Engineering and Technology, Nanded","Nanded","Government-Aided, Autonomous",610],
  [10,"04167","Yeshwantrao Chavan College of Engineering, Nagpur","Nagpur","Un-Aided, Autonomous",1740],
  [11,"06276","MKSSS's Cummins College of Engineering for Women, Pune","Pune","Un-Aided, Autonomous",600],
  [12,"05121","K. K. Wagh Institute of Engineering Education and Research, Nashik","Nashik","Un-Aided, Autonomous",1140],
  [13,"06175","Pimpri Chinchwad College of Engineering, Pune","Pune","Un-Aided, Autonomous",1050],
  [14,"03199","Shri Vile Parle Kelavani Mandal's Dwarkadas J. Sanghvi College of Engineering, Mumbai","Mumbai","Un-Aided, Autonomous, Linguistic Minority - Gujarati",1140],
  [15,"03182","Thadomal Shahani Engineering College, Bandra, Mumbai","Mumbai","Un-Aided, Linguistic Minority - Sindhi",540],
  [16,"03185","Vivekanand Education Society's Institute of Technology, Chembur, Mumbai","Mumbai","Un-Aided, Autonomous, Linguistic Minority - Sindhi",720],
  [17,"03184","Fr. Conceicao Rodrigues College of Engineering, Bandra, Mumbai","Mumbai","Un-Aided, Autonomous, Religious Minority - Christian",480],
  [18,"03209","K J Somaiya Institute of Technology","Mumbai","Un-Aided, Autonomous, Linguistic Minority - Gujarati",480],
  [19,"03176","Thakur College of Engineering and Technology, Kandivali, Mumbai","Mumbai","Un-Aided, Autonomous, Linguistic Minority - Hindi",1680],
  [20,"03139","Vidyalankar Institute of Technology, Wadala, Mumbai","Mumbai","Un-Aided, Autonomous",720],
  [21,"06282","All India Shri Shivaji Memorial Society's Institute of Information Technology, Pune","Pune","Un-Aided, Autonomous",780],
  [22,"06278","All India Shri Shivaji Memorial Society's College of Engineering, Pune","Pune","Un-Aided, Autonomous",840],
  [23,"06822","Pimpri Chinchwad Education Trust's Pimpri Chinchwad College of Engineering and Research, Ravet","Pune","Un-Aided, Autonomous",600],
  [24,"06146","MIT Academy of Engineering, Alandi, Pune","Pune","Un-Aided, Autonomous",1920],
  [25,"06214","K. E. Society's Rajarambapu Institute of Technology, Walwa, Sangli","Sangli","Un-Aided, Autonomous",990],
  [26,"06272","Dr. D. Y. Patil Pratishthan's D.Y. Patil College of Engineering, Akurdi, Pune","Pune","Un-Aided, Autonomous",1080],
  [27,"06207","Dr. D. Y. Patil Institute of Technology, Pimpri, Pune","Pune","Un-Aided",1110],
  [28,"06139","Progressive Education Society's Modern College of Engineering, Pune","Pune","Un-Aided, Autonomous",1020],
  [29,"06156","Marathwada Mitra Mandal's College of Engineering, Karvenagar, Pune","Pune","Un-Aided, Autonomous",1020],
  [30,"06274","PVG's College of Engineering, Technology & Management, Pune","Pune","Un-Aided, Autonomous",660],
  [31,"06265","Walchand Institute of Technology, Solapur","Solapur","Un-Aided, Autonomous, Religious Minority - Jain",660],
  [32,"06267","Kolhapur Institute of Technology's College of Engineering, Kolhapur","Kolhapur","Un-Aided, Autonomous",1260],
  [33,"06005","Government College of Engineering, Karad","Karad","Government, Autonomous",300],
  [34,"06004","Government College of Engineering & Research, Avasari Khurd","Avasari Khurd","Government",360],
  [35,"04025","Government College of Engineering, Nagpur","Nagpur","Government",300],
  [36,"01002","Government College of Engineering, Amravati","Amravati","Government, Autonomous",390],
  [37,"02008","Government College of Engineering, Chhatrapati Sambhajinagar","Chhatrapati Sambhajinagar","Government, Autonomous",360],
  [38,"05004","Government College of Engineering, Jalgaon","Jalgaon","Government, Autonomous",360],
  [39,"04004","Government College of Engineering, Chandrapur","Chandrapur","Government",330],
  [40,"06036","Government College of Engineering, Kolhapur","Kolhapur","Government",300],
  [41,"01012","Government College of Engineering, Yavatmal","Yavatmal","Government",300],
  [42,"05172","R. C. Patel Institute of Technology, Shirpur","Shirpur","Un-Aided, Autonomous, Linguistic Minority - Gujarati",900],
  [43,"01101","Shri Sant Gajanan Maharaj College of Engineering, Shegaon","Shegaon","Un-Aided, Autonomous",420],
  [44,"01105","Prof. Ram Meghe Institute of Technology & Research, Amravati","Amravati","Un-Aided, Autonomous",900],
  [45,"05162","Amrutvahini College of Engineering, Sangamner","Sangamner","Un-Aided, Autonomous",1080],
  [46,"05160","Sanjivani College of Engineering, Kopargaon","Kopargaon","Un-Aided, Autonomous",900],
  [47,"04116","G. H. Raisoni College of Engineering, Nagpur","Nagpur","Un-Aided, Autonomous, Linguistic Minority - Hindi",1380],
  [48,"04174","St. Vincent Pallotti College of Engineering & Technology, Nagpur","Nagpur","Un-Aided, Autonomous, Religious Minority - Christian",780],
  [49,"01116","Shri Shivaji Education Society's College of Engineering and Technology, Akola","Akola","Un-Aided",480],
  [50,"04147","K.D.K. College of Engineering, Nagpur","Nagpur","Un-Aided, Autonomous",690]
].map(([rank, code, name, city, status, intake]) => ({ rank, code, name, city, status, intake }));

const CUTOFF_METADATA = window.COLLEGE_CUTOFF_DATA?.metadata || {};
const DSE_CUTOFF_METADATA = window.DSE_CUTOFF_DATA?.metadata || {};
const DSE_COURSE_COLLEGES = (window.DSE_CUTOFF_DATA?.courses || []).map((course) => ({
  id: course.courseCode, courseCode: course.courseCode, instituteCode: course.instituteCode,
  name: course.college, city: course.city || "", state: "Maharashtra", status: course.status || "Not stated",
  branch: course.branch, branches: [course.branch], annualFee: null,
  hostel: { available: null, annualCost: null }, placement: null, facilities: [], website: null, image: null,
  cutoffs: course.cutoffs || [], pdfPage: course.cutoffs?.[0]?.page || null,
  sourceUrl: DSE_PORTAL_URL, sourceLabel: "Maharashtra CET Cell DSE CAP Round I cutoff PDF (2026–27)", dseParticipation: "listed-in-cutoff"
}));
function activeCourses(route = lastStudent?.admissionRoute || "FE") {
  return route === "DSE" ? DSE_COURSE_COLLEGES : COURSE_COLLEGES;
}
const COURSE_COLLEGES = (window.COLLEGE_CUTOFF_DATA?.courses || []).map((course) => ({
  id: course.courseCode,
  courseCode: course.courseCode,
  instituteCode: course.instituteCode,
  name: course.college,
  city: course.city || "",
  state: "Maharashtra",
  status: course.status || "Not stated",
  branch: course.branch,
  branches: [course.branch],
  annualFee: null,
  hostel: { available: null, annualCost: null },
  placement: null,
  facilities: [],
  website: null,
  image: null,
  cutoffs: course.cutoffs || [],
  pdfPage: course.cutoffs?.[0]?.page || null,
  sourceUrl: FE_PORTAL_URL,
  sourceLabel: "Maharashtra CET Cell FE CAP Round I cutoff PDF (2026–27)",
  dseParticipation: "unverified"
}));

function findCollegeById(id) {
  return COURSE_COLLEGES.find((college) => college.id === id) ||
    SAMPLE_COLLEGES.find((college) => college.id === id) || null;
}

const TOP_COLLEGE_CODES = new Set(TOP_COLLEGE_DATA.map((item) => item.code));
const SAMPLE_COLLEGES = TOP_COLLEGE_DATA.map((item) => {
  const base = BASE_COLLEGES.find((college) => college.instituteCode === item.code) || {};
  return {
    ...base,
    id: item.code,
    instituteCode: item.code,
    name: item.name,
    city: item.city,
    state: "Maharashtra",
    status: item.status,
    intake: item.intake,
    topRank: item.rank,
    branches: base.branches || [],
    annualFee: base.annualFee ?? null,
    hostel: base.hostel || { available: null, annualCost: null },
    placement: base.placement || null,
    facilities: base.facilities || [],
    website: base.website || null,
    image: base.image || null,
    feCutoffs: base.feCutoffs || [],
    dseCutoffs: base.dseCutoffs || [],
    sourceUrl: FE_DIRECTORY_URL,
    sourceLabel: "Maharashtra CET Cell FE CAP directory",
    dseParticipation: base.dseParticipation || "unverified"
  };
});

const $ = (id) => document.getElementById(id);
const money = (value) => value == null
  ? "Not available"
  : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const number = (value) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value);
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const safeWebsite = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
};

let lastResults = [];
let lastStudent = null;
let favourites = loadFavourites();

function loadFavourites() {
  try {
    const parsed = JSON.parse(localStorage.getItem("collegeFinderFavourites") || "[]");
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function saveFavourites() {
  try {
    localStorage.setItem("collegeFinderFavourites", JSON.stringify(favourites));
  } catch {
    alert("Your browser could not save favourites. Check your browser storage settings.");
  }
}

function setText(id, text) {
  const element = $(id);
  if (element) element.textContent = text;
}

function stageNumber(stage) {
  return ({ I: 1, II: 2, III: 3, IV: 4, V: 5 })[stage] || 0;
}

function categoryPrefixes(category, route = "FE") {
  const ntB = route === "DSE" ? ["GOPEN", "GNTB", "GNT1"] : ["GOPEN", "GNT1"];
  const ntC = route === "DSE" ? ["GOPEN", "GNTC", "GNT2"] : ["GOPEN", "GNT2"];
  const ntD = route === "DSE" ? ["GOPEN", "GNTD", "GNT3"] : ["GOPEN", "GNT3"];
  const map = {
    Open: ["GOPEN"], OBC: ["GOPEN", "GOBC"], SC: ["GOPEN", "GSC"],
    ST: ["GOPEN", "GST"], VJ: ["GOPEN", "GVJ"], "NT-B": ntB,
    "NT-C": ntC, "NT-D": ntD, SEBC: ["GOPEN", "GSEBC"], EWS: ["GOPEN", "EWS"]
  };
  return map[category] || [];
}

function cutoffAppliesToCategory(record, category, route = "FE") {
  const prefixes = categoryPrefixes(category, route);
  if (!prefixes.length) return false;
  const code = String(record.seatCategory || "").toUpperCase();
  // Ignore ladies, disability, defence, TFWS and orphan seats unless a separate
  // eligibility field is collected. Use general-category seats plus the chosen category.
  return prefixes.some((prefix) => prefix === "EWS" ? code === "EWS" : code.startsWith(prefix));
}

function getCutoff(college, student) {
  if (!["FE", "DSE"].includes(student.admissionRoute) || !Number.isFinite(student.score)) return null;
  const all = (college.cutoffs || []).filter((record) => cutoffAppliesToCategory(record, student.category, student.admissionRoute));
  if (!all.length) return null;

  // For repeated seat-category rows, keep the latest allotment stage. If the PDF
  // has duplicate tables for a category, keep the lowest listed percentile.
  const bySeat = new Map();
  for (const record of all) {
    const key = record.seatCategory;
    const old = bySeat.get(key);
    if (!old || stageNumber(record.stage) > stageNumber(old.stage) ||
        (stageNumber(record.stage) === stageNumber(old.stage) && record.percentile < old.percentile)) {
      bySeat.set(key, record);
    }
  }
  const reachable = [...bySeat.values()].filter((record) => record.percentile <= student.score + 5);
  if (!reachable.length) return null;
  reachable.sort((a, b) => Math.abs(student.score - a.percentile) - Math.abs(student.score - b.percentile) || b.percentile - a.percentile);
  return reachable[0];
}

function classifyCutoff(record, score) {
  if (!record || score === null || !Number.isFinite(score)) return null;
  const difference = score - record.percentile;
  if (difference >= 5) return { label: "Safer historical match", className: "tag-safer" };
  if (difference >= -2) return { label: "Target historical match", className: "tag-target" };
  return { label: "Reach historical match", className: "tag-reach" };
}

function getStudentFromForm() {
  return {
    admissionRoute: $("admissionRoute").value,
    score: Number($("percentage").value),
    category: $("category").value,
    branch: $("branch").value || "All",
    state: $("state").value,
    city: $("city").value.trim().toLowerCase(),
    budget: $("budget").value.trim() === "" ? null : Number($("budget").value),
    hostel: $("hostel").value
  };
}

function clearErrors() {
  document.querySelectorAll(".error").forEach((element) => { element.textContent = ""; });
  document.querySelectorAll(".input-invalid").forEach((element) => element.classList.remove("input-invalid"));
}

function showError(fieldId, message) {
  const input = $(fieldId);
  const error = $(fieldId + "Error");
  if (input) input.classList.add("input-invalid");
  if (error) error.textContent = message;
}

function validateStudent(student) {
  clearErrors();
  let valid = true;
  const scoreInput = $("percentage");
  if (scoreInput.value.trim() === "" || !Number.isFinite(student.score) || student.score < 0 || student.score > 100) {
    showError("percentage", "Enter a value from 0 to 100. For FE, use MHT-CET percentile, not HSC percentage.");
    valid = false;
  }
  if (!student.category) { showError("category", "Please select your category."); valid = false; }
  if (!student.branch) { showError("branch", "Please select a preferred branch or All branches."); valid = false; }
  if (!student.state) { showError("state", "Please select Maharashtra or Any state."); valid = false; }
  if (student.budget !== null && (!Number.isFinite(student.budget) || student.budget < 0)) {
    showError("budget", "Enter a valid non-negative budget or leave it empty.");
    valid = false;
  }
  return valid;
}

function branchMatches(selected, actual) {
  if (!selected || selected === "All") return true;
  const name = String(actual || "").toLowerCase();
  const patterns = {
    "Computer Science": /computer\s*(science|engineering|technology)|computer science and design|computer science and business systems|computer engineering/i,
    "Information Technology": /information technology/i,
    "AI & ML": /artificial intelligence|machine learning|data science|ai\s*(and|&)\s*(ml|machine learning)/i,
    Electronics: /electronics|e&tc|electronics and telecommunication|electronics and communication/i,
    Mechanical: /mechanical/i,
    Civil: /civil/i,
    Electrical: /electrical/i
  };
  return (patterns[selected] || new RegExp(selected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")).test(name);
}

let lastEmptyReason = "No matching course cutoff was found. Try All branches or clear the city filter.";

function getPreferenceMatches(student) {
  if (!["FE", "DSE"].includes(student.admissionRoute)) return [];
  if (!categoryPrefixes(student.category, student.admissionRoute).length) {
    lastEmptyReason = "This category is not mapped to a general/category cutoff column in the uploaded PDF. Choose Open, OBC, SC, ST, VJ, NT-B, NT-C, NT-D, SEBC or EWS.";
    return [];
  }
  const matches = [];
  const sourceCourses = activeCourses(student.admissionRoute);
  for (const college of sourceCourses) {
    if (student.state !== "Any" && college.state !== student.state) continue;
    if (student.city && college.city && !college.city.toLowerCase().includes(student.city)) continue;
    if (!branchMatches(student.branch, college.branch)) continue;
    const record = getCutoff(college, student);
    if (!record) continue;
    const classification = classifyCutoff(record, student.score);
    const gap = student.score - record.percentile;
    const reasons = [
      `Matched ${student.category} category using ${record.seatCategory} seat cutoff`,
      `${student.admissionRoute === "DSE" ? "Uploaded DSE merit score" : "Uploaded FE merit percentile"}: ${record.percentile.toFixed(2)} (PDF page ${record.page})`,
      `${student.admissionRoute === "DSE" ? "Your DSE merit score" : "Your MHT-CET percentile"}: ${student.score.toFixed(2)}`,
      `Difference from historical cutoff: ${gap >= 0 ? "+" : ""}${gap.toFixed(2)} ${student.admissionRoute === "DSE" ? "merit-score points" : "percentile points"}`,
      "Home-university and seat eligibility may change the applicable cutoff"
    ];
    matches.push({
      ...college,
      cutoffRecord: record,
      classification,
      reasons,
      matchScore: 100 - Math.abs(gap) * 10,
      scoreGap: gap,
      annualFee: null,
      branches: [college.branch]
    });
  }
  matches.sort((a, b) => Math.abs(a.scoreGap) - Math.abs(b.scoreGap) || b.cutoffRecord.percentile - a.cutoffRecord.percentile || a.name.localeCompare(b.name));
  lastEmptyReason = matches.length
    ? ""
    : `No course cutoff was within 5 ${student.admissionRoute === "DSE" ? "merit-score" : "percentile"} points of your score (${student.score}) for ${student.category} in the selected branch/city. Try All branches or clear the city filter.`;
  return matches;
}

function renderCard(college, context = "results") {
  const saved = favourites.includes(college.id);
  const initials = college.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const classification = college.classification;
  const rankBadge = college.topRank ? `<span class="tag tag-rank">Shortlist #${college.topRank}</span>` : "";
  const cutoffLine = college.cutoffRecord
    ? `${number(college.cutoffRecord.percentile)} ${lastStudent?.admissionRoute === "DSE" ? "DSE merit score" : "MHT-CET percentile"} · ${escapeHtml(college.cutoffRecord.seatCategory)} · CAP-I PDF page ${escapeHtml(college.cutoffRecord.page)}`
    : (context === "top" && COURSE_COLLEGES.some((course) => course.instituteCode === college.instituteCode)
        ? "Branch-wise cutoff available in Find Colleges"
        : "No matching cutoff selected");
  const placementLine = college.placement
    ? `Median package: ₹${number(college.placement.medianLpa)} LPA (${college.placement.year})`
    : "Placement data unavailable";
  const website = safeWebsite(college.website);
  return `
    <article class="card">
      ${college.image
        ? `<img class="card-img" src="${escapeHtml(college.image)}" alt="${escapeHtml(college.name)}" loading="lazy">`
        : `<div class="card-img-placeholder" aria-hidden="true">${escapeHtml(initials)}</div>`}
      <div class="card-body">
        <div class="tag-row">
          <span class="tag tag-sample">${context === "results" ? "PDF cutoff match" : "Curated shortlist"}</span>
          ${rankBadge}
          ${classification ? `<span class="tag ${classification.className}">${classification.label}</span>` : ""}
        </div>
        <h3 class="card-title">${escapeHtml(college.name)}</h3>
        <p class="card-meta">${escapeHtml(college.city)}, ${escapeHtml(college.state)}</p>
        <p class="card-row"><strong>Institute code:</strong> ${escapeHtml(college.instituteCode || "Not available")}</p>
        <p class="card-row"><strong>Branch:</strong> ${escapeHtml(college.branch || (college.branches.length ? college.branches.join(", ") : "Not available"))}</p>
        <p class="card-row"><strong>Annual tuition:</strong> ${money(college.annualFee)}</p>
        <p class="card-row"><strong>Official listing:</strong> ${escapeHtml(college.sourceLabel || "Source not available")}</p>
        <p class="card-row"><strong>Hostel:</strong> ${college.hostel.available === true ? "Available (verify details)" : college.hostel.available === false ? "Not listed" : "Not verified"}</p>
        <p class="card-row"><strong>Placement:</strong> ${placementLine}</p>
        <p class="card-row"><strong>Cutoff:</strong> ${cutoffLine}</p>
        <p class="card-reason">${context === "top" ? `Curated shortlist position #${college.topRank}; not an official CET Cell ranking. Check branch-wise results in Find Colleges.` : context === "featured" ? "Curated college shortlist. Open Find Colleges for branch-specific cutoff matching." : escapeHtml(college.reasons?.join(" • ") || "Saved college.")}</p>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-small" data-action="details" data-id="${escapeHtml(college.id)}">View Details</button>
          <button type="button" class="btn btn-secondary btn-small ${saved ? "btn-fav-active" : ""}" data-action="favourite" data-id="${escapeHtml(college.id)}" aria-pressed="${saved}">
            ${saved ? "♥ Saved" : "♡ Add to Favourites"}
          </button>
          ${website ? `<a class="btn btn-secondary btn-small" href="${escapeHtml(website)}" target="_blank" rel="noopener noreferrer">College Website</a>` : ""}
          ${college.sourceUrl ? `<a class="btn btn-secondary btn-small" href="${escapeHtml(college.sourceUrl)}" target="_blank" rel="noopener noreferrer">Official Source</a>` : ""}
        </div>
      </div>
    </article>`;
}

function renderCollegeGrid(containerId, colleges, context = "results") {
  const container = $(containerId);
  if (!container) return;
  container.innerHTML = colleges.map((college) => renderCard(college, context)).join("");
}

function renderFeatured() {
  renderCollegeGrid("featuredColleges", SAMPLE_COLLEGES.slice(0, 3), "featured");
}

function renderTopColleges() {
  const count = Number($("topCollegeCount")?.value || 10);
  const ranked = [...SAMPLE_COLLEGES].filter((college) => college.topRank).sort((a, b) => a.topRank - b.topRank).slice(0, count);
  renderCollegeGrid("topCollegeGrid", ranked, "top");
  setText("topCollegeSummary", `Showing ${ranked.length} curated colleges. This is not an official ranking. For a score- and category-based list, use Find Colleges, which compares the uploaded CAP Round I cutoff data.`);
}

function renderBranches() {
  const container = $("popularBranches");
  if (!container) return;
  const branches = ["Computer Science", "Information Technology", "AI & ML", "Electronics", "Mechanical", "Civil"];
  container.innerHTML = branches.map((branch) => `
    <button type="button" class="branch-btn" data-action="choose-branch" data-branch="${escapeHtml(branch)}">
      <span>${escapeHtml(branch)}</span><small>Explore colleges</small>
    </button>`).join("");
}

function renderFavourites() {
  const colleges = favourites.map((id) => findCollegeById(id)).filter(Boolean);
  renderCollegeGrid("favouritesGrid", colleges, "favourites");
  $("favouritesEmpty").hidden = colleges.length > 0;
  setText("favCountBadge", String(colleges.length));
}

function renderResults(colleges) {
  const grid = $("resultsGrid");
  const empty = $("emptyState");
  const resultsSection = $("results");
  resultsSection.hidden = false;
  const limitValue = $("resultsLimit")?.value || "50";
  const displayed = limitValue === "all" ? colleges : colleges.slice(0, Number(limitValue));
  empty.hidden = colleges.length > 0;
  grid.innerHTML = displayed.map((college) => renderCard(college, "results")).join("");
  const routeLabel = lastStudent?.admissionRoute === "DSE" ? "DSE" : "FE CAP Round I";
  setText("resultsSummary", colleges.length
    ? `Found ${colleges.length} course matches for ${lastStudent.score.toFixed(2)} ${lastStudent.admissionRoute === "DSE" ? "DSE merit score" : "MHT-CET percentile"} · ${lastStudent.category} category · ${routeLabel}. Showing ${displayed.length}. Data source: uploaded 2026–27 cutoff PDF.`
    : lastEmptyReason);
  const emptyParagraph = empty.querySelector("p");
  if (emptyParagraph) emptyParagraph.textContent = lastEmptyReason;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function sortResults() {
  const sort = $("sortSelect").value;
  const results = [...lastResults];
  if (sort === "cutoff-low") results.sort((a, b) => a.cutoffRecord.percentile - b.cutoffRecord.percentile);
  else if (sort === "cutoff-high") results.sort((a, b) => b.cutoffRecord.percentile - a.cutoffRecord.percentile);
  else if (sort === "name") results.sort((a, b) => a.name.localeCompare(b.name) || a.branch.localeCompare(b.branch));
  else results.sort((a, b) => Math.abs(a.scoreGap) - Math.abs(b.scoreGap) || b.cutoffRecord.percentile - a.cutoffRecord.percentile);
  renderResults(results);
}

function showCollegeDetails(id) {
  const selected = activeCourses().find((item) => item.id === id) || findCollegeById(id);
  if (!selected) return;
  const courses = activeCourses();
  const course = courses.find((item) => item.id === id);
  const instituteCode = selected.instituteCode || selected.id;
  const relatedCourses = courses.filter((item) => item.instituteCode === instituteCode);
  const college = course || selected;
  const modal = $("detailsModal");
  const content = $("modalContent");
  const cutoffCourses = course ? [course] : relatedCourses.slice(0, 8);
  const cutoffRows = cutoffCourses.flatMap((item) => (item.cutoffs || []).map((record) => ({ branch: item.branch, ...record })))
    .slice(0, 40).map((item) => `
      <tr><td>${escapeHtml(item.branch)}</td><td>${escapeHtml(item.seatCategory)}</td><td>${number(item.percentile)}</td><td>${escapeHtml(item.stage)}</td><td>${escapeHtml(item.page)}</td></tr>`).join("");
  const branchList = relatedCourses.map((item) => item.branch).filter(Boolean);
  content.innerHTML = `
    <h2 id="modalTitle">${escapeHtml(college.name)}</h2>
    <p class="card-meta">${escapeHtml(college.city || "City not parsed from PDF")}, Maharashtra</p>
    <p><strong>Institute code:</strong> ${escapeHtml(instituteCode || "Not available")}</p>
    <p><strong>Institute status:</strong> ${escapeHtml(college.status || "Not available")}</p>
    <p><strong>Selected branch:</strong> ${escapeHtml(course?.branch || "See available branches below")}</p>
    <p><strong>Branches with cutoff records in this PDF:</strong> ${branchList.map(escapeHtml).join(", ") || "No branch cutoff found in the uploaded PDF"}</p>
    <p><strong>Annual tuition:</strong> Not present in the uploaded cutoff PDF.</p>
    <p><strong>Historical source:</strong> Maharashtra CET Cell ${lastStudent?.admissionRoute === "DSE" ? "Direct Second Year (DSE)" : "First Year Engineering (FE)"} CAP Round I, admission year 2026–27. ${lastStudent?.admissionRoute === "DSE" ? "The number in parentheses is the DSE merit score; the preceding number is the State General Merit No." : "The number in parentheses is the merit percentile; the preceding number is the merit number."}</p>
    <p><strong>Official portal:</strong> <a href="${lastStudent?.admissionRoute === "DSE" ? DSE_PORTAL_URL : FE_PORTAL_URL}" target="_blank" rel="noopener noreferrer">Maharashtra CET Cell ${lastStudent?.admissionRoute === "DSE" ? "DSE" : "FE"} portal</a></p>
    <p><strong>Official institute directory:</strong> <a href="${FE_DIRECTORY_URL}" target="_blank" rel="noopener noreferrer">Open FE institute list</a></p>
    <h3>Cutoff values extracted from the PDF</h3>
    ${cutoffRows ? `<div style="overflow-x:auto"><table><thead><tr><th>Branch</th><th>Seat category</th><th>${lastStudent?.admissionRoute === "DSE" ? "DSE merit score" : "Percentile"}</th><th>Stage</th><th>PDF page</th></tr></thead><tbody>${cutoffRows}</tbody></table></div>` : `<p>No cutoff row was extracted for this course.</p>`}
    <p class="notice">The H/O/S suffixes represent different seat groups in the PDF. The recommendation currently compares matching general/category cutoffs across published seat groups because the form does not ask for home-university details. Verify the applicable seat type and eligibility before applying. This is not an admission guarantee.</p>`;
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}

function toggleFavourite(id) {
  if (favourites.includes(id)) favourites = favourites.filter((item) => item !== id);
  else favourites.push(id);
  saveFavourites();
  renderFavourites();
  // Re-render cards so button labels and saved state stay up to date.
  if (!$("results").hidden) sortResults();
  renderFeatured();
}

function syncExamField() {
  const route = $("admissionRoute").value;
  const label = $("percentageLabel");
  const hint = $("percentageHint");
  const info = $("routeInfo");
  if (route === "DSE") {
    if (label) label.textContent = "DSE merit score *";
    if (hint) hint.textContent = "Enter the merit score shown on your official DSE merit list/scorecard. This is not the same as FE MHT-CET percentile.";
    if (info) info.textContent = `DSE mode is ready. Results compare your DSE merit score against the uploaded 2026–27 Direct Second Year CAP Round I cutoff PDF (${DSE_CUTOFF_METADATA.coursesWithCutoffData || 0} courses). This is an estimate, not an admission guarantee.`;
  } else {
    if (label) label.textContent = "MHT-CET percentile *";
    if (hint) hint.textContent = "Enter your MHT-CET percentile from the scorecard, NOT your HSC percentage. The PDF values in parentheses are merit percentiles.";
    if (info) info.textContent = "FE mode is ready. Results compare MHT-CET percentile against the uploaded 2026–27 FE CAP Round I PDF. This is an estimate, not an admission guarantee.";
  }
}

function runRecommendation(student) {
  lastStudent = student;
  lastResults = getPreferenceMatches(student);
  $("sortSelect").value = "best";
  sortResults();
}

function handleCardAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "details") showCollegeDetails(button.dataset.id);
  if (action === "favourite") toggleFavourite(button.dataset.id);
  if (action === "choose-branch") {
    $("branch").value = button.dataset.branch;
    navigateToScreen("finder");
  }
}

function resetPageForm() {
  clearErrors();
  $("results").hidden = true;
  lastResults = [];
  lastStudent = null;
  syncExamField();
}


const SCREEN_SECTIONS = {
  home: ["home", "top-colleges", "popular", "featured", "how-it-works"],
  finder: ["finder", "results"],
  favourites: ["favourites"],
  about: ["about"]
};

function currentScreenFromHash() {
  const hash = (window.location.hash || "#home").slice(1);
  if (["finder", "favourites", "about"].includes(hash)) return hash;
  return "home";
}

function showScreen(screen, options = {}) {
  const chosen = SCREEN_SECTIONS[screen] ? screen : "home";
  const visibleIds = new Set(SCREEN_SECTIONS[chosen]);

  Object.values(SCREEN_SECTIONS).flat().forEach((id) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.classList.toggle("screen-hidden", !visibleIds.has(id));
    if (visibleIds.has(id)) {
      section.classList.remove("screen-enter");
      // Re-trigger a small transition when changing screens.
      void section.offsetWidth;
      section.classList.add("screen-enter");
    }
  });

  document.querySelectorAll(".nav-links .nav-link").forEach((link) => {
    const active = link.dataset.screen === chosen;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (chosen === "favourites") renderFavourites();
  if (chosen === "finder" && lastResults.length && lastStudent) {
    // Keep previously generated results visible when returning to Find College.
    $("results").hidden = false;
  }

  if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateToScreen(screen) {
  const hash = `#${screen}`;
  if (window.location.hash === hash) showScreen(screen);
  else window.location.hash = hash;
}

function init() {
  renderBranches();
  renderFeatured();
  renderTopColleges();
  renderFavourites();
  syncExamField();

  $("studentForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const student = getStudentFromForm();
    if (!validateStudent(student)) {
      const firstInvalid = document.querySelector(".input-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    runRecommendation(student);
  });

  $("quickSearchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    $("branch").value = $("quickBranch").value || "All";
    $("city").value = $("quickCity").value;
    $("state").value = "Any";
    navigateToScreen("finder");
    $("branch").focus();
  });

  $("admissionRoute").addEventListener("change", syncExamField);
  $("sortSelect").addEventListener("change", sortResults);
  $("resultsLimit").addEventListener("change", sortResults);
  $("topCollegeCount").addEventListener("change", renderTopColleges);
  $("resetBtn").addEventListener("click", () => {
    window.setTimeout(resetPageForm, 0);
  });

  document.addEventListener("click", (event) => {
    handleCardAction(event);
    const navLink = event.target.closest(".nav-links a");
    if (navLink) {
      $("navLinks").classList.remove("open");
      $("navToggle").setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("hashchange", () => showScreen(currentScreenFromHash()));
  // Start on the Home screen, or restore the screen selected in the URL.
  showScreen(currentScreenFromHash(), { scroll: false });

  $("navToggle").addEventListener("click", () => {
    const isOpen = $("navLinks").classList.toggle("open");
    $("navToggle").setAttribute("aria-expanded", String(isOpen));
    $("navToggle").setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  $("modalClose").addEventListener("click", () => $("detailsModal").close());
  $("detailsModal").addEventListener("click", (event) => {
    if (event.target === $("detailsModal")) $("detailsModal").close();
  });

  setText("year", String(new Date().getFullYear()));
}

document.addEventListener("DOMContentLoaded", init);
