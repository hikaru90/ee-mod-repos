import type { GitHubTokenError, GitHubTokenErrorKind, Locale, TokenPermission } from 'eigen-sdk/official'
import { serverMessages as sm, type ServerKey } from './server-messages'

type Params = Record<string, string | number>

/**
 * A problem the admin can fix, in plain words (shown on /drive/github and returned by tools). It
 * carries its catalog key: `message` is the English sentence (logs, specs), `in(locale)` the
 * reader's. A stored sync problem (`stored`) is already in the company's language and stays as is.
 */
export class ReposError extends Error {
  readonly key: ServerKey | null
  readonly params: Params | undefined

  constructor(key: ServerKey, params?: Params, options?: { cause?: unknown }) {
    super(sm.t(key, 'en', params), options)
    this.name = 'ReposError'
    this.key = key
    this.params = params
  }

  /** A sync problem stored earlier (token.lastError), already written in the company's language. */
  static stored(sentence: string): ReposError {
    const err = new ReposError('failed')
    err.message = sentence
    ;(err as { key: ServerKey | null }).key = null
    return err
  }

  /** The sentence in the reader's language. */
  in(locale: Locale): string {
    return this.key === null ? this.message : sm.t(this.key, locale, this.params)
  }
}

export const CLASSIC_TOKEN_MESSAGE = sm.t('classic_token', 'en')

const KINDS: ReadonlySet<string> = new Set<GitHubTokenErrorKind>(['unauthorized', 'no_access', 'missing_permission', 'rate_limited', 'unavailable', 'write_refused', 'too_large'])

/** Structural check for the token client's errors (the contract is a type, not a class). */
export function isGitHubTokenError(err: unknown): err is GitHubTokenError {
  if (!(err instanceof Error)) return false
  const kind: unknown = (err as Error & { kind?: unknown }).kind
  return typeof kind === 'string' && KINDS.has(kind)
}

/** Whole gigabytes as a plain number ("4"), one decimal otherwise ("1.5"). */
const gigabytes = (bytes: number) => {
  const gb = bytes / 1024 ** 3
  return Number.isInteger(gb) ? String(gb) : gb.toFixed(1)
}

const dateLabel = (d: Date) => d.toISOString().slice(0, 10)

/** The permission as GitHub's fine-grained token page names it (GitHub's own English UI words). */
export const PERMISSION_LABEL: Record<TokenPermission, string> = {
  metadata: 'Metadata: Read-only',
  contents: 'Contents: Read-only',
  pull_requests: 'Pull requests: Read-only',
}

function listLabels(ps: readonly TokenPermission[], locale: Locale): string {
  const quoted = ps.map((p) => `“${PERMISSION_LABEL[p]}”`)
  return quoted.length <= 1
    ? (quoted[0] ?? '')
    : sm.t('list_and', locale, { first: quoted.slice(0, -1).join(', '), last: quoted[quoted.length - 1]! })
}

/** The sync problems, in `locale` (stored: the company's language; refusals: the reader's). */
export const tokenMessages = {
  expired: (login: string, at: Date, locale: Locale) => sm.t('token_expired', locale, { login, date: dateLabel(at) }),
  unauthorized: (login: string, locale: Locale) => sm.t('token_unauthorized', locale, { login }),
  noAccess: (repo: string, locale: Locale) => sm.t('no_access', locale, { repo }),
  missingPermissions: (repo: string, ps: readonly TokenPermission[], then: 'sync' | 'tick', locale: Locale) =>
    sm.t(`missing_${ps.length === 1 ? 'one' : 'many'}_${then}`, locale, { repo, labels: listLabels(ps, locale) }),
  unavailable: (locale: Locale) => sm.t('unavailable', locale),
  failed: (locale: Locale) => sm.t('failed', locale),
  /** The tarball download hit the client's size cap (GitHubTokenConfig.tarballMaxBytes). */
  tooLarge: (maxBytes: number, locale: Locale) => sm.t('too_large', locale, { gb: gigabytes(maxBytes) }),
} as const

/** The permissions a refusal names, for ReposError params (the labels joined in `locale` at read time). */
export function missingPermissionsError(repo: string, ps: readonly TokenPermission[]): ReposError {
  return new MissingPermissionsError(repo, ps)
}

class MissingPermissionsError extends ReposError {
  constructor(
    private readonly repo: string,
    private readonly ps: readonly TokenPermission[],
  ) {
    super(ps.length === 1 ? 'missing_one_tick' : 'missing_many_tick', { repo, labels: listLabels(ps, 'en') })
  }
  override in(locale: Locale): string {
    return tokenMessages.missingPermissions(this.repo, this.ps, 'tick', locale)
  }
}
