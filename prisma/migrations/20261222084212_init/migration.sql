-- CreateTable
CREATE TABLE "lines" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "yield" DOUBLE PRECISION NOT NULL,
    "temp" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "lines_pkey" PRIMARY KEY ("id")
);
