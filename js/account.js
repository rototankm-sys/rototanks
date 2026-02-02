// Simple demo auth using localStorage (NO server). For real hosting, use a backend.
(function(){
  const KEY = "rtm_user_v1";

  function $(id){ return document.getElementById(id); }
  function setMsg(el, msg, ok){
    if(!el) return;
    el.textContent = msg;
    el.classList.toggle("ok", !!ok);
    el.classList.toggle("bad", !ok);
  }

  function getUser(){
    try{ return JSON.parse(localStorage.getItem(KEY) || "null"); }catch(e){ return null; }
  }
  function saveUser(user, remember){
    if(remember){ localStorage.setItem(KEY, JSON.stringify(user)); }
    else{
      // If not remembering, still store for this browser session using sessionStorage
      sessionStorage.setItem(KEY, JSON.stringify(user));
    }
  }
  function getStoredUser(){
    let u = null;
    try{ u = JSON.parse(sessionStorage.getItem(KEY) || "null"); }catch(e){}
    if(u) return u;
    return getUser();
  }

  // Password eye toggle
  document.querySelectorAll(".pw-toggle").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const target = btn.getAttribute("data-target");
      const input = document.getElementById(target);
      if(!input) return;
      input.type = input.type === "password" ? "text" : "password";
    });
  });

  const regForm = $("registerForm");
  const loginForm = $("loginForm");

  if(regForm){
    regForm.addEventListener("submit", (e)=>{
      e.preventDefault();
      const email = ($("regEmail").value || "").trim();
      const pass = $("regPass").value || "";
      if(!email || !pass){
        setMsg($("regMsg"), "Please fill email + password.", false);
        return;
      }
      // Save account
      localStorage.setItem(KEY, JSON.stringify({ email, pass }));
      setMsg($("regMsg"), "✅ Registered! Now log in using your email + password.", true);
      // Autofill login
      if($("loginUser")) $("loginUser").value = email;
      if($("loginPass")) $("loginPass").value = pass;
    });
  }

  if(loginForm){
    loginForm.addEventListener("submit", (e)=>{
      e.preventDefault();
      const userInput = ($("loginUser").value || "").trim();
      const passInput = $("loginPass").value || "";
      const saved = getStoredUser() || getUser();
      if(!saved){
        setMsg($("loginMsg"), "No account found. Please register first.", false);
        return;
      }
      const matchUser = (userInput.toLowerCase() === (saved.email || "").toLowerCase()) || (userInput.toLowerCase() === (saved.username || "").toLowerCase());
      const matchPass = passInput === saved.pass;
      if(matchUser && matchPass){
        const remember = !!$("rememberMe")?.checked;
        saveUser(saved, remember);
        setMsg($("loginMsg"), "✅ Logged in! (Demo login stored in this browser)", true);
      }else{
        setMsg($("loginMsg"), "Wrong details. Try again or register.", false);
      }
    });
  }

  const forgot = $("forgotLink");
  if(forgot){
    forgot.addEventListener("click",(e)=>{
      e.preventDefault();
      setMsg($("loginMsg"), "Demo site: password reset needs a real server. Please register again with a new password.", false);
    });
  }

  const google = $("googleBtn");
  if(google){
    google.addEventListener("click",()=>{
      setMsg($("loginMsg"), "Demo site: Google sign-in needs a real server setup.", false);
    });
  }
})();
