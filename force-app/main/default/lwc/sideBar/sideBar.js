import { LightningElement, api } from 'lwc';
import myImage from '@salesforce/resourceUrl/myPic';

export default class SideBar extends LightningElement {
    @api selectedtab;

    myImageUrl = myImage;

    // Active state helpers
    get aboutClass() { return this.selectedtab === 'about' ? 'sidebar-tab is-active' : 'sidebar-tab'; }
    get experienceClass() { return this.selectedtab === 'experience' ? 'sidebar-tab is-active' : 'sidebar-tab'; }
    get projectsClass() { return this.selectedtab === 'projects' ? 'sidebar-tab is-active' : 'sidebar-tab'; }
    get skillsClass() { return this.selectedtab === 'skills' ? 'sidebar-tab is-active' : 'sidebar-tab'; }
    get educationClass() { return this.selectedtab === 'education' ? 'sidebar-tab is-active' : 'sidebar-tab'; }
    get otherClass() { return this.selectedtab === 'other' ? 'sidebar-tab is-active' : 'sidebar-tab'; }

    // ARIA current helpers
    get ariaCurrentAbout() { return this.selectedtab === 'about' ? 'page' : null; }
    get ariaCurrentExperience() { return this.selectedtab === 'experience' ? 'page' : null; }
    get ariaCurrentProjects() { return this.selectedtab === 'projects' ? 'page' : null; }
    get ariaCurrentSkills() { return this.selectedtab === 'skills' ? 'page' : null; }
    get ariaCurrentEducation() { return this.selectedtab === 'education' ? 'page' : null; }
    get ariaCurrentOther() { return this.selectedtab === 'other' ? 'page' : null; }

    handleAbout(event){
        const selectedEvent = new CustomEvent("tabchange", {
            detail: {
                tab: 'about'
            }
            });
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
    }
    handleExperience(event){
        const selectedEvent = new CustomEvent("tabchange", {
            detail: {
                tab: 'experience'
            }
            });
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
    }
    handleProjects(event){
        const selectedEvent = new CustomEvent("tabchange", {
            detail: {
                tab: 'projects'
            }
            });
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
    }
    handleSkills(event){
        const selectedEvent = new CustomEvent("tabchange", {
            detail: {
                tab: 'skills'
            }
            });
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
    }
    handleEducation(event){
        const selectedEvent = new CustomEvent("tabchange", {
            detail: {
                tab: 'education'
            }
            });
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
    }
    handleOther(event){
        const selectedEvent = new CustomEvent("tabchange", {
            detail: {
                tab: 'other'
            }
            });
        // Dispatches the event.
        this.dispatchEvent(selectedEvent);
    }
}
