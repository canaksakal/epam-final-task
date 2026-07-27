const Page = require('./page');

class LoginPage extends Page {
    get inputUsername() {
        return $("//input[@id='user-name']");
    }

    get inputPassword() {
        return $("//input[@id='password']");
    }

    get btnLogin() {
        return $("//input[@value='Login']");
    }

    async login(username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnLogin.click();
    }

    open() {
        return super.open('/');
    }
}

module.exports = new LoginPage();
