import bolt from "@slack/bolt";
const { App } = bolt;

const startTime = Date.now();

const isSocketMode = (process.env.TTWELCOMER_SOCKET_MODE === "true"); // only true in development
const app = new App({
	"token": process.env.TTWELCOMER_BOT_TOKEN,
	"signingSecret": process.env.TTWELCOMER_SIGNING_SECRET,
	"socketMode": isSocketMode,
	"appToken": process.env.TTWELCOMER_APP_TOKEN,
});

console.log(isSocketMode ? "Starting in Socket Mode!" : "Starting in Request URL Mode!");

await app.start(process.env.TTWELCOMER_PORT || 5040);
console.log("⚡ Slack bot ready in " + (Date.now() - startTime) + "ms.");

app.event("member_joined_channel", async ({ event: { user, channel } }) => {
	if (channel !== "C09TA53AVDW") return;
	console.log("member joined channel: <@" + user + ">");
	await app.client.chat.postMessage({
		channel,
		text: "<@U096NV7RV1R>! <@" + user + "> has joined <#C09TA53AVDW>!"
	});
});