import { Component } from "@angular/core";
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from "@angular/forms";
import {Router, RouterModule} from "@angular/router"
import { AuthService } from "../../services/auth.service";

@Component({
    standalone: true,
    imports: [ReactiveFormsModule, RouterModule],
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrl:'./register.component.css'
})
export class RegisterComponent {    

    constructor(private auth: AuthService, private router: Router) {}

    form = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(6)])
    });

    errorMessage= '';

    async onSubmit() {
        if(!this.form.valid) return        
        console.log('Registro:', this.form.value)

        this.errorMessage = '';
        const {email, password} = this.form.value

        try {
            await this.auth.register(email!, password!);
            this.router.navigate(['/login'])
        } catch (error: any) {
            console.error(error);
            this.errorMessage = 'No se puede completar el registro. Intenta con otro correo'
        }
    }
}