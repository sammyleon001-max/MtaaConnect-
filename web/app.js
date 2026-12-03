// MtaaConnect - web app logic
// Connects the intro + auth screens to your Supabase project.

// 1. YOUR SUPABASE KEYS - fill these two lines ONLY
const SUPABASE_URL = "https://yyocdacjhmcbvztuyuzf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_OYWm_QFQ-mnzPnw12y4BEA_jCS_yN_W"; // see README

// 2. Connect to Supabase
let sb = null;
if (window.supabase && SUPABASE_ANON_KEY !== "PASTE_YOUR_ANON_KEY_HERE") {
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// 3. Helpers
function show(id) {
  document.querySelectorAll(".screen").forEach(function (s) { s.classList.add("hidden"); });
  document.getElementById(id).classList.remove("hidden");
}

function setMessage(id, text, isError) {
  var el = document.getElementById(id);
  el.textContent = text;
  el.style.color = isError ? "#e11d48" : "#059669";
}

// 4. Intro -> auth screen
document.getElementById("btn-get-started").addEventListener("click", function () {
  show("auth-screen");
});

// 5. Tabs between Login and Sign Up
document.getElementById("tab-login").addEventListener("click", function () {
  document.getElementById("login-form").classList.remove("hidden");
  document.getElementById("signup-form").classList.add("hidden");
  document.getElementById("tab-login").classList.add("active");
  document.getElementById("tab-signup").classList.remove("active");
});

document.getElementById("tab-signup").addEventListener("click", function () {
  document.getElementById("signup-form").classList.remove("hidden");
  document.getElementById("login-form").classList.add("hidden");
  document.getElementById("tab-signup").classList.add("active");
  document.getElementById("tab-login").classList.remove("active");
});

// 6. LOGIN
document.getElementById("login-form").addEventListener("submit", async function (e) {
  e.preventDefault();
  if (!sb) { setMessage("login-message", "Add your anon key in app.js first (see README).", true); return; }
  var email = document.getElementById("login-email").value.trim();
  var password = document.getElementById("login-password").value;
  setMessage("login-message", "Logging in...", false);
  var res = await sb.auth.signInWithPassword({ email: email, password: password });
  if (res.error) { setMessage("login-message", "Login failed: " + res.error.message, true); return; }
  await enterApp(res.data.user);
});

// 7. SIGN UP
document.getElementById("signup-form").addEventListener("submit", async function (e) {
  e.preventDefault();
  if (!sb) { setMessage("signup-message", "Add your anon key in app.js first (see README).", true); return; }
  var fullName = document.getElementById("signup-name").value.trim();
  var phone = document.getElementById("signup-phone").value.trim();
  var role = document.getElementById("signup-role").value;
  var email = document.getElementById("signup-email").value.trim();
  var password = document.getElementById("signup-password").value;
  setMessage("signup-message", "Creating your account...", false);
  var res = await sb.auth.signUp({ email: email, password: password });
  if (res.error) { setMessage("signup-message", "Sign up failed: " + res.error.message, true); return; }
  if (res.data.user) {
    var p = await sb.from("profiles").insert({
      id: res.data.user.id, full_name: fullName, phone: phone, role: role
    });
    if (p.error) { setMessage("signup-message", "Account created, but profile save failed: " + p.error.message, true); return; }
  }
  if (res.data.session) {
    await enterApp(res.data.user);
  } else {
    setMessage("signup-message", "Account created! Check your email to confirm, then login.", false);
  }
});

// 8. Enter the app after login/signup
async function enterApp(user) {
  var q = await sb.from("profiles").select("full_name, role").eq("id", user.id);
  var profile = q.data && q.data[0] ? q.data[0] : null;
  document.getElementById("home-name").textContent = profile ? profile.full_name : "friend";
  document.getElementById("home-role").textContent = profile ? "Role: " + profile.role : "";
  show("home-screen");
}

// 9. LOGOUT
document.getElementById("btn-logout").addEventListener("click", async function () {
  if (sb) { await sb.auth.signOut(); }
  show("intro-screen");
});

// 10. Auto-login for returning users
if (sb) {
  sb.auth.getSession().then(async function (res) {
    if (res.data.session && res.data.session.user) {
      await enterApp(res.data.session.user);
    }
  });
}
