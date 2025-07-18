import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class OrangeHRMSearchPage extends BasePage {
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
    this.defaultUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';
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

  // Validations
  async assertSearchFieldVisible() {
    await expect(this.page.locator(this.searchField)).toBeVisible();
  }

  async assertSearchFieldEmpty() {
    await expect(this.page.locator(this.searchField)).toHaveValue('');
  }

  async assertSearchFieldHasValue(expectedValue: string) {
    await expect(this.page.locator(this.searchField)).toHaveValue(expectedValue);
  }

  async assertSearchResultsVisible() {
    await expect(this.page.locator(this.searchResults)).toBeVisible();
  }

  async assertNoResultsMessageVisible() {
    await expect(this.page.locator(this.noResultsMessage)).toBeVisible();
  }

  async assertSearchResultContains(expectedText: string) {
    await expect(this.page.locator(this.searchResults)).toContainText(expectedText);
  }

  async assertMenuVisible(menuName: string) {
    const menuLocator = this.getMenuLocator(menuName);
    await expect(this.page.locator(menuLocator)).toBeVisible();
  }

  async assertMenuNotVisible(menuName: string) {
    const menuLocator = this.getMenuLocator(menuName);
    await expect(this.page.locator(menuLocator)).not.toBeVisible();
  }

  async assertSearchIconVisible() {
    await expect(this.page.locator(this.searchIcon)).toBeVisible();
  }

  // Helper methods
  private getMenuLocator(menuName: string): string {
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
    return menuMap[menuName] || '';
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