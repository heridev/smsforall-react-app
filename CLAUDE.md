# smsforall-react-app

React app of https://app.smsforall.org. It calls the Rails API at `REACT_APP_API_URL` + `/v1/`
(`src/app/apiRoutes.js`), repo `heridev/smsforall-rails-api`.

## End-to-end checks

The browser checks of this app live in the owner's private repo `heridev/personal-playwright`
(`apps/smsforall/`). They sign in, open the sent list, send one message through the form, register an account and
check the layout of the activation code page:

```bash
cd ~/projects/personal/personal-playwright
bin/run smsforall/sent-list              # signs in and reads the sent list, sends nothing
HEADED=1 bin/run smsforall/send-sms      # sends one message through the form, visible browser
HEADED=1 bin/run smsforall/pin-page-layout                 # renders the activation code page at two widths, writes nothing
HEADED=1 CONFIRM_REGISTER=1 bin/run smsforall/register     # registers one account and activates it with the emailed code
```

The tasks depend on these parts of the app. When one of them changes, update the task in the
same session:

| Part | Where | What the task uses |
|---|---|---|
| Login route and form | `src/app/main/auth/LoginConfig.js`, `Login.js` | `/auth/login`, `form[name="loginForm"]`, `input[name="email"]`, `input[name="password"]` |
| Session storage | `src/app/services/jwtService/jwtService.js` | `localStorage.authorizationToken`, `localStorage.authorizationClient` |
| New message form | `src/app/main/messages/NewTextMessage.js` | `/sms-notifications/new`, `input[name="sms_number"]`, `textarea[name="sms_content"]`, the submit button with `aria-label="Send"` |
| Sent list | `src/app/main/messages/messageRoutesConfig.js` | `/sms-notifications/list/out`, rows with the text `Content:` |
| Registration form | `src/app/main/auth/RegisterPage.js`, `src/app/common/CountryAutocompleteSelect.js` | `/auth/register`, `form[name="registerForm"]`, inputs `name`, `mobile_number`, `email`, `password`, `passwordConfirm`, `acceptTermsConditions`, `#country-international-code` with the option text `(MX) +52`, the button with `aria-label="Register account"` |
| Activation code page | `src/app/main/user/confirmationAccount/ConfirmPinNumberPage.js` | `/user/confirm-pin-page`, `input[name="user_pin_number"]`, the button with `aria-label="Confirm code"`, the email of the account as text, `.MuiCardContent-root` as the card |

## Services and where they are configured

The domain, the DNS records, the hosting, the email (Postmark for sending, the mailboxes of
`smsforall.org`) and every other external service are listed with their links in
`~/projects/personal/personal-docs/smsforall-rails-api/services.md` (private repo
`heridev/personal-docs`). Read it before answering "where do I configure X", and update it when
a service or a record changes.

## Deploy

Netlify builds `master` from this GitHub repository on every push (`netlify.toml`: Node 22,
`yarn build`, folder `build`). `REACT_APP_API_URL` is set in the Netlify site settings. Each
pull request gets a Netlify preview.
