import { createFileRoute, Link } from "@tanstack/react-router";
import { asset } from "#/base";

export const Route = createFileRoute("/privacy")({
	head: () => ({ meta: [{ title: "Privacy policy — keywnk" }] }),
	component: Privacy,
});

const ISSUES = "https://github.com/keywnk-labs/keywnk/issues";

interface Policy {
	lang: string;
	id: string;
	title: string;
	updated: string;
	intro: string;
	sections: { heading: string; text?: string; items?: string[] }[];
	contact: { heading: string; before: string; link: string; after: string };
}

const english: Policy = {
	lang: "en",
	id: "en",
	title: "Privacy policy",
	updated: "Last updated: December 27, 2026",
	intro:
		"keywnk is a keyboard launcher and a workspace for coding agents that runs on your computer. This policy says what data keywnk handles and where the data goes.",
	sections: [
		{
			heading: "What we collect",
			text: "We do not collect your data. keywnk has no account and no server of ours. It sends no usage statistics, no crash reports and no advertising identifiers to us.",
		},
		{
			heading: "What keywnk keeps on your computer",
			text: "keywnk keeps its data in its home folder on your computer (by default, the folder .keywnk in your user folder). This data stays there until you delete it:",
			items: [
				"Your settings, shortcuts, bots, workspaces and automations.",
				"Clipboard history, if the clipboard command is on. keywnk leaves out passwords that an app marks as secret and the apps that you exclude.",
				"Your conversations with bots, their attachments and the items in your spaces.",
				"An index of file and app names, for search.",
				"Counts of how you use bots, which the Usage page shows to you.",
			],
		},
		{
			heading: "When data leaves your computer",
			text: "Data leaves your computer only through a service that you set up or an action that you take:",
			items: [
				"Bots. When you send a task to a bot, keywnk gives your text, the files that you attach and the context of the conversation to the agent that you installed, such as Claude Code or Codex, or to the model server that you configured. The provider of that agent or server handles the data under its own terms and privacy policy.",
				"Connectors and plugins. A connector (an MCP server) or a plugin that you add receives what a bot or a command sends to it.",
				"Automations and webhooks. An automation that you build sends data to the addresses that you give it.",
				"Remote computers and spaces. If you connect keywnk to another computer or to a space server, keywnk sends the conversations and items that you use there.",
				"Links. When you open a web link or a web search, your browser opens the address.",
			],
		},
		{
			heading: "Access from a browser and shared links",
			text: "If you turn on browser access or the local API, keywnk answers only on your own computer (the loopback address), and only to a caller that has your access code or token. A link that you share to an item gives a reader that one version of the item and nothing else. You can revoke the link, and keywnk revokes it when you delete the item.",
		},
		{
			heading: "Permissions",
			text: "keywnk runs with the rights of your user account. It reads the selected text and the clipboard when you use a command that needs them, registers the global shortcuts that you choose, and starts the programs and commands that you ask for.",
		},
		{
			heading: "Your choices",
			text: "You can turn off clipboard history, exclude apps, delete conversations and items, and remove bots and connectors in keywnk. To remove all data of keywnk, uninstall it and delete its home folder.",
		},
		{
			heading: "Children",
			text: "keywnk is a tool for developers. It is not directed at children.",
		},
		{
			heading: "Changes to this policy",
			text: "If this policy changes, we publish the new version on this page and change the date above.",
		},
	],
	contact: {
		heading: "Contact",
		before: "For a question about this policy, open an issue on ",
		link: "GitHub",
		after: ".",
	},
};

const chinese: Policy = {
	lang: "zh-Hant",
	id: "zh-tw",
	title: "隱私權政策",
	updated: "最後更新：2026 年 12 月 27 日",
	intro:
		"keywnk 是在你的電腦上執行的鍵盤啟動器與程式代理工作區。本政策說明 keywnk 會處理哪些資料，以及這些資料會去哪裡。",
	sections: [
		{
			heading: "我們收集什麼",
			text: "我們不收集你的資料。keywnk 沒有帳號，也沒有我們的伺服器。它不會把使用統計、當機報告或廣告識別碼傳給我們。",
		},
		{
			heading: "keywnk 存放在你電腦上的資料",
			text: "keywnk 把資料存放在你電腦上的主資料夾（預設是使用者資料夾裡的 .keywnk）。這些資料會一直留在那裡，直到你刪除：",
			items: [
				"你的設定、快速鍵、bot、工作區與自動化。",
				"剪貼簿記錄（若剪貼簿指令已開啟）。應用程式標示為機密的密碼，以及你排除的應用程式，不會被記錄。",
				"你與 bot 的對話、附件，以及空間裡的項目。",
				"檔案與應用程式名稱的索引，供搜尋使用。",
				"你使用 bot 的次數統計，顯示在「用量」頁面給你看。",
			],
		},
		{
			heading: "資料何時會離開你的電腦",
			text: "只有透過你自己設定的服務或你採取的動作，資料才會離開你的電腦：",
			items: [
				"Bot。當你把工作交給 bot，keywnk 會把你的文字、你附加的檔案與對話的上下文，交給你安裝的代理（例如 Claude Code 或 Codex），或你設定的模型伺服器。該代理或伺服器的供應商會依其自己的條款與隱私權政策處理這些資料。",
				"連接器與外掛。你加入的連接器（MCP 伺服器）或外掛，會收到 bot 或指令傳給它的內容。",
				"自動化與 Webhook。你建立的自動化會把資料傳到你指定的位址。",
				"遠端電腦與空間。若你把 keywnk 連到另一台電腦或空間伺服器，keywnk 會把你在那裡使用的對話與項目傳過去。",
				"連結。當你開啟網頁連結或網頁搜尋，會由你的瀏覽器開啟該位址。",
			],
		},
		{
			heading: "從瀏覽器存取與分享連結",
			text: "若你開啟瀏覽器存取或本機 API，keywnk 只在你自己的電腦上（loopback 位址）回應，而且只回應持有你的存取碼或權杖的呼叫者。你分享的項目連結只讓讀者看到該項目的那一個版本，沒有其他內容。你可以撤銷連結；刪除項目時，keywnk 也會撤銷它。",
		},
		{
			heading: "權限",
			text: "keywnk 以你的使用者帳號的權限執行。當你使用需要的指令時，它會讀取選取的文字與剪貼簿；它會註冊你選擇的全域快速鍵，並啟動你要求的程式與指令。",
		},
		{
			heading: "你的選擇",
			text: "你可以在 keywnk 裡關閉剪貼簿記錄、排除應用程式、刪除對話與項目，以及移除 bot 與連接器。若要移除 keywnk 的所有資料，請解除安裝並刪除它的主資料夾。",
		},
		{
			heading: "兒童",
			text: "keywnk 是給開發者使用的工具，並非以兒童為對象。",
		},
		{
			heading: "本政策的變更",
			text: "若本政策有變更，我們會在此頁面發布新版本，並更新上方的日期。",
		},
	],
	contact: {
		heading: "聯絡方式",
		before: "若對本政策有疑問，請在 ",
		link: "GitHub",
		after: " 開一個 issue。",
	},
};

function Privacy() {
	return (
		<div className="page-wrap flex min-h-svh flex-col">
			<header className="flex items-center justify-between py-5 sm:py-7">
				<Link
					to="/"
					className="flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl"
				>
					<img
						src={asset("favicon.ico")}
						alt=""
						width="36"
						height="36"
						className="size-8 sm:size-9"
					/>
					keywnk
				</Link>
				<nav className="flex gap-4 text-sm font-semibold">
					<a href="#en" className="nav-link py-2">
						English
					</a>
					<a href="#zh-tw" className="nav-link py-2" lang="zh-Hant">
						繁體中文
					</a>
				</nav>
			</header>
			<main className="mx-auto w-full max-w-2xl pt-6 pb-12">
				<Text policy={english} />
				<hr className="my-12 border-(--line)" />
				<Text policy={chinese} />
			</main>
			<footer className="mt-auto border-t border-(--line) py-5 text-sm text-(--sea-ink-soft)">
				<p>© {new Date().getFullYear()} keywnk</p>
			</footer>
		</div>
	);
}

function Text({ policy }: { policy: Policy }) {
	return (
		<article id={policy.id} lang={policy.lang} className="scroll-mt-6">
			<h1 className="text-3xl font-extrabold tracking-tight text-(--accent) sm:text-4xl">
				{policy.title}
			</h1>
			<p className="mt-2 text-sm text-(--sea-ink-soft)">{policy.updated}</p>
			<p className="mt-6 leading-relaxed">{policy.intro}</p>
			{policy.sections.map((section) => (
				<section key={section.heading} className="mt-8">
					<h2 className="text-xl font-bold">{section.heading}</h2>
					{section.text && (
						<p className="mt-3 leading-relaxed">{section.text}</p>
					)}
					{section.items && (
						<ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
							{section.items.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					)}
				</section>
			))}
			<section className="mt-8">
				<h2 className="text-xl font-bold">{policy.contact.heading}</h2>
				<p className="mt-3 leading-relaxed">
					{policy.contact.before}
					<a href={ISSUES} className="font-semibold text-(--accent) underline">
						{policy.contact.link}
					</a>
					{policy.contact.after}
				</p>
			</section>
		</article>
	);
}
