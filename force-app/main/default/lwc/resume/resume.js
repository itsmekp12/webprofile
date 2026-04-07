import { LightningElement } from 'lwc';

// Use enum-like constant for tab names to avoid string literals
const TAB = Object.freeze({
    ABOUT: 'about',
    EXPERIENCE: 'experience',
    PROJECTS: 'projects',
    SKILLS: 'skills',
    EDUCATION: 'education',
    OTHER: 'other'
});

export default class Resume extends LightningElement {
    // Single source of truth for active tab
    activeTab = TAB.ABOUT;
    _lastFocusedTab = null;

    // Computed getters for template conditions
    get isAbout() { return this.activeTab === TAB.ABOUT; }
    get isExperience() { return this.activeTab === TAB.EXPERIENCE; }
    get isProjects() { return this.activeTab === TAB.PROJECTS; }
    get isSkills() { return this.activeTab === TAB.SKILLS; }
    get isEducation() { return this.activeTab === TAB.EDUCATION; }
    get isOther() { return this.activeTab === TAB.OTHER; }

    // Pass selectedTab to child sideBar
    get selectedTab() {
        return this.activeTab;
    }

    // Handle child event and update state
    tabchangehandle(event){
        const nextTab = event?.detail?.tab;
        // guard against invalid values
        if (Object.values(TAB).includes(nextTab)) {
            this.activeTab = nextTab;
        }
    }

    renderedCallback() {
        if (this._lastFocusedTab !== this.activeTab) {
            this._lastFocusedTab = this.activeTab;
            // Focus the heading in the newly activated section
            const heading = this.template.querySelector('[data-section-heading]');
            if (heading) {
                heading.focus();
            }
        }
    }
}
