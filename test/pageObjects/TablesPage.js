import BasePage from '../../framework/page/BasePage.js';
import { Label, Table } from '../../framework/elements/index.js';

class TablesPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="Data Tables"]', 'Data Tables heading'), 'Sortable Data Tables Page');

        this.exampleOneTable = new Table('//table[@id="table1"]', 'Example 1 table');
    }

    async getDuesSum() {
        const rows = await this.exampleOneTable.parseTableContent();
        return rows
            .map((row) => parseFloat(row['Due'].replace('$', '')))
            .reduce((sum, due) => sum + due, 0);
    }
}

export default new TablesPage();
