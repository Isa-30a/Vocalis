CREATE TABLE `song_edit_log` (
	`id` text PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))) NOT NULL,
	`song_id` text NOT NULL,
	`actor_id` text,
	`actor_name` text NOT NULL,
	`actor_email` text,
	`action` text NOT NULL,
	`details` text,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	FOREIGN KEY (`song_id`) REFERENCES `songs`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `song_edit_log_song_created_idx` ON `song_edit_log` (`song_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `song_edit_log_actor_idx` ON `song_edit_log` (`actor_id`);