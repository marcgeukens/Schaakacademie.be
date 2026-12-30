/* Live klassen en partijen gebruiken geen login en mogen dus op een eigen Supabase-project draaien, los van de accounts (config.mjs).
   Zolang LIVE null is, loopt alles over het project van de accounts. Splitsen: vul url en publieke sleutel (sb_publishable_…, nooit een geheime sleutel) in
   en draai build-uitleg.mjs en versie.mjs. Zet het project in Supabase op "Allow public access" bij Realtime Settings. */
export const LIVE=null; // {url:'https://….supabase.co',sleutel:'sb_publishable_…'}
if(LIVE&&!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(LIVE.url)||LIVE&&!/^sb_publishable_/.test(LIVE.sleutel))throw Error('live.mjs: enkel een publieke sleutel');
