package config1;

import org.hibernate.dialect.identity.IdentityColumnSupportImpl;

public class SQL extends IdentityColumnSupportImpl {

    @Override
    public boolean supportsIdentityColumns() {
        return true;
    }

    @Override
    public boolean hasDataTypeInIdentityColumn() {
        // SQLite does not require data type for identity columns
        return false;
    }

    @Override
    public String getIdentityColumnString(int type) {
        // Use "integer" for ID column
        return "integer";
    }

    @Override
    public String getIdentitySelectString(String table, String column, int type) {
        // SQLite way of getting last inserted row ID
        return "select last_insert_rowid()";
    }
}
