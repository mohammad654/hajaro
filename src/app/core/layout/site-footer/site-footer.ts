import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_NAV } from '../../config/navigation.config';
import { SITE_CONFIG } from '../../config/site.config';
import { LocalePathPipe } from '../../i18n/current-locale';
import { ContactDetails } from '../../../shared/ui/contact-details';
import { Logo } from '../../../shared/ui/logo';
import { SocialLinks } from '../../../shared/ui/social-links';

@Component({
  selector: 'app-site-footer',
  imports: [LocalePathPipe, RouterLink, Logo, ContactDetails, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly brand = SITE_CONFIG;
  protected readonly columns = FOOTER_NAV;
  protected readonly year = new Date().getFullYear();
}
