import {Page,Locator,expect} from '@playwright/test';
import {config} from '../../../config/environment';
import {BasePage_SOLID} from './BasePage_SOLID';

export class SortProductsPage extends BasePage_SOLID
{
    readonly sortProductsDd : Locator;

    constructor(page:Page)
    {
        super(page);
        this.sortProductsDd = page.getByRole('combobox', {name: "Sort products"});
    }
    async goto(): Promise<void>
    {
        await this.navigate(`${config.baseUrl}${config.loginPath}`);
    }

    async isLoaded(): Promise<void>
    {
        await expect(this.sortProductsDd.waitFor({state: 'visible'}));
    }
  

    }
