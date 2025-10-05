-- CreateTable
CREATE TABLE "public"."Companies" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "companyNumber" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    "createdById" TEXT,
    "updatedById" TEXT,
    "deletedById" TEXT,

    CONSTRAINT "Companies_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Companies_email_key" ON "public"."Companies"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Companies_phone_key" ON "public"."Companies"("phone");

-- AddForeignKey
ALTER TABLE "public"."Users" ADD CONSTRAINT "Users_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Companies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Companies" ADD CONSTRAINT "Companies_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "public"."Users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Companies" ADD CONSTRAINT "Companies_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "public"."Users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Companies" ADD CONSTRAINT "Companies_deletedById_fkey" FOREIGN KEY ("deletedById") REFERENCES "public"."Users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
