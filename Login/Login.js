/* ============================================================
   Login.js — 登录页面脚本
   ============================================================ */

(function () {
    'use strict';

    /* ---- DOM 引用 ---- */
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const toggleBtn = document.getElementById('togglePassword');
    const submitBtn = form.querySelector('.login-submit');

    /* ---- 密码可见切换 ---- */
    if (toggleBtn && passwordInput) {
        const toggleIcon = toggleBtn.querySelector('i');
        toggleBtn.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            if (toggleIcon) {
                toggleIcon.className = isPassword
                    ? 'fa-solid fa-eye-slash'
                    : 'fa-solid fa-eye';
            }
        });
    }

    /* ---- 实时清除错误 ---- */
    emailInput.addEventListener('input', () => emailError.classList.remove('show'));
    passwordInput.addEventListener('input', () => passwordError.classList.remove('show'));

    /* ---- 表单提交 ---- */
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 重置
        emailError.classList.remove('show');
        passwordError.classList.remove('show');
        let isValid = true;

        // 验证邮箱
        const email = emailInput.value.trim();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            emailError.classList.add('show');
            isValid = false;
        }

        // 验证密码
        const password = passwordInput.value.trim();
        if (!password) {
            passwordError.textContent = '请输入密码';
            passwordError.classList.add('show');
            isValid = false;
        } else if (password.length < 6) {
            passwordError.textContent = '密码至少 6 位';
            passwordError.classList.add('show');
            isValid = false;
        }

        if (!isValid) return;

        // 登录中状态
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 登录中...';
        submitBtn.disabled = true;

        // 模拟请求 → 跳转主页
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 800);
    });

})();