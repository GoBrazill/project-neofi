import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc'
import { BehaviorSubject, Subject } from 'rxjs';

const oAtuhConfig: AuthConfig = {
    issuer: 'https://accounts.google.com',
    strictDiscoveryDocumentValidation: false,
    redirectUri: window.location.origin,
    clientId: '445215379874-vlqc7ledl25t4ejvhr11ms85eq6i3j1o.apps.googleusercontent.com',
    scope: 'openid profile email'
}

export interface userInfo {
    info: {
        sub: string,
        email: string,
        name: string,
        picture: string
    }

}

@Injectable({
    providedIn: 'root',
})
export class GoogleApi {

    userProfileSubject = new BehaviorSubject<userInfo | null>(null)

    constructor(private readonly oAuthService: OAuthService, private ngZone: NgZone, private router: Router) {
        oAuthService.configure(oAtuhConfig)
        oAuthService.loadDiscoveryDocument().then(() => {
            oAuthService.tryLoginImplicitFlow().then(() => {
                if (oAuthService.hasValidAccessToken()) {
                    oAuthService.loadUserProfile().then((userProfile) => {
                        console.log(JSON.stringify(userProfile));
                        this.userProfileSubject.next(userProfile as userInfo)
                        this.isLoggedIn()
                        this.ngZone.run(() => {
                            this.router.navigate(['logged-in'])
                        })
                    })
                }

            })
        })
    }

    login() {
        this.oAuthService.initLoginFlow()
    }

    isLoggedIn(): boolean {
        return this.oAuthService.hasValidAccessToken()
    }

    signOut() {
        this.oAuthService.logOut()
    }

}
