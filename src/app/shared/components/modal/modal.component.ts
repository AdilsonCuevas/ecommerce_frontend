import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          class="absolute inset-0 bg-black/50 backdrop-blur-sm"
          (click)="onClose.emit()"
        ></div>
        <div class="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 animate-modal">
          <button
            (click)="onClose.emit()"
            class="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
          <ng-content></ng-content>
        </div>
      </div>
    }
  `,
  styles: [`
    @keyframes modal {
      from { opacity: 0; transform: scale-95; }
      to { opacity: 1; transform: scale-100; }
    }
    .animate-modal { animation: modal 0.2s ease-out; }
  `]
})
export class ModalComponent {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();
}