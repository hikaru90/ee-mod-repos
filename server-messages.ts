import { defineMessages } from 'eigen-sdk/official'

/**
 * What the GitHub repos module's server says to a person (coreApi 1.12.0): refusals, sync problems
 * and the 403, in the reader's language. A ReposError carries its key (errors.ts); a stored sync
 * problem is written in the company's language. The page's own strings are messages.ts.
 */
export const serverMessages = defineMessages('repos', {
  en: {
    forbidden: 'Only the owner or an admin can connect GitHub repos.',
    pick_repo: 'Pick a repo from the list.',
    choose_mode: 'Choose all files or docs only.',
    paste_token: 'Paste the token from GitHub.',
    token_whitespace: 'The token has spaces or line breaks in it. Copy it again from GitHub.',
    token_rejected: 'GitHub did not accept this token. Check that you copied all of it.',
    github_no_answer: 'GitHub did not answer. Try again in a minute.',
    classic_token:
      'This is a classic token, which can change every repo you can. Create a fine-grained token with read-only access instead.',
    token_already_expired: 'This token has already expired. Create a new one on GitHub.',
    token_gone: 'That token is no longer connected.',
    token_broken_replace: 'The GitHub token for {login} no longer works. Replace it with a new one.',
    repo_other_token: '{repo} already syncs through the token of {login}.',
    repo_other_account: '{repo} already syncs through the token of another account.',
    repo_not_synced: 'That repo is not synced.',
    token_cannot_see: 'This token cannot see that repo. Check the repos you selected for it on GitHub.',
    repo_not_connected: 'That repo is not connected. repos.list shows the connected ones.',
    sync_paused: "Syncing is paused until {time} UTC (GitHub's rate limit).",
    token_expired: 'The GitHub token for {login} expired on {date}. Create a new one and paste it here.',
    token_unauthorized: 'The GitHub token for {login} no longer works. Create a new one and paste it here.',
    no_access: 'The token can no longer see {repo}.',
    missing_one_sync:
      'The token can see {repo} but is missing {labels}. On GitHub, edit the token and add it (it stays the same token), then Sync now.',
    missing_many_sync:
      'The token can see {repo} but is missing {labels}. On GitHub, edit the token and add them (it stays the same token), then Sync now.',
    missing_one_tick:
      'The token can see {repo} but is missing {labels}. On GitHub, edit the token and add it (it stays the same token), then tick the repo again.',
    missing_many_tick:
      'The token can see {repo} but is missing {labels}. On GitHub, edit the token and add them (it stays the same token), then tick the repo again.',
    list_and: '{first} and {last}',
    unavailable: 'GitHub did not answer. The next sync tries again.',
    failed: 'The sync failed. The next sync tries again.',
    too_large: "This repo's archive is over {gb} GB. Switch it to docs only, or ask for a higher limit.",
    no_model: 'No model is selected for summaries. The owner selects one under Settings → AI provider.',
  },
  de: {
    forbidden: 'Nur der Inhaber oder ein Admin kann GitHub-Repos verbinden.',
    pick_repo: 'Wähl ein Repo aus der Liste.',
    choose_mode: 'Wähl „Alle Dateien“ oder „Nur Dokumente“.',
    paste_token: 'Füg den Token von GitHub ein.',
    token_whitespace: 'Der Token enthält Leerzeichen oder Zeilenumbrüche. Kopier ihn noch einmal von GitHub.',
    token_rejected: 'GitHub hat diesen Token nicht angenommen. Prüf, ob du ihn vollständig kopiert hast.',
    github_no_answer: 'GitHub hat nicht geantwortet. Versuch es in einer Minute noch einmal.',
    classic_token:
      'Das ist ein klassischer Token, der jedes Repo ändern kann, das du ändern kannst. Erstell stattdessen einen Fine-grained Token mit reinem Lesezugriff.',
    token_already_expired: 'Dieser Token ist schon abgelaufen. Erstell einen neuen auf GitHub.',
    token_gone: 'Dieser Token ist nicht mehr verbunden.',
    token_broken_replace: 'Der GitHub-Token von {login} funktioniert nicht mehr. Ersetz ihn durch einen neuen.',
    repo_other_token: '{repo} wird schon über den Token von {login} synchronisiert.',
    repo_other_account: '{repo} wird schon über den Token eines anderen Kontos synchronisiert.',
    repo_not_synced: 'Dieses Repo wird nicht synchronisiert.',
    token_cannot_see: 'Dieser Token sieht dieses Repo nicht. Prüf auf GitHub, welche Repos du für ihn ausgewählt hast.',
    repo_not_connected: 'Dieses Repo ist nicht verbunden. repos.list zeigt die verbundenen.',
    sync_paused: 'Die Synchronisierung pausiert bis {time} UTC (Rate-Limit von GitHub).',
    token_expired: 'Der GitHub-Token von {login} ist am {date} abgelaufen. Erstell einen neuen und füg ihn hier ein.',
    token_unauthorized: 'Der GitHub-Token von {login} funktioniert nicht mehr. Erstell einen neuen und füg ihn hier ein.',
    no_access: 'Der Token sieht {repo} nicht mehr.',
    missing_one_sync:
      'Der Token sieht {repo}, aber ihm fehlt {labels}. Bearbeite den Token auf GitHub und füg die Berechtigung hinzu (es bleibt derselbe Token), dann „Jetzt synchronisieren“.',
    missing_many_sync:
      'Der Token sieht {repo}, aber ihm fehlen {labels}. Bearbeite den Token auf GitHub und füg die Berechtigungen hinzu (es bleibt derselbe Token), dann „Jetzt synchronisieren“.',
    missing_one_tick:
      'Der Token sieht {repo}, aber ihm fehlt {labels}. Bearbeite den Token auf GitHub und füg die Berechtigung hinzu (es bleibt derselbe Token), dann hak das Repo noch einmal an.',
    missing_many_tick:
      'Der Token sieht {repo}, aber ihm fehlen {labels}. Bearbeite den Token auf GitHub und füg die Berechtigungen hinzu (es bleibt derselbe Token), dann hak das Repo noch einmal an.',
    list_and: '{first} und {last}',
    unavailable: 'GitHub hat nicht geantwortet. Die nächste Synchronisierung versucht es erneut.',
    failed: 'Die Synchronisierung ist fehlgeschlagen. Die nächste versucht es erneut.',
    too_large: 'Das Archiv dieses Repos ist größer als {gb} GB. Stell es auf „Nur Dokumente“ um oder frag nach einem höheren Limit.',
    no_model: 'Für Zusammenfassungen ist kein Modell ausgewählt. Der Inhaber wählt eins unter Einstellungen → KI-Anbieter.',
  },
})

export type ServerKey = (typeof serverMessages.keys)[number]
