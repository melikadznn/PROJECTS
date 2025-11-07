<?php
include 'db.php'; // فایل اتصال به دیتابیس

// بررسی اینکه آیا درخواست از طریق متد POST ارسال شده و متغیر 'email' وجود دارد
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['email'])) {
    // 1. دریافت و پاکسازی ایمیل
    // FILTER_SANITIZE_EMAIL کاراکترهای نامعتبر رو حذف میکنه
    $raw_email = $_POST['email'];
    $email = filter_var($raw_email, FILTER_SANITIZE_EMAIL);

    // 2. اعتبار سنجی ایمیل (بررسی فرمت صحیح ایمیل)
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "<p style='color: red;'>لطفاً یک آدرس ایمیل معتبر وارد کنید.</p>";
    } else {
        // 3. آماده‌سازی کوئری SQL با استفاده از Prepared Statements برای جلوگیری از SQL Injection
        // 'INSERT IGNORE' سعی می‌کند درج کند، اما اگر رکورد تکراری (UNIQUE) باشد، خطا نمی‌دهد و فقط نادیده می‌گیرد.
        // اگر می‌خواهید پیام خطای "ایمیل قبلا ثبت شده" را نمایش دهید، از 'INSERT INTO' استفاده کنید و بررسی $stmt->errno == 1062 را انجام دهید.
        $stmt = $conn->prepare("INSERT INTO emails (email) VALUES (?)");

        // بررسی خطای آماده‌سازی کوئری
        if ($stmt === false) {
            echo "<p style='color: red;'>خطا در آماده‌سازی کوئری: " . $conn->error . "</p>";
        } else {
            // 4. اتصال پارامتر (s برای رشته String)
            $stmt->bind_param("s", $email);

            // 5. اجرای کوئری
            if ($stmt->execute()) {
                // بررسی تعداد ردیف‌های تحت تأثیر (برای INSERT IGNORE)
                if ($stmt->affected_rows > 0) {
                    echo "<p style='color: green;'>ایمیل با موفقیت ذخیره شد!</p>";
                } else {
                    echo "<p style='color: orange;'>این ایمیل قبلاً ثبت شده است.</p>";
                }
            } else {
                // اگر از INSERT INTO استفاده کرده بودیم و خطای تکراری بود
                if ($conn->errno == 1062) { // کد خطای UNIQUE key constraint در MySQL
                    echo "<p style='color: orange;'>این ایمیل قبلاً ثبت شده است.</p>";
                } else {
                    echo "<p style='color: red;'>خطا در ذخیره ایمیل: " . $stmt->error . "</p>";
                }
            }

            // 6. بستن Statement
            $stmt->close();
        }
    }
} else {
    // اگر فرم به درستی ارسال نشده یا مستقیماً به این صفحه دسترسی پیدا شده است
    echo "<p style='color: blue;'>لطفاً ایمیل خود را از طریق فرم ارسال کنید.</p>";
}

// 7. بستن اتصال به دیتابیس
$conn->close();
?>