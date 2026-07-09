<?php
/* =====================================================
   SecureAuth UI
   AJAX Username & Email Availability Checker
   (Demo Version for Internship Task)
===================================================== */

/*
    Demo data.
    In a real application, these values would come
    from a database.
*/

$existingUsernames = [
    "admin",
    "administrator",
    "john",
    "bhargavi",
    "demo",
    "secureauth"
];

$existingEmails = [
    "admin@gmail.com",
    "john@gmail.com",
    "demo@gmail.com",
    "support@secureauth.com",
    "bhargavi@gmail.com"
];

/* ==========================================
        USERNAME CHECK
========================================== */

if (isset($_GET['username'])) {

    $username = strtolower(trim($_GET['username']));

    if (in_array($username, $existingUsernames)) {

        echo "<span class='error'>
                ❌ Username already exists
              </span>";

    } else {

        echo "<span class='success'>
                ✅ Username available
              </span>";

    }

    exit();
}

/* ==========================================
          EMAIL CHECK
========================================== */

if (isset($_GET['email'])) {

    $email = strtolower(trim($_GET['email']));

    if (in_array($email, $existingEmails)) {

        echo "<span class='error'>
                ❌ Email already registered
              </span>";

    } else {

        echo "<span class='success'>
                ✅ Email available
              </span>";

    }

    exit();
}

/* ==========================================
      DEFAULT RESPONSE
========================================== */

echo "";
?>