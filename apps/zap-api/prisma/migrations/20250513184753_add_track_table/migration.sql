-- CreateTable
CREATE TABLE "Track" (
    "id" UUID NOT NULL,
    "deezerId" BIGINT NOT NULL,

    CONSTRAINT "Track_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Track_deezerId_key" ON "Track"("deezerId");
