using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class DonneesDemoDouala : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<decimal>(
                name: "Prix",
                table: "Plats",
                type: "numeric(10,2)",
                precision: 10,
                scale: 2,
                nullable: true,
                oldClrType: typeof(decimal),
                oldType: "numeric(6,2)",
                oldPrecision: 6,
                oldScale: 2,
                oldNullable: true);

            // Euros vers FCFA (parité fixe 655,957), arrondis aux 500 FCFA. Le seuil épargne un prix déjà saisi en FCFA.
            migrationBuilder.Sql("""
                UPDATE "Plats" SET "Prix" = ROUND("Prix" * 655.957 / 500) * 500 WHERE "Prix" < 500;
                """);

            migrationBuilder.Sql("""
                UPDATE "ContactInfos"
                SET "Adresse" = '123, rue de l''Exemple, Douala, Cameroun',
                    "Telephone" = '+237 600 00 00 00',
                    "Email" = 'contact@resto.example',
                    "Latitude" = 4.0511,
                    "Longitude" = 9.7679,
                    "DateMaj" = NOW()
                WHERE "Adresse" LIKE '%Paris%';
                """);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Retour approximatif en euros : l'arrondi aux 500 FCFA ne s'inverse pas. Les coordonnées ne sont pas rétablies.
            migrationBuilder.Sql("""
                UPDATE "Plats" SET "Prix" = ROUND("Prix" / 655.957, 2);
                """);

            migrationBuilder.AlterColumn<decimal>(
                name: "Prix",
                table: "Plats",
                type: "numeric(6,2)",
                precision: 6,
                scale: 2,
                nullable: true,
                oldClrType: typeof(decimal),
                oldType: "numeric(10,2)",
                oldPrecision: 10,
                oldScale: 2,
                oldNullable: true);
        }
    }
}
