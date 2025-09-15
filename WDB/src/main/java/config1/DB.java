package config1;

import org.hibernate.dialect.Dialect;
import org.hibernate.dialect.function.StandardSQLFunction;
import org.hibernate.type.StandardBasicTypes;

public class DB extends Dialect {
	public DB() {
        super();

        // Register some SQLite functions
        registerFunction("concat", new StandardSQLFunction("?1 || ?2", StandardBasicTypes.STRING));
        registerFunction("mod", new StandardSQLFunction("?1 % ?2", StandardBasicTypes.INTEGER));
        registerFunction("substr", new StandardSQLFunction("substr", StandardBasicTypes.STRING));
        registerFunction("substring", new StandardSQLFunction("substr", StandardBasicTypes.STRING));
    }

    private void registerFunction(String string, StandardSQLFunction standardSQLFunction) {
		// TODO Auto-generated method stub
		
	}

	public boolean supportsIdentityColumns() {
        return true;
    }
}
