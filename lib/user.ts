export type UserIdentity = {
  name?: string | null;
  email?: string | null;
};

export type UserProfile = UserIdentity & {
  id?: string;
  image?: string | null;
};

const FALLBACK_NAME = "Invitado";
const INITIAL_SEPARATORS = /[\s._'\u2018\u2019-]+/;

function getEmailLocalPart(email?: string | null): string | null {
  const value = email?.trim();

  if (!value) {
    return null;
  }

  const [localPart] = value.split("@");

  return localPart || null;
}

function getIdentitySource(user: UserIdentity): string | null {
  return user.name?.trim() || getEmailLocalPart(user.email);
}

export function getDisplayName(user: UserIdentity): string {
  return getIdentitySource(user) || FALLBACK_NAME;
}

export function getFirstName(user: UserIdentity): string {
  const source = getIdentitySource(user);

  if (!source) {
    return FALLBACK_NAME;
  }

  return source.split(/\s+/)[0] || FALLBACK_NAME;
}

export function getInitials(user: UserIdentity): string {
  const source = getIdentitySource(user);

  if (!source) {
    return "?";
  }

  const parts = source.split(INITIAL_SEPARATORS).filter(Boolean);

  if (parts.length === 0) {
    return "?";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
