
// ==========================================
// RAE COOPERATIVE BACKEND
// SUPABASE CONNECTION
// ==========================================
const SUPABASE_URL = "https://sxibzfbvujfcexgprrhp.supabase.co";

const SUPABASE_KEY = "sb_publishable_3KeAP7M08Isb3GY8IWo7Lg_s54tECSx";

const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ==========================================
// GENERAL MESSAGE FUNCTION
// ==========================================

function showMessage(elementId, message, success = false) {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.style.color = success ? "green" : "red";
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}


// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==========================================
// FAQ ACCORDION
// ==========================================

document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
        const answer = button.nextElementSibling;

        if (answer) {
            answer.classList.toggle("active");
        }
    });
});


// ==========================================
// PASSWORD VISIBILITY
// ==========================================

const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {
    togglePassword.addEventListener("click", () => {
        const password = document.getElementById("loginPassword");

        if (password) {
            password.type =
                password.type === "password" ? "text" : "password";
        }
    });
}


// ==========================================
// REGISTER MEMBER
// ==========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = document.getElementById("registerButton");

        const fullName = registerForm.querySelector(
            '[name="fullName"]'
        )?.value.trim();

        const phone = registerForm.querySelector(
            '[name="phone"]'
        )?.value.trim();

        const email = registerForm.querySelector(
            '[name="email"]'
        )?.value.trim();

        const address = registerForm.querySelector(
            '[name="address"]'
        )?.value.trim();

        const state = registerForm.querySelector(
            '[name="state"]'
        )?.value.trim();

        const lga = registerForm.querySelector(
            '[name="lga"]'
        )?.value.trim();

        const occupation = registerForm.querySelector(
            '[name="occupation"]'
        )?.value.trim();

        const interest = registerForm.querySelector(
            '[name="interest"]'
        )?.value.trim();

        const referral = registerForm.querySelector(
            '[name="referral"]'
        )?.value.trim();

        const password = document.getElementById(
            "registerPassword"
        )?.value;

        const confirmPassword = document.getElementById(
            "confirmPassword"
        )?.value;

        const terms = document.getElementById(
            "termsAgreement"
        );

        if (!fullName || !phone || !email || !password) {
            showMessage(
                "registerMessage",
                "Please complete all required fields."
            );
            return;
        }

        if (password.length < 8) {
            showMessage(
                "registerMessage",
                "Password must contain at least 8 characters."
            );
            return;
        }

        if (password !== confirmPassword) {
            showMessage(
                "registerMessage",
                "Your passwords do not match."
            );
            return;
        }

        if (terms && !terms.checked) {
            showMessage(
                "registerMessage",
                "Please accept the terms and conditions."
            );
            return;
        }

        if (button) {
            button.disabled = true;
            button.textContent = "Creating account...";
        }

        try {
            const { data, error } = await client.auth.signUp({
                email: email,
                password: password,

                options: {
                    data: {
                        full_name: fullName,
                        phone: phone,
                        address: address,
                        state: state,
                        lga: lga,
                        occupation: occupation,
                        interest: interest,
                        referral: referral
                    },

                    emailRedirectTo: window.location.origin +
                        "/login.html"
                }
            });

            if (error) throw error;

            if (data.user && data.session) {
                showMessage(
                    "registerMessage",
                    "Your account has been created. Your membership application is pending approval.",
                    true
                );
            } else {
                showMessage(
                    "registerMessage",
                    "Registration successful. Please check your email to confirm your account."
                );
            }

            registerForm.reset();

        } catch (error) {
            showMessage(
                "registerMessage",
                error.message
            );

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = "Create Account";
            }
        }
    });
}


// ==========================================
// MEMBER LOGIN
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById(
            "loginEmail"
        )?.value.trim();

        const password = document.getElementById(
            "loginPassword"
        )?.value;

        try {
            showMessage("loginMessage", "Signing in...", true);

            const { data, error } = await client.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) throw error;

            showMessage(
                "loginMessage",
                "Login successful!",
                true
            );

            window.location.href = "dashboard.html";

        } catch (error) {
            showMessage(
                "loginMessage",
                error.message
            );
        }
    });
}


// ==========================================
// MEMBER LOGOUT
// ==========================================

async function logoutMember() {
    const { error } = await client.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "login.html";
}


// ==========================================
// CHECK CURRENT USER
// ==========================================

async function getCurrentUser() {
    const { data, error } = await client.auth.getUser();

    if (error || !data.user) {
        return null;
    }

    return data.user;
}


// ==========================================
// PROTECT MEMBER PAGES
// ==========================================

async function protectMemberPage() {
    const user = await getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
        return null;
    }

    return user;
}


// ==========================================
// GET MEMBER PROFILE
// ==========================================

async function getMemberProfile() {
    const user = await getCurrentUser();

    if (!user) return null;

    const { data, error } = await client
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    if (error) {
        console.error(error.message);
        return null;
    }

    return data;
}


// ==========================================
// FORGOT PASSWORD
// ==========================================

const forgotPasswordForm = document.getElementById(
    "forgotPasswordForm"
);

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById(
            "recoveryEmail"
        )?.value.trim();

        try {
            const { error } = await client.auth.resetPasswordForEmail(
                email,
                {
                    redirectTo: window.location.origin +
                        "/reset-password.html"
                }
            );

            if (error) throw error;

            showMessage(
                "forgotMessage",
                "If an account exists for that email, a password recovery link will be sent.",
                true
            );

        } catch (error) {
            showMessage(
                "forgotMessage",
                error.message
            );
        }
    });
}


// ==========================================
// UPDATE PASSWORD
// ==========================================

async function updateMemberPassword(newPassword) {
    if (!newPassword || newPassword.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    const { error } = await client.auth.updateUser({
        password: newPassword
    });

    if (error) {
        alert(error.message);
        return;
    }

    alert("Your password has been updated.");

    window.location.href = "login.html";
}


// ==========================================
// MEMBERSHIP ENQUIRY FORM
// ==========================================

const membershipForm = document.getElementById(
    "membershipForm"
);

if (membershipForm) {
    membershipForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const getValue = name =>
            membershipForm.querySelector(
                `[name="${name}"]`
            )?.value.trim() || "";

        const enquiry = {
            full_name: getValue("fullName"),
            phone: getValue("phone"),
            email: getValue("email"),
            occupation: getValue("occupation"),
            address: getValue("address"),
            state: getValue("state"),
            interest: getValue("interest"),
            message: getValue("additionalInformation")
        };

        try {
            const { error } = await client
                .from("membership_enquiries")
                .insert([enquiry]);

            if (error) throw error;

            showMessage(
                "membershipMessage",
                "Your membership enquiry has been submitted successfully.",
                true
            );

            membershipForm.reset();

        } catch (error) {
            showMessage(
                "membershipMessage",
                error.message
            );
        }
    });
}


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const getValue = name =>
            contactForm.querySelector(
                `[name="${name}"]`
            )?.value.trim() || "";

        const messageData = {
            name: getValue("name"),
            email: getValue("email"),
            phone: getValue("phone"),
            subject: getValue("subject"),
            message: getValue("message")
        };

        try {
            const { error } = await client
                .from("contact_messages")
                .insert([messageData]);

            if (error) throw error;

            showMessage(
                "contactMessageStatus",
                "Your message has been sent successfully.",
                true
            );

            contactForm.reset();

        } catch (error) {
            showMessage(
                "contactMessageStatus",
                error.message
            );
        }
    });
}


// ==========================================
// CHECK ADMIN STATUS
// ==========================================

async function isAdmin() {
    const profile = await getMemberProfile();

    return profile?.role === "admin";
}


// ==========================================
// ADMIN APPROVE MEMBER
// ==========================================

async function approveMember(applicationId, userId) {

    if (!(await isAdmin())) {
        alert("Access denied.");
        return;
    }

    const { error: applicationError } = await client
        .from("membership_applications")
        .update({ status: "approved" })
        .eq("id", applicationId);

    if (applicationError) {
        alert(applicationError.message);
        return;
    }

    const { error: profileError } = await client
        .from("profiles")
        .update({ status: "approved" })
        .eq("id", userId);

    if (profileError) {
        alert(profileError.message);
        return;
    }

    alert("Member approved successfully.");
}


// ==========================================
// ADMIN REJECT APPLICATION
// ==========================================

async function rejectApplication(applicationId) {

    if (!(await isAdmin())) {
        alert("Access denied.");
        return;
    }

    const { error } = await client
        .from("membership_applications")
        .update({ status: "rejected" })
        .eq("id", applicationId);

    if (error) {
        alert(error.message);
        return;
    }

    alert("Application rejected.");
}


// ==========================================
// ADMIN GET APPLICATIONS
// ==========================================

async function getAllApplications() {

    if (!(await isAdmin())) {
        alert("Access denied.");
        return [];
    }

    const { data, error } = await client
        .from("membership_applications")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error.message);
        return [];
    }

    return data;
}


// ==========================================
// ADMIN GET ALL MEMBERS
// ==========================================

async function getAllMembers() {

    if (!(await isAdmin())) {
        alert("Access denied.");
        return [];
    }

    const { data, error } = await client
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error.message);
        return [];
    }

    return data;
}


// ==========================================
// AUTHENTICATION STATE
// ==========================================

client.auth.onAuthStateChange((event, session) => {
    console.log("RAE authentication event:", event);
});
