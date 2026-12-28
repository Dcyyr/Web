/* ============================================================
   Register.js — 注册页面脚本
   ============================================================ */

(function () {
    'use strict';

    /* ---- DOM 引用 ---- */
    const form = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const agreeCheckbox = document.getElementById('agreeTerms');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const agreeError = document.getElementById('agreeError');

    const toggleBtn = document.getElementById('togglePassword');
    const submitBtn = form.querySelector('.register-submit');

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
    usernameInput.addEventListener('input', () => usernameError.classList.remove('show'));
    emailInput.addEventListener('input', () => emailError.classList.remove('show'));
    passwordInput.addEventListener('input', () => passwordError.classList.remove('show'));
    confirmPasswordInput.addEventListener('input', () => confirmPasswordError.classList.remove('show'));
    agreeCheckbox.addEventListener('change', () => agreeError.classList.remove('show'));

    /* ---- 表单提交 ---- */
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 重置所有错误
        [usernameError, emailError, passwordError, confirmPasswordError, agreeError]
            .forEach(el => el.classList.remove('show'));

        let isValid = true;

        // 验证用户名
        const username = usernameInput.value.trim();
        if (!username || username.length < 2) {
            usernameError.classList.add('show');
            isValid = false;
        }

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

        // 验证确认密码
        const confirmPassword = confirmPasswordInput.value.trim();
        if (!confirmPassword) {
            confirmPasswordError.textContent = '请再次输入密码';
            confirmPasswordError.classList.add('show');
            isValid = false;
        } else if (password && confirmPassword !== password) {
            confirmPasswordError.textContent = '两次密码不一致';
            confirmPasswordError.classList.add('show');
            isValid = false;
        }

        // 验证协议
        if (!agreeCheckbox.checked) {
            agreeError.classList.add('show');
            isValid = false;
        }

        if (!isValid) return;

        // 注册中状态
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 注册中...';
        submitBtn.disabled = true;

        // 模拟请求 → 跳转主页
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1000);
    });

})();