import { Component, NgZone, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { CredentialResponse, PromptMomentNotification } from 'google-one-tap';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

declare var google: { accounts:  google.accounts };

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})

export class Header implements OnInit {

  isModalOpen = false

  printLocalStorage = () => {
    console.log(localStorage.getItem);
  } 

  toggleModal = () => {
    this.isModalOpen = !this.isModalOpen    
  }

  constructor (private fb: FormBuilder, private service: AuthService,private _ngZone: NgZone, private router:Router) {

  }

  ngOnInit(): void {
    (window as any).onGoogleLibraryLoad = () => {
      google.accounts.id.initialize({
        client_id: '445215379874-vlqc7ledl25t4ejvhr11ms85eq6i3j1o.apps.googleusercontent.com',
        callback: this.handleCredentialResponse.bind(this),
        auto_select: false,
        cancel_on_tap_outside: true
      })
      
      google.accounts.id.renderButton(
        document.getElementById('google-button')!,
        { theme: 'outline', size: 'large', width: 270, }
      )

      google.accounts.id.prompt((notification : PromptMomentNotification) => {})
    }
  }

  async handleCredentialResponse (res: CredentialResponse) {
    await this.service.LoginWithGoogle(res.credential).subscribe(
      (x: any) => {
        localStorage.setItem('token', x.token)
        // Código que redireciona o usuário depois de logar com o google
        this._ngZone.run(() => {
          this.router.navigate(['/logged-in'])
        })
      },
      (error: any) => {
        debugger
        console.log(error);
        
      }
    )
  }

}
