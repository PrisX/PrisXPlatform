CREATE TABLE "credit_code" (
	"id" text PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"amount_cents" integer NOT NULL,
	"note" text,
	"max_uses" integer,
	"used_count" integer DEFAULT 0 NOT NULL,
	"expires_at" timestamp,
	"revoked_at" timestamp,
	"created_by_user_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "credit_code_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "credit_code_redemption" (
	"id" text PRIMARY KEY NOT NULL,
	"code_id" text NOT NULL,
	"user_id" text NOT NULL,
	"amount_cents" integer NOT NULL,
	"ledger_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "referral_code" (
	"id" text PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"note" text,
	"max_uses" integer,
	"used_count" integer DEFAULT 0 NOT NULL,
	"expires_at" timestamp,
	"revoked_at" timestamp,
	"created_by_user_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "referral_code_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "referral_redemption" (
	"id" text PRIMARY KEY NOT NULL,
	"code_id" text NOT NULL,
	"user_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "chart_job" ADD COLUMN "controls" jsonb;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "referral_code_id" text;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "referral_granted_at" timestamp;--> statement-breakpoint
ALTER TABLE "credit_code_redemption" ADD CONSTRAINT "credit_code_redemption_code_id_credit_code_id_fk" FOREIGN KEY ("code_id") REFERENCES "public"."credit_code"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "credit_code_redemption" ADD CONSTRAINT "credit_code_redemption_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "referral_redemption" ADD CONSTRAINT "referral_redemption_code_id_referral_code_id_fk" FOREIGN KEY ("code_id") REFERENCES "public"."referral_code"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "referral_redemption" ADD CONSTRAINT "referral_redemption_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "credit_code_redemption_code_user_uidx" ON "credit_code_redemption" USING btree ("code_id","user_id");--> statement-breakpoint
CREATE INDEX "credit_code_redemption_code_idx" ON "credit_code_redemption" USING btree ("code_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "referral_redemption_code_user_uidx" ON "referral_redemption" USING btree ("code_id","user_id");--> statement-breakpoint
CREATE INDEX "referral_redemption_code_idx" ON "referral_redemption" USING btree ("code_id","created_at");