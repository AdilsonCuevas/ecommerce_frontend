import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectAuthLoading, selectAuthError } from '../../store/auth.selectors';
import { register, clearError } from '../../store/auth.actions';
import { InputComponent } from '../../../../shared/components/input/input.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, InputComponent, ButtonComponent],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-50 relative overflow-hidden">
      <div class="absolute inset-0 opacity-30">
        <div class="absolute top-20 left-20 w-72 h-72 bg-emerald-200 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-20 right-20 w-96 h-96 bg-teal-200 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div class="relative z-10 w-full max-w-md px-6 py-12">
        <div class="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 md:p-10 transform transition-all hover:scale-[1.01]">
          <div class="text-center mb-8">
            <h1 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-600 bg-clip-text text-transparent">
              Crear Cuenta
            </h1>
            <p class="text-gray-500 mt-2">Únete a ShopNova</p>
          </div>

          @if (error$ | async; as error) {
            <div class="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm animate-shake">
              {{ error }}
            </div>
          }

          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <app-input
              label="Nombre"
              type="text"
              placeholder="Tu nombre"
              formControlName="name"
              [error]="getFieldError('name')"
            ></app-input>

            <app-input
              label="Email"
              type="email"
              placeholder="tu@email.com"
              formControlName="email"
              [error]="getFieldError('email')"
            ></app-input>

            <app-input
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              formControlName="password"
              [error]="getFieldError('password')"
            ></app-input>

            <app-input
              label="Confirmar Contraseña"
              type="password"
              placeholder="••••••••"
              formControlName="confirmPassword"
              [error]="getFieldError('confirmPassword')"
            ></app-input>

            <div class="mt-6">
              <app-button
                type="submit"
                [loading]="(loading$ | async) ?? false"
                [disabled]="!registerForm.valid"
                variant="primary"
                class="w-full"
              >
                Crear Cuenta
              </app-button>
            </div>
          </form>

          <p class="mt-6 text-center text-gray-600">
            ¿Ya tienes cuenta?
            <a routerLink="/auth/login" class="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
              Inicia sesión
            </a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-4px); }
      75% { transform: translateX(4px); }
    }
    .animate-shake { animation: shake 0.3s ease-in-out; }
  `]
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  registerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
  }, { validators: this.passwordMatchValidator });

  loading$ = this.store.select(selectAuthLoading);
  error$ = this.store.select(selectAuthError);

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
    }
    return null;
  }

  getFieldError(field: string): string {
    const control = this.registerForm.get(field);
    if (control?.touched && control?.errors) {
      if (control.errors['required']) return 'Este campo es requerido';
      if (control.errors['email']) return 'Email inválido';
      if (control.errors['minlength']) return 'Mínimo 6 caracteres';
      if (control.errors['passwordMismatch']) return 'Las contraseñas no coinciden';
    }
    return '';
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      const { name, email, password } = this.registerForm.value;
      console.log('ERRORS:', name);
      this.store.dispatch(register({ data: { name, email, password } }));
    }
  }
}