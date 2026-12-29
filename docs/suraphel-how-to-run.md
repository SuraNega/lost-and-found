# How to run and test the Register form

You need Node.js 22.12 or newer. Commit and push your own work first.

## 1. Get my branch

In the `lost-and-found` folder:

```bash
git fetch
git checkout suraphel
git pull
```

## 2. Start the website

```bash
cd client
npm install
npm run dev
```

You do not need to start the server. The Register form does not use it yet.

## 3. Open the form

Open http://localhost:5173/users/register, or click **Users and Login** in the menu.

If the terminal shows a different address, use that one and add `/users/register`.

## 4. Test it

Check the form against requirements 1 to 8 in [suraphel-requirements.md](suraphel-requirements.md).

- `sara@example.com` is already registered, so use it to test requirement 4.
- New accounts are lost when you refresh the page, because there is no database yet.
- The login page only shows the success message. Logging in is not built yet.

Send me the list of problems you find.

## 5. Go back to your own branch

Press `Ctrl+C` to stop the website, then:

```bash
cd ..
git checkout yourname
```
