/**
 * Where parents' "Suggest for the built-in list" emails go. The maintainer reviews suggestions and adds good ones
 * to the built-in app catalog (src/Skjermvette.Server/Data/SeedCatalog.cs) in a later release.
 * While null, the suggest button is hidden.
 */
export const appSuggestionEmail: string | null = null;

/** The project on GitHub. The homepage's "Host your own" goes to its README. */
export const sourceUrl = "https://github.com/Some-Random-Person/Skjermvette";
export const setupGuideUrl = `${sourceUrl}#installation`;
