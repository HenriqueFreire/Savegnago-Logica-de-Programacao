// Interpolação de strings com template literals (crase)

function createStringConnection(databaseName, user, pass) {
  console.log(
    `connect: DBCONNECT;user=${user};pass=${pass};initial_database=${databaseName}`
  );
}

createStringConnection("db_products", "Felipe", "9876");
