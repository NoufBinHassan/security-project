document.addEventListener("DOMContentLoaded", () => {
  // Initialize Supabase
  const SUPABASE_URL = "https://awgrbkqpooyvaopydaic.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3Z3Jia3Fwb295dmFvcHlkYWljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNTQ5MjIsImV4cCI6MjA3NjczMDkyMn0.my5SzWCKrtcyGKHItsEq8xW__NsAVaPALdFyGYWSWjo";
  const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  // DOM Elements
  const childBtn = document.getElementById('childBtn');
  const parentBtn = document.getElementById('parentBtn');
  const teacherBtn = document.getElementById('teacherBtn');
  const authForms = document.getElementById('authForms');
  const formTitle = document.getElementById('formTitle');

  const signupChildForm = document.getElementById('signupChildForm');
  const signupParentForm = document.getElementById('signupParentForm');
  const signupTeacherForm = document.getElementById('signupTeacherForm');
  const loginParentForm = document.getElementById('loginParentForm');

  const childOptions = document.getElementById('childOptions');
  const childSignUpBtn = document.getElementById('childSignUpBtn');
  const childLoginBtn = document.getElementById('childLoginBtn');
  const parentOptions = document.getElementById('parentOptions');
  const parentSignUpBtn = document.getElementById('parentSignUpBtn');
  const parentLoginBtn = document.getElementById('parentLoginBtn');

  // ===================== Child Buttons =====================
  childBtn.addEventListener('click', () => {
    document.getElementById('roleSelection').style.display = 'none';
    childOptions.style.display = 'block';
  });

  childSignUpBtn.addEventListener('click', () => {
    childOptions.style.display = 'none';
    authForms.style.display = 'block';
    formTitle.textContent = "Child Sign Up";
    signupChildForm.style.display = 'block';
    signupParentForm.style.display = 'none';
    signupTeacherForm.style.display = 'none';
    loginParentForm.style.display = 'none';
  });

  childLoginBtn.addEventListener('click', () => {
    window.location.href = "childLogin.html";
  });

  // ===================== Parent Buttons =====================
  parentBtn.addEventListener("click", () => {
    authForms.style.display = "block";
    formTitle.textContent = "Parent Options";
    document.getElementById("parentOptions").style.display = "block";
    signupChildForm.style.display = "none";
    loginParentForm.style.display = "none";
    signupParentForm.style.display = "none";
  });

  parentSignUpBtn.addEventListener("click", () => {
    formTitle.textContent = "Parent Sign Up";
    signupParentForm.style.display = "block";
    loginParentForm.style.display = "none";
    document.getElementById("parentOptions").style.display = "none";
  });

  parentLoginBtn.addEventListener("click", () => {
    formTitle.textContent = "Parent Login";
    loginParentForm.style.display = "block";
    signupParentForm.style.display = "none";
    document.getElementById("parentOptions").style.display = "none";
  });

  // ===================== Child Sign Up =====================
  signupChildForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("childEmail").value.trim().toLowerCase();
    const age = parseInt(document.getElementById("childAge").value);
    const password = document.getElementById("childPassword").value;

    const { data, error } = await supabase
      .from("children")
      .insert([
        {
          firstName,
          lastName,
          email,
          age,
          password,
          progress: { gamesCompleted: 0, quizzesCompleted: 0 }
        }
      ]);

    if (error) {
      console.error(error);
      alert("❌ Error: " + error.message);
      return;
    }

    alert("✅ Child registered successfully!");
    localStorage.setItem("childEmail", email);
    window.location.href = "childDashboard.html";
  });

  // ===================== Parent Sign Up =====================
  signupParentForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const parentEmail = document.getElementById("ParentEmail").value.trim().toLowerCase();
    const parentPassword = document.getElementById("parentPassword").value.trim();
    const childEmail = document.getElementById("childEmailParent").value.trim().toLowerCase();
    const childAge = document.getElementById("childAgeParent").value;

    // تحقق أن الطفل موجود في جدول children
    const { data: childData, error: childError } = await supabase
      .from("children")
      .select("email")
      .eq("email", childEmail)
      .single();

    if (childError || !childData) {
      alert("❌ Child not found. Please make sure your child has an account first.");
      return;
    }

    const { error } = await supabase.from("parents").insert([
      { email: parentEmail, password: parentPassword, childEmail, childAge }
    ]);

    if (error) {
      console.error(error);
      alert("❌ Error creating parent account!");
      return;
    }

    alert("✅ Parent account created successfully!");
    signupParentForm.reset();
  });

  // ===================== Parent Login =====================
  loginParentForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginParentEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginParentPassword").value.trim();

    const { data, error } = await supabase
      .from("parents")
      .select("*")
      .eq("email", email)
      .eq("password", password)
      .single();

    if (error || !data) {
      alert("❌ Invalid email or password!");
      return;
    }

    localStorage.setItem("parentEmail", email);
    window.location.href = "parentDashboard.html";
  });

  // ======= Back Buttons =======
  const backFromChildSignup = document.getElementById("backFromChildSignup");
  if (backFromChildSignup) {
    backFromChildSignup.addEventListener("click", () => {
      signupChildForm.style.display = "none";
      document.getElementById("roleSelection").style.display = "block";
      formTitle.textContent = "Select Your Role";
    });
  }

  const backFromParentLogin = document.getElementById("backFromParentLogin");
  const backFromParentSignup = document.getElementById("backFromParentSignup");

  if (backFromParentLogin) {
    backFromParentLogin.addEventListener("click", () => {
      loginParentForm.style.display = "none";
      document.getElementById("parentOptions").style.display = "block";
      formTitle.textContent = "Parent Options";
    });
  }

  if (backFromParentSignup) {
    backFromParentSignup.addEventListener("click", () => {
      signupParentForm.style.display = "none";
      document.getElementById("parentOptions").style.display = "block";
      formTitle.textContent = "Parent Options";
    });
  }

  // ===================== Teacher Sign Up =====================
  signupTeacherForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("teacherEmail").value.trim().toLowerCase();
    const password = document.getElementById("teacherPassword").value.trim();

    const { data, error } = await supabase
      .from("teachers")
      .insert([{ email, password }]);

    if (error) {
      console.error(error);
      alert("❌ Error: " + error.message);
      return;
    }

    alert("✅ Teacher registered successfully!");
    window.location.href = "teacherDashboard.html";
  });
});