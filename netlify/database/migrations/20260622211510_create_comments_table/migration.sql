CREATE TABLE "comments" (
	"id" serial PRIMARY KEY,
	"content" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
