import { Pipe, PipeTransform } from '@angular/core';
import { Base64Service } from '../../core/services/base64.service';

@Pipe({
  name: 'base64',
  standalone: true,
})
export class Base64Pipe implements PipeTransform {
  constructor(private base64Service: Base64Service) {}

  transform(value: string, decode = true): string {
    return decode ? this.base64Service.decode(value) : this.base64Service.encode(value);
  }
}