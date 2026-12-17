CREATE TABLE "rlhf_clip" (
	"id" text PRIMARY KEY NOT NULL,
	"origin_clip_id" text NOT NULL,
	"song_title" text NOT NULL,
	"song_artist" text,
	"song_hash" text NOT NULL,
	"difficulty" text NOT NULL,
	"level" real NOT NULL,
	"slot" integer NOT NULL,
	"bpm" real NOT NULL,
	"first_sec" real NOT NULL,
	"duration_sec" real NOT NULL,
	"bar_start" integer NOT NULL,
	"bar_end" integer NOT NULL,
	"model_a" text NOT NULL,
	"model_b" text NOT NULL,
	"maidata_a" text NOT NULL,
	"maidata_b" text NOT NULL,
	"snippet_a" text NOT NULL,
	"snippet_b" text NOT NULL,
	"header_template" text NOT NULL,
	"meta_a" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"meta_b" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"is_calibration" boolean DEFAULT false NOT NULL,
	"calibration_expected" text,
	"active" boolean DEFAULT true NOT NULL,
	"vote_count" integer DEFAULT 0 NOT NULL,
	"edit_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "rlhf_clip_origin_clip_id_unique" UNIQUE("origin_clip_id")
);
--> statement-breakpoint
CREATE TABLE "rlhf_submission" (
	"id" text PRIMARY KEY NOT NULL,
	"clip_id" text NOT NULL,
	"user_id" text NOT NULL,
	"swapped" boolean DEFAULT false NOT NULL,
	"choice" text NOT NULL,
	"reasons" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"edit_mode" text DEFAULT 'none' NOT NULL,
	"edited_snippet" text,
	"edited_maidata" text,
	"edit_audit" jsonb,
	"comment" text,
	"listen_a_sec" real DEFAULT 0 NOT NULL,
	"listen_b_sec" real DEFAULT 0 NOT NULL,
	"dwell_sec" real DEFAULT 0 NOT NULL,
	"calibration_passed" boolean,
	"reward_cents" integer DEFAULT 0 NOT NULL,
	"ledger_id" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "rlhf_submission" ADD CONSTRAINT "rlhf_submission_clip_id_rlhf_clip_id_fk" FOREIGN KEY ("clip_id") REFERENCES "public"."rlhf_clip"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "rlhf_submission" ADD CONSTRAINT "rlhf_submission_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "rlhf_clip_active_votes_idx" ON "rlhf_clip" USING btree ("active","vote_count");--> statement-breakpoint
CREATE INDEX "rlhf_clip_song_hash_idx" ON "rlhf_clip" USING btree ("song_hash");--> statement-breakpoint
CREATE UNIQUE INDEX "rlhf_submission_clip_user_uidx" ON "rlhf_submission" USING btree ("clip_id","user_id");--> statement-breakpoint
CREATE INDEX "rlhf_submission_user_idx" ON "rlhf_submission" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "rlhf_submission_clip_idx" ON "rlhf_submission" USING btree ("clip_id","created_at");