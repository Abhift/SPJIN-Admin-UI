import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../../environments/environment';

/**
 * Prefixes a relative upload path (/uploads/...) with mediaBase when one is
 * configured. Both environments leave mediaBase empty so the browser requests
 * the file same-origin; the dev proxy and admin nginx forward /uploads.
 * Absolute URLs and empty values pass through unchanged.
 *
 * Usage in templates:  [src]="imageUrl | mediaUrl"
 */
@Pipe({ name: 'mediaUrl', standalone: true })
export class MediaUrlPipe implements PipeTransform {
  transform(url: string | null | undefined): string {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return environment.mediaBase + url;
  }
}
