import { LightningElement } from 'lwc';
import LinkedInLogo from '@salesforce/resourceUrl/LinkedInLogo';
import GmailLogo from '@salesforce/resourceUrl/GmailLogo';
import TrailheadLogo from '@salesforce/resourceUrl/trailhead';

export default class SocialBar extends LightningElement {
    LinkedIn=LinkedInLogo;
    Gmail=GmailLogo;
    Trailhead = TrailheadLogo;
}