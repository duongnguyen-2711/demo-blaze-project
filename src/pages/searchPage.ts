import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { getBaseUrl } from '../config/env';

export class SearchPage extends BasePage {
  // Locators
  private readonly searchField = '[placeholder="Search"]';
  private readonly searchBtn = '.oxd-main-menu-item';
  private readonly adminMenu = '[data-v-0bccabb9]:has-text("Admin")';
  private readonly pimMenu = '[data-v-0bccabb9]:has-text("PIM")';
  private readonly leaveMenu = '[data-v-0bccabb9]:has-text("Leave")';
  private readonly timeMenu = '[data-v-0bccabb9]:has-text("Time")';
  private readonly recruitmentMenu = '[data-v-0bccabb9]:has-text("Recruitment")';
  private readonly myInfoMenu = '[data-v-0bccabb9]:has-text("My Info")';
  private readonly performanceMenu = '[data-v-0bccabb9]:has-text("Performance")';
  private readonly dashboardMenu = '[data-v-0bccabb9]:has-text("Dashboard")';
  private readonly directoryMenu = '[data-v-0bccabb9]:has-text("Directory")';
  private readonly maintenanceMenu = '[data-v-0bccabb9]:has-text("Maintenance")';
  private readonly buzzMenu = '[data-v-0bccabb9]:has-text("Buzz")';
  private readonly searchResults = '.oxd-main-menu-item';
  private readonly noResultsMessage = '.oxd-text--p';
  private readonly searchIcon = '.oxd-input-group__append';

  constructor(page: Page) {
    super(page);
    this.defaultUrl = `${getBaseUrl()}/web/index.php/dashboard/index`;
  }

  // Locator getters
  get searchFieldLocator() {
    return this.page.locator(this.searchField);
  }

  get searchBtnLocator() {
    return this.page.locator(this.searchBtn);
  }

  get searchResultsLocator() {
    return this.page.locator(this.searchResults);
  }

  get noResultsMessageLocator() {
    return this.page.locator(this.noResultsMessage);
  }

  get searchIconLocator() {
    return this.page.locator(this.searchIcon);
  }

  // Navigation
  async goto() {
    await super.goto();
  }

  // Actions
  async fillSearchField(searchTerm: string) {
    await this.type(this.searchField, searchTerm);
  }

  async clickSearchBtn() {
    await this.click(this.searchBtn);
  }

  async clickSearchIcon() {
    await this.click(this.searchIcon);
  }

  async clearSearchField() {
    await this.page.locator(this.searchField).clear();
  }

  // Menu navigation
  async clickAdminMenu() {
    await this.click(this.adminMenu);
  }

  async clickPIMMenu() {
    await this.click(this.pimMenu);
  }

  async clickLeaveMenu() {
    await this.click(this.leaveMenu);
  }

  async clickTimeMenu() {
    await this.click(this.timeMenu);
  }

  async clickRecruitmentMenu() {
    await this.click(this.recruitmentMenu);
  }

  async clickMyInfoMenu() {
    await this.click(this.myInfoMenu);
  }

  async clickPerformanceMenu() {
    await this.click(this.performanceMenu);
  }

  async clickDashboardMenu() {
    await this.click(this.dashboardMenu);
  }

  async clickDirectoryMenu() {
    await this.click(this.directoryMenu);
  }

  async clickMaintenanceMenu() {
    await this.click(this.maintenanceMenu);
  }

  async clickBuzzMenu() {
    await this.click(this.buzzMenu);
  }

  // Search workflow
  async search(searchTerm: string) {
    await this.fillSearchField(searchTerm);
    await this.clickSearchIcon();
  }

  // Helper methods
  getMenuLocator(menuName: string) {
    const menuMap: { [key: string]: string } = {
      'Admin': this.adminMenu,
      'PIM': this.pimMenu,
      'Leave': this.leaveMenu,
      'Time': this.timeMenu,
      'Recruitment': this.recruitmentMenu,
      'My Info': this.myInfoMenu,
      'Performance': this.performanceMenu,
      'Dashboard': this.dashboardMenu,
      'Directory': this.directoryMenu,
      'Maintenance': this.maintenanceMenu,
      'Buzz': this.buzzMenu
    };
    const selector = menuMap[menuName] || '';
    return this.page.locator(selector);
  }

  // Wait for elements
  async waitForSearchField() {
    await this.page.waitForSelector(this.searchField);
  }

  async waitForSearchResults() {
    await this.page.waitForSelector(this.searchResults);
  }

  async waitForNoResultsMessage() {
    await this.page.waitForSelector(this.noResultsMessage);
  }

  // Get search results count
  async getSearchResultsCount(): Promise<number> {
    const results = await this.page.locator(this.searchResults).count();
    return results;
  }

  // Get search results text
  async getSearchResultsText(): Promise<string[]> {
    const results = await this.page.locator(this.searchResults).allTextContents();
    return results;
  }
} 