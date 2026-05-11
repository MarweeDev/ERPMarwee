-- AlterTable
ALTER TABLE "companies" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "documents" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;
