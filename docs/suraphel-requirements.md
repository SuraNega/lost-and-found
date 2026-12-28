# Requirements: Users and Login

Name: Suraphel Nega

These requirements cover register, log in, log out and profile.

## Register

1. A visitor can create an account by entering a name, email and password, and typing the password a second time.
2. All four fields are required. If one is empty, the website shows a message next to that field and does not create the account.
3. If the email is not in a valid format, such as `sara@` or `sara.com`, the website shows "Enter a valid email".
4. If the email already belongs to an account, the website shows "This email is already registered" and does not create a second account.
5. The password must have at least 8 characters. If it is shorter, the website shows "Password must be at least 8 characters".
6. If the two passwords are different, the website shows "Passwords do not match".
7. Every new account gets the role `student`. The visitor cannot choose the role on the register form.
8. After a successful registration, the website opens the login page and shows "Account created. Please log in".

## Log in

9. A registered user can log in with their email and password.
10. If the email or password is wrong, the website shows "Wrong email or password". It does not say which one is wrong.
11. After a successful login, the website opens the home page and shows the user's name in the menu.
12. The user stays logged in after refreshing the page.
13. If a visitor who is not logged in opens a page that needs an account, the website sends them to the login page.

## Log out

14. A logged-in user can log out from the menu on any page.
15. After logging out, the website opens the login page, and the user must log in again to open their profile.

## Profile

16. A logged-in user can open their profile and see their name, email and role.
17. The user can change their name. After saving, the new name appears on the profile and in the menu.
18. If the user tries to save an empty name, the website shows a message and keeps the old name.
19. The user cannot change their email or role.
20. A user can open only their own profile, not another user's.
