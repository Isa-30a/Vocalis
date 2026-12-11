import { Users } from "lucide-react";
import { Avatar } from "@ui/AvatarStack";
import { KeyBadge } from "@ui/KeyBadge";
import type { SongDirector } from "../catalog";

type DirectorKeysSectionProps = {
  directors: SongDirector[];
};

export function DirectorKeysSection({
  directors,
}: DirectorKeysSectionProps) {
  return (
    <section
      aria-labelledby="director-keys-title"
      className="card border border-base-300 bg-base-100 shadow-sm"
    >
      <div className="card-body gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <Users
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
          <h2 id="director-keys-title" className="text-sm font-semibold">
            Tono por director
          </h2>
        </div>

        {directors.length > 0 ? (
          <ul className="space-y-2.5">
            {directors.map(({ member, key, context }) => (
              <li key={member.id} className="flex items-center gap-2.5">
                <Avatar member={member} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {member.name}
                  </span>
                  {context ? (
                    <span className="block text-[11px] capitalize text-base-content/55">
                      {context}
                    </span>
                  ) : null}
                </span>
                <KeyBadge musicalKey={key} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-base-content/55">
            Ningún director tiene tono registrado.
          </p>
        )}
      </div>
    </section>
  );
}
