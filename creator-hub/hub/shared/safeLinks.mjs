/** Navigation uses credential-free HTTPS, except the exact reviewed HTTP-only test-shop page. */
const reviewedHttpDemo = value => value === 'http://172.105.101.24/shop/';
export function safeHref(value) {
 if(typeof value!=='string'||value!==value.trim()||/[\\\u0000-\u0020\u007f]/.test(value))return undefined;
 if(value.startsWith('#') || (value.startsWith('/')&&!value.startsWith('//')))return value;
 try{const url=new URL(value);return (url.protocol==='https:'||reviewedHttpDemo(value))&&!url.username&&!url.password?url.href:undefined;}catch{return undefined;}
}
export function requireLinkHost(value,field='source') {
 const href=safeHref(value);
 if(!href||(!href.startsWith('https:')&&!(field==='demo'&&reviewedHttpDemo(href))))throw new Error('A reviewed public link is required.');
 const groups={
  source:['youtu.be','esme-indexer-a.ootle.tari.com','yezir4.github.io','testnet-explorer.tari.mw','explorer.tari.mw','faucet-ootle.supportxtm.com','dorahacks.io','www.figma.com','rajeshmullippa-collab.github.io','medium.com','hauntboard.taritracker.com','www.youtube.com','ghostline-ui.vercel.app','taritalk.xyz','veinpool.fr','nodes.taritalk.xyz','tari-crypt.vercel.app','x.com','www.reddit.com','radicle.network','gitlab.com','github.com','git.disroot.org','community.tari.com','ootle.tari.com','tari.com','www.tari.com','wiki.tari.com','skydrop.tari.mw','bsky.app'],
  repository:['tari-crypt.vercel.app','radicle.network','gitlab.com','github.com','git.disroot.org'],
  demo:['5himq.github.io','darendrarp.github.io','meerpasha59-bit.github.io','cezo484.github.io','pantrypilot-93325.web.app','sod-pay.vercel.app','luxedigitalnest.github.io','mining.tari.mw','sandirumput.github.io','stubmark.pages.dev','skymiller1509-blip.github.io','asiri-xi.vercel.app','marcodipolo.github.io','real0xsi.github.io','junnn26.github.io','khazmi-lab.github.io','snateri999.github.io','longan.celurut.online', 'ghea12.github.io','halfabillion.github.io','techkeyy.github.io','devendurance.github.io','heisdave.github.io','kungker.github.io','contari-ten.vercel.app','sandi215.github.io','godson-droid.github.io','emmagh1.github.io','darkernity.github.io','tegar07257.github.io','tari-ootle-dao-grant-audit.onrender.com','rismahamja04.github.io','itaro9110.github.io','buahrasa01-hub.github.io','zxuan001.github.io','harbourrelay.itch.io','klowor2002.github.io','taufik52.github.io','g-ojies.github.io','yezir4.github.io','boowenchen.github.io','lisaaai200.github.io','signal-desk-ootle.vercel.app','faucet-ootle.supportxtm.com','manishmodak.github.io','geiserx.github.io','rajeshmullippa-collab.github.io','danse-macabre.vercel.app','nodes.taritalk.xyz','ootle.tari.com','ootlebook.com','ghostgate.boo','dead-drop.sites.tab.bot','kasbsquall.github.io','haunted-passport.vercel.app','tari-crypt.vercel.app','ootle.sbox.trading','taritracker.com','mzee04.github.io','seal-clubber.github.io','tari.staging.arkimals-game.com','grave-robber.netlify.app','hidebox.app','ttimesai-star.github.io','seance.madebydevx.com','caravellabs.net','xachp.github.io','kylne700.github.io','hycorange.github.io','172.105.101.24','lrifton92.github.io','ghostline-ui.vercel.app','testnet-faucet.supportxtm.com','testnet-faucet.taritracker.com','hauntboard.taritracker.com','explorer.tari.mw','skydrop.tari.mw','feeltherevolt-xehqj-studio.wp.build','labyrinthos.markets','sooon.fun','tari-market.johnnytsunami14.chatgpt.site'],
  recording:['lobby.tari.com','ootle-lobby-preview.vercel.app','github.com','raw.githubusercontent.com','www.youtube.com','youtube.com','youtu.be','vimeo.com'],
 };
 if(!groups[field]?.includes(new URL(href).hostname))throw new Error('Link destination needs maintainer review.');
 return href;
}
