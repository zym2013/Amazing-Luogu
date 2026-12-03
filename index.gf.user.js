// ==UserScript==
// @name         Amazing Luogu
// @namespace    https://zym2013.dpdns.org/
// @version      1.6.6
// @description  Amazing Luogu with Chat Markdown, Problem Colors, Cover Removal, Problem Jumper, and More!
// @tag          洛谷,Luogu,洛谷美化,LuoguBeautification
// @author       zhangyimin12345&yangrenrui
// @icon         https://cdn.luogu.com.cn/upload/usericon/3.png
// @match        *://www.luogu.com.cn/*
// @match        *://www.luogu.com/*
// @match        zym2013.dpdns.org/*
// @match        dash.amazingluogu.dpdns.org/*
// @match        *://fecdn.luogu.com.cn/*
// @match        *://fecdn.luogu.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_setClipboard
// @grant        GM_addStyle
// @grant        GM_getResourceText
// @grant        GM_addElement
// @grant        unsafeWindow
// @license      CC-BY-NC-ND-4.0
// @connect      apis.uctb.cn
// @connect      luogu.com
// @connect      luogu.com.cn
// @connect      v2.jinrishici.com
// @connect      cdn.jsdmirror.cn
// @connect      bgithub.xyz
// @connect      raw.bgithub.xyz
// @connect      raw.githubusercontent.com
// @connect      cdn.jsdelivr.net
// @connect      kr2-proxy.gitwarp.com
// @connect      jp-proxy.gitwarp.com
// @connect      gh.catmak.name
// @connect      kr1-proxy.gitwarp.com
// @connect      proxy.gitwarp.com
// @connect      jp1-proxy.gitwarp.com
// @connect      core.benben.sbs
// @connect      gh.halonice.com
// @connect      hk-yd-proxy.gitwarp.com
// @connect      zym2013.dpdns.org
// @connect      api.luogu.me
// @connect      www.luogu.com.cn
// @connect      lab.magiconch.com
// @connect      yiyan.amlg.top
// @connect      uapis.cn
// @connect      amlg.top
// @connect      cdn.amlg.top
// @connect      ktwhwvafywwekfkvskbk.supabase.co
// @connect      codeforces.com
// @connect      127.0.0.1
// @connect      online.amlg.top
// @connect      www.cpoauth.com
// @connect      unpkg.com
// @connect      fastly.jsdelivr.net
// @connect      *
// @require      https://fastly.jsdelivr.net/npm/sweetalert2@11.26.17/dist/sweetalert2.min.js?version=1.0.1
// @require      https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.10.0/highlight.min.js
// @require      https://fastly.jsdelivr.net/npm/marked@4.0.0/marked.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/dompurify@3.3.1/dist/purify.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/katex@0.16.27/dist/katex.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/katex@0.16.27/dist/contrib/auto-render.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.1.0/js/all.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/izitoast@1.4.0/dist/js/iziToast.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/clipboard@2.0.11/dist/clipboard.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/vue@2.6.11/dist/vue.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/mark.js@8.11.1/dist/mark.min.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/fuse.js@7.2.0/dist/fuse.js?version=1.0.1
// @require      https://fastly.jsdelivr.net/npm/@waline/client@3.15.2/dist/waline.umd.js?version=1.0.8
// @require      https://fastly.jsdelivr.net/npm/@trim21/gm-fetch@0.3.0/dist/gm_fetch.js?version=1.2.5
// @require      https://fastly.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js?version=1.3.3
// @require      https://fastly.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie.min.js?version=1.0.0
// @resource     iziToastCSS https://fastly.jsdelivr.net/npm/izitoast@1.4.0/dist/css/iziToast.min.css?version=1.0.1
// @resource     icomoonCSS https://fastly.jsdelivr.net/gh/marcelodolza/iziToast@709dce63e17fea725c215758c31d3a0dcbabe0b3/docs/css/icomoon.css?version=1.0.1
// @resource     hljs https://fastly.jsdelivr.net/npm/highlight.js@11/styles/github.min.css
// @resource     swal https://fastly.jsdelivr.net/npm/sweetalert2@11.26.17/dist/sweetalert2.min.css?version=1.0.1
// @resource     animate https://fastly.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css?version=1.0.1
// @resource     walineCSS https://fastly.jsdelivr.net/npm/@waline/client@3.15.2/dist/waline.css?version=1.0.8
// @run-at       document-start
// ==/UserScript==

if (
	window !== window.top &&
	/^fecdn\.luogu\.com(\.cn)?$/.test(location.hostname)
) {
	if (!GM_getValue("amlChatNotificationEnabled", true)) {
		console.debug("[Chat调试] 私信通知已关闭，iframe 不启动");
		return;
	}
	console.debug("[Chat调试] iframe 分支已启动");
	const amlParentOrigin = (() => {
		try {
			if (document.referrer) {
				return new URL(document.referrer).origin;
			}
		} catch (e) { }
		return "https://www.luogu.com.cn";
	})();
	const amlWorkerURLFallback =
		"https://fecdn.luogu.com.cn/columba/static.284b6b4b2a29779e.hub.worker.js";
	const amlRid = () => Math.random().toString(16).slice(2, 11);
	const amlNewId = () => [amlRid(), amlRid(), amlRid(), amlRid()].join("-");
	const amlWaitUid = () =>
		new Promise((resolve) => {
			let timerId = null;
			const finish = (v) => {
				if (timerId !== null) {
					clearInterval(timerId);
				}
				window.removeEventListener("message", onMsg);
				resolve(v);
			};
			const onMsg = (e) => {
				try {
					if (e.origin !== amlParentOrigin) {
						return;
					}
					if (
						!e.data ||
						typeof e.data !== "object" ||
						typeof e.data.__amlChatUid !== "string" ||
						!e.data.__amlChatUid
					) {
						return;
					}
					finish(e.data.__amlChatUid);
				} catch (err) { }
			};
			const ask = () => {
				try {
					window.parent.postMessage(
						{ __amlChatUidRequest: true },
						amlParentOrigin,
					);
				} catch (e) { }
			};
			window.addEventListener("message", onMsg);
			ask();
			let tries = 0;
			timerId = setInterval(() => {
				if (++tries > 45) {
					finish(null);
					return;
				}
				ask();
			}, 2000);
		});
	let amlObservedWorkerURL = null;
	window.addEventListener("message", (e) => {
		try {
			const d = e.data;
			if (
				d &&
				typeof d === "object" &&
				d.type === "luogu-ws-bridge-port" &&
				typeof d.worker === "string" &&
				d.worker
			) {
				amlObservedWorkerURL = d.worker;
				GM_setValue("amlWSWorkerURL", d.worker);
				console.debug("[Chat调试] 捕获官方 worker 地址:", d.worker);
			}
		} catch (err) { }
	});
	const amlWaitWorkerURL = () =>
		new Promise((resolve) => {
			if (amlObservedWorkerURL) {
				resolve(amlObservedWorkerURL);
				return;
			}
			let tries = 0;
			const timer = setInterval(() => {
				if (amlObservedWorkerURL || ++tries > 40) {
					clearInterval(timer);
					resolve(amlObservedWorkerURL);
				}
			}, 500);
		});
	const amlResolveWorkerURL = async () => {
		const cached = GM_getValue("amlWSWorkerURL", "");
		if (cached) {
			console.debug("[Chat调试] worker URL 来自缓存:", cached);
			return cached;
		}
		const observed = await amlWaitWorkerURL();
		const url = observed || amlWorkerURLFallback;
		console.debug(
			"[Chat调试] worker URL 来自" + (observed ? "官方消息" : "内置兜底") + ":",
			url,
		);
		GM_setValue("amlWSWorkerURL", url);
		return url;
	};
	const amlBridgeSession = (workerURL, uid) => {
		let worker = null;
		try {
			worker = new SharedWorker(workerURL, {
				type: "module",
				name: "luogu-ws-shared-worker",
			});
		} catch (e) {
			console.warn("[Chat调试] SharedWorker 构建失败:", e);
			return null;
		}
		let activityHandler = null;
		const cb = new MessageChannel();
		const send = (path, argumentList, transfer) => {
			try {
				worker.port.postMessage(
					{ id: amlNewId(), type: "APPLY", path, argumentList },
					transfer || [],
				);
			} catch (e) { }
		};
		cb.port1.addEventListener("message", (e) => {
			const d = e.data;
			if (activityHandler) {
				activityHandler();
			}
			if (d && typeof d === "object" && d.type === "APPLY") {
				console.debug(
					"[Chat调试] 收到回调:",
					(d.path || []).join(".") || d.type,
				);
			}
			try {
				if (!d || typeof d !== "object") {
					return;
				}
				if (d.type === "APPLY" && d.id) {
					cb.port1.postMessage({ type: "RAW", id: d.id });
				}
				if (d.type !== "APPLY" || !Array.isArray(d.path)) {
					return;
				}
				if (
					d.path[0] === "onEvent" &&
					Array.isArray(d.argumentList) &&
					d.argumentList.length >= 3
				) {
					const channel = d.argumentList[0] && d.argumentList[0].value;
					const eventName = d.argumentList[1] && d.argumentList[1].value;
					const payload = d.argumentList[2] && d.argumentList[2].value;
					if (
						eventName === "message" &&
						typeof channel === "string" &&
						channel.indexOf("Chat:") === 0 &&
						typeof payload === "string"
					) {
						window.parent.postMessage(
							{ __amlChatPayload: payload },
							amlParentOrigin,
						);
						console.debug("[Chat调试] 私信 payload 已接力给主页面");
					}
				}
			} catch (err) { }
		});
		cb.port1.start();
		worker.port.start();
		send(
			["connect"],
			[
				{ type: "RAW", value: "wss://ws2.luogu.com.cn/ws" },
				{ type: "RAW", value: false },
				{ type: "HANDLER", name: "proxy", value: cb.port2 },
			],
			[cb.port2],
		);
		send(
			["subscribe"],
			[
				{ type: "RAW", value: "Chat:" + uid },
				{ type: "RAW", value: "" },
			],
		);
		return {
			setActivityHandler(fn) {
				activityHandler = fn;
			},
			close() {
				try {
					worker.port.close();
				} catch (e) { }
				try {
					cb.port1.close();
				} catch (e) { }
			},
		};
	};
	let amlFailCount = 0;
	const amlStartBridge = (uid) => {
		const url = GM_getValue("amlWSWorkerURL", "") || amlWorkerURLFallback;
		const session = amlBridgeSession(url, uid);
		if (!session) {
			GM_setValue("amlWSWorkerURL", "");
			setTimeout(() => amlStartBridge(uid), 30000);
			return;
		}
		let lastActivity = Date.now();
		let stopped = false;
		session.setActivityHandler(() => {
			lastActivity = Date.now();
			amlFailCount = 0;
		});
		const retry = (delay) => {
			if (stopped) {
				return;
			}
			stopped = true;
			clearInterval(watchdog);
			session.close();
			amlFailCount++;
			console.warn(
				"[Chat调试] 连接异常，" +
				delay / 1000 +
				" 秒后重连（连续失败 " +
				amlFailCount +
				" 次）",
			);
			if (amlFailCount >= 2) {
				GM_setValue("amlWSWorkerURL", "");
			}
			setTimeout(async () => {
				const url = await amlResolveWorkerURL();
				GM_setValue("amlWSWorkerURL", url);
				amlStartBridge(uid);
			}, delay);
		};
		const watchdog = setInterval(() => {
			if (Date.now() - lastActivity > 120000) {
				retry(10000);
			}
		}, 30000);
	};
	(async () => {
		const uid = await amlWaitUid();
		console.debug("[Chat调试] uid 获取结果:", uid);
		if (!uid) {
			return;
		}
		const url = await amlResolveWorkerURL();
		GM_setValue("amlWSWorkerURL", url);
		amlStartBridge(uid);
		console.debug("[Chat] 桥接直连已启动（iframe）");
	})();
	return;
}
function unregister(uid) {
	GM_setValue("amlgEmail_" + uid, "");
	GM_setValue("amlgPassword_" + uid, "");
}
unsafeWindow.unregister = unregister;
unsafeWindow.GM_getValue = GM_getValue;
unsafeWindow.GM_setValue = GM_setValue;
if (GM_getValue("amlChatNotificationEnabled", true)) {
	const amlSeenChatMsgIds = new Set();
	const handleAMLChatPayload = function (raw) {
		try {
			const payload = JSON.parse(raw);
			const latestMessage = payload.message;
			if (!latestMessage || !latestMessage.target) {
				console.debug("[Chat调试] payload 结构不符，跳过:", raw && raw.substring(0, 120));
				return;
			}
			if (latestMessage.myself && latestMessage.myself !== "RX") {
				console.debug("[Chat调试] 自己发的消息，跳过");
				return;
			}
			const chatSender = latestMessage.target;
			if (latestMessage.id !== undefined) {
				if (amlSeenChatMsgIds.has(latestMessage.id)) {
					console.debug("[Chat调试] 重复消息 id=" + latestMessage.id + "，跳过");
					return;
				}
				amlSeenChatMsgIds.add(latestMessage.id);
				if (amlSeenChatMsgIds.size > 500) {
					amlSeenChatMsgIds.clear();
				}
			}
			let snippet =
				latestMessage.content.length > 15
					? latestMessage.content.substring(0, 15) + "..."
					: latestMessage.content;
			iziToast.show({
				title: `<svg class="icon-drafts-inline" style="width: 16px; height: 16px; margin-right: 5px; vertical-align: text-bottom; fill: currentColor;"><use xlink:href="#icon-drafts"></use></svg> ${chatSender.name}`,
				message: `${snippet}`,
				position: "bottomRight",
				theme: "light",
				image: `https://cdn.luogu.com.cn/upload/usericon/${chatSender.uid}.png`,
				imageWidth: 54,
				balloon: true,
				messageEscape: false,
				progressBar: true,
				pauseOnHover: true,
				timeout: 10000,
				buttons: [
					[
						'<button style="margin: 0 2px; margin-top: 3px !important;">回复私信</button>',
						function (instance, toast) {
							window.open(
								`https://www.luogu.com.cn/chat?uid=${chatSender.uid}`,
							);
						},
						true,
					],
				],
				onClick: function () {
					window.open(
						`https://www.luogu.com.cn/chat?uid=${chatSender.uid}`,
					);
				},
			});
			if (
				"Notification" in window &&
				Notification.permission === "granted" &&
				(document.hidden || !document.hasFocus())
			) {
				const body =
					latestMessage.content.length > 100
						? latestMessage.content.substring(0, 100) + "..."
						: latestMessage.content;
				const desktopNotification = new Notification(
					`${chatSender.name} 的私信`,
					{
						body: body,
						icon: `https://cdn.luogu.com.cn/upload/usericon/${chatSender.uid}.png`,
						tag: `aml-chat-${chatSender.uid}`,
						requireInteraction: false,
					},
				);
				desktopNotification.onclick = () => {
					window.open(
						`https://www.luogu.com.cn/chat?uid=${chatSender.uid}`,
					);
					desktopNotification.close();
				};
				setTimeout(() => desktopNotification.close(), 10000);
			}
		} catch (e) {
			console.debug(e);
		}
	};
	const handleAMLBridgeEnvelope = function (data) {
		try {
			if (
				!data ||
				typeof data !== "object" ||
				data.type !== "APPLY" ||
				!Array.isArray(data.argumentList) ||
				data.argumentList.length < 3
			) {
				return;
			}
			const eventName = data.argumentList[1] && data.argumentList[1].value;
			const payloadRaw = data.argumentList[2] && data.argumentList[2].value;
			if (eventName !== "message" || typeof payloadRaw !== "string") {
				return;
			}
			handleAMLChatPayload(payloadRaw);
		} catch (e) {
			console.debug(e);
		}
	};
	window.addEventListener("message", function (e) {
		try {
			if (!e.data || typeof e.data !== "object") {
				return;
			}
			if (e.data.__amlChatUidRequest === true) {
				if (
					!/^https:\/\/fecdn\.luogu\.com(\.cn)?$/.test(e.origin) ||
					!e.source
				) {
					return;
				}
				const uid = getCurrentUserId();
				e.source.postMessage(
					{ __amlChatUid: uid ? String(uid) : "" },
					e.origin,
				);
				console.debug("[Chat调试] 收到 uid 请求，回复:", uid);
				return;
			}
			if (typeof e.data.__amlChatPayload !== "string") {
				return;
			}
			console.debug("[Chat调试] 主页面收到私信 payload");
			handleAMLChatPayload(e.data.__amlChatPayload);
		} catch (err) {
			console.debug(err);
		}
	});
	const AMLMessagePortProto = unsafeWindow.MessagePort.prototype;
	const amlOriginalPortAddEventListener = AMLMessagePortProto.addEventListener;
	AMLMessagePortProto.addEventListener = function (type, fn, ...rest) {
		if (type === "message" && fn && !fn.__amlWSW) {
			const wrapped = function (e) {
				handleAMLBridgeEnvelope(e.data);
				return fn.call(this, e);
			};
			wrapped.__amlWSW = true;
			return amlOriginalPortAddEventListener.call(this, type, wrapped, ...rest);
		}
		return amlOriginalPortAddEventListener.call(this, type, fn, ...rest);
	};
	const amlPortOnMessageDesc = Object.getOwnPropertyDescriptor(
		AMLMessagePortProto,
		"onmessage",
	);
	if (amlPortOnMessageDesc && amlPortOnMessageDesc.set) {
		Object.defineProperty(AMLMessagePortProto, "onmessage", {
			get: amlPortOnMessageDesc.get,
			set(fn) {
				if (fn && !fn.__amlWSW) {
					const wrapped = function (e) {
						handleAMLBridgeEnvelope(e.data);
						return fn.call(this, e);
					};
					wrapped.__amlWSW = true;
					return amlPortOnMessageDesc.set.call(this, wrapped);
				}
				return amlPortOnMessageDesc.set.call(this, fn);
			},
			configurable: true,
		});
	}
	console.debug("[Chat] 桥接监听已注入");
}
const originalFetch = window.fetch;
window.fetch = function (url, options) {
	if (typeof GM_xmlhttpRequest === "function" && typeof url === "string" && (url.includes("waline.amlg.top") || url.includes("unpkg.com") || url.includes("fastly.jsdelivr.net") || url.includes("contest-calendar-api.amlg.top"))) {
		return new Promise(function (resolve, reject) {
			let requestData = options?.body;
			if (requestData instanceof FormData) {
				const formDataObj = {};
				requestData.forEach((value, key) => {
					formDataObj[key] = value;
				});
				requestData = JSON.stringify(formDataObj);
			} else if (typeof requestData !== "string" && requestData !== undefined) {
				try {
					requestData = JSON.stringify(requestData);
				} catch (e) {
					requestData = String(requestData);
				}
			}
			GM_xmlhttpRequest({
				method: options?.method || "GET",
				url: url,
				headers: options?.headers || {},
				data: requestData,
				onload: function (response) {
					const headers = new Headers();
					if (response.responseHeaders) {
						response.responseHeaders.split("\r\n").forEach(function (line) {
							const index = line.indexOf(":");
							if (index > 0) {
								const key = line.substring(0, index).trim();
								const value = line.substring(index + 1).trim();
								headers.append(key, value);
							}
						});
					}
					resolve({
						status: response.status,
						statusText: response.statusText,
						headers: headers,
						ok: response.status >= 200 && response.status < 300,
						text: function () { return Promise.resolve(response.responseText); },
						json: function () { return Promise.resolve(JSON.parse(response.responseText)); },
					});
				},
				onerror: function (error) {
					reject(error);
				},
			});
		});
	}
	return originalFetch(url, options);
};
const eventListeners = [];
function addManagedEventListener(target, event, callback, options) {
	target.addEventListener(event, callback, options);
	eventListeners.push({ target, event, callback, options });
}
function removeAllManagedEventListeners() {
	for (const listener of eventListeners) {
		listener.target.removeEventListener(listener.event, listener.callback, listener.options);
	}
	eventListeners.length = 0;
}
const keydownListeners = [];
function addKeydownListener(callback) {
	document.addEventListener("keydown", callback);
	keydownListeners.push({ callback, target: document });
}
function removeAllKeydownListeners() {
	for (const listener of keydownListeners) {
		listener.target.removeEventListener("keydown", listener.callback);
	}
	keydownListeners.length = 0;
}
unsafeWindow.addManagedEventListener = addManagedEventListener;
unsafeWindow.removeAllManagedEventListeners = removeAllManagedEventListeners;
unsafeWindow.addKeydownListener = addKeydownListener;
unsafeWindow.removeAllKeydownListeners = removeAllKeydownListeners;
const defaultAttrs = [
	"accept",
	"action",
	"align",
	"alt",
	"autocapitalize",
	"autocomplete",
	"autopictureinpicture",
	"autoplay",
	"background",
	"bgcolor",
	"border",
	"capture",
	"framespacing",
	"cellpadding",
	"cellspacing",
	"checked",
	"cite",
	"class",
	"clear",
	"color",
	"cols",
	"colspan",
	"command",
	"commandfor",
	"controls",
	"controlslist",
	"coords",
	"crossorigin",
	"datetime",
	"decoding",
	"default",
	"dir",
	"disabled",
	"disablepictureinpicture",
	"disableremoteplayback",
	"download",
	"draggable",
	"enctype",
	"enterkeyhint",
	"exportparts",
	"face",
	"for",
	"headers",
	"height",
	"hidden",
	"high",
	"href",
	"hreflang",
	"id",
	"inert",
	"inputmode",
	"integrity",
	"ismap",
	"kind",
	"label",
	"lang",
	"list",
	"loading",
	"loop",
	"low",
	"max",
	"maxlength",
	"media",
	"method",
	"min",
	"minlength",
	"multiple",
	"muted",
	"name",
	"nonce",
	"noshade",
	"novalidate",
	"nowrap",
	"open",
	"optimum",
	"part",
	"pattern",
	"placeholder",
	"playsinline",
	"popover",
	"popovertarget",
	"popovertargetaction",
	"poster",
	"preload",
	"pubdate",
	"radiogroup",
	"readonly",
	"rel",
	"required",
	"rev",
	"reversed",
	"role",
	"rows",
	"rowspan",
	"spellcheck",
	"scope",
	"selected",
	"shape",
	"size",
	"sizes",
	"slot",
	"span",
	"srclang",
	"start",
	"src",
	"srcset",
	"step",
	"style",
	"summary",
	"tabindex",
	"title",
	"translate",
	"type",
	"usemap",
	"valign",
	"value",
	"width",
	"wrap",
	"xmlns",
	"accent-height",
	"accumulate",
	"additive",
	"alignment-baseline",
	"amplitude",
	"ascent",
	"attributename",
	"attributetype",
	"azimuth",
	"basefrequency",
	"baseline-shift",
	"begin",
	"bias",
	"by",
	"clip",
	"clippathunits",
	"clip-path",
	"clip-rule",
	"color",
	"color-interpolation",
	"color-interpolation-filters",
	"color-profile",
	"color-rendering",
	"cx",
	"cy",
	"d",
	"dx",
	"dy",
	"diffuseconstant",
	"direction",
	"display",
	"divisor",
	"dur",
	"edgemode",
	"elevation",
	"end",
	"exponent",
	"fill",
	"fill-opacity",
	"fill-rule",
	"filter",
	"filterunits",
	"flood-color",
	"flood-opacity",
	"font-family",
	"font-size",
	"font-size-adjust",
	"font-stretch",
	"font-style",
	"font-variant",
	"font-weight",
	"fx",
	"fy",
	"g1",
	"g2",
	"glyph-name",
	"glyphref",
	"gradientunits",
	"gradienttransform",
	"image-rendering",
	"in",
	"in2",
	"intercept",
	"k",
	"k1",
	"k2",
	"k3",
	"k4",
	"kerning",
	"keypoints",
	"keysplines",
	"keytimes",
	"lengthadjust",
	"letter-spacing",
	"kernelmatrix",
	"kernelunitlength",
	"lighting-color",
	"local",
	"marker-end",
	"marker-mid",
	"marker-start",
	"markerheight",
	"markerunits",
	"markerwidth",
	"maskcontentunits",
	"maskunits",
	"mask",
	"mask-type",
	"mode",
	"numoctaves",
	"offset",
	"operator",
	"opacity",
	"order",
	"orient",
	"orientation",
	"origin",
	"overflow",
	"paint-order",
	"path",
	"pathlength",
	"patterncontentunits",
	"patterntransform",
	"patternunits",
	"points",
	"preservealpha",
	"preserveaspectratio",
	"primitiveunits",
	"r",
	"rx",
	"ry",
	"radius",
	"refx",
	"refy",
	"repeatcount",
	"repeatdur",
	"restart",
	"result",
	"rotate",
	"scale",
	"seed",
	"shape-rendering",
	"slope",
	"specularconstant",
	"specularexponent",
	"spreadmethod",
	"startoffset",
	"stddeviation",
	"stitchtiles",
	"stop-color",
	"stop-opacity",
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-opacity",
	"stroke",
	"stroke-width",
	"surfacescale",
	"systemlanguage",
	"tablevalues",
	"targetx",
	"targety",
	"transform",
	"transform-origin",
	"text-anchor",
	"text-decoration",
	"text-rendering",
	"textlength",
	"u1",
	"u2",
	"unicode",
	"values",
	"viewbox",
	"visibility",
	"version",
	"vert-adv-y",
	"vert-origin-x",
	"vert-origin-y",
	"word-spacing",
	"writing-mode",
	"xchannelselector",
	"ychannelselector",
	"x",
	"x1",
	"x2",
	"y",
	"y1",
	"y2",
	"z",
	"zoomandpan",
	"accent",
	"accentunder",
	"bevelled",
	"close",
	"columnalign",
	"columnlines",
	"columnspacing",
	"columnspan",
	"denomalign",
	"depth",
	"display",
	"displaystyle",
	"encoding",
	"fence",
	"frame",
	"lquote",
	"lspace",
	"mathbackground",
	"mathcolor",
	"mathsize",
	"mathvariant",
	"maxsize",
	"minsize",
	"movablelimits",
	"notation",
	"numalign",
	"open",
	"rowalign",
	"rowlines",
	"rowspacing",
	"rowspan",
	"rspace",
	"rquote",
	"scriptlevel",
	"scriptminsize",
	"scriptsizemultiplier",
	"selection",
	"separator",
	"separators",
	"stretchy",
	"subscriptshift",
	"supscriptshift",
	"symmetric",
	"voffset",
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink",
	"scrolling",
	"frameborder",
];
const defaultTags = [
	'a', 'abbr', 'acronym', 'address', 'area', 'article', 'aside', 'audio', 'b', 'bdi', 'bdo', 'big', 'blink',
	'blockquote', 'body', 'br', 'button', 'canvas', 'caption', 'center', 'cite', 'code', 'col', 'colgroup',
	'content', 'data', 'datalist', 'dd', 'decorator', 'del', 'details', 'dfn', 'dialog', 'dir', 'div', 'dl', 'dt',
	'element', 'em', 'fieldset', 'figcaption', 'figure', 'font', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5',
	'h6', 'head', 'header', 'hgroup', 'hr', 'html', 'i', 'img', 'input', 'ins', 'kbd', 'label', 'legend', 'li',
	'main', 'map', 'mark', 'marquee', 'menu', 'menuitem', 'meter', 'nav', 'nobr', 'ol', 'optgroup', 'option',
	'output', 'p', 'picture', 'pre', 'progress', 'q', 'rp', 'rt', 'ruby', 's', 'samp', 'search', 'section',
	'select', 'shadow', 'slot', 'small', 'source', 'spacer', 'span', 'strike', 'strong', 'style', 'sub',
	'summary', 'sup', 'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'time', 'tr',
	'track', 'tt', 'u', 'ul', 'var', 'video', 'wbr', 'svg', 'altglyph', 'altglyphdef', 'altglyphitem',
	'animatecolor', 'animatemotion', 'animatetransform', 'circle', 'clippath', 'defs', 'desc', 'ellipse',
	'enterkeyhint', 'exportparts', 'filter', 'font', 'g', 'glyph', 'glyphref', 'hkern', 'image', 'inputmode',
	'line', 'lineargradient', 'marker', 'mask', 'metadata', 'mpath', 'part', 'path', 'pattern', 'polygon',
	'polyline', 'radialgradient', 'rect', 'stop', 'switch', 'symbol', 'text', 'textpath', 'title', 'tref',
	'tspan', 'view', 'vkern', 'feBlend', 'feColorMatrix', 'feComponentTransfer', 'feComposite',
	'feConvolveMatrix', 'feDiffuseLighting', 'feDisplacementMap', 'feDistantLight', 'feDropShadow',
	'feFlood', 'feFuncA', 'feFuncB', 'feFuncG', 'feFuncR', 'feGaussianBlur', 'feImage', 'feMerge',
	'feMergeNode', 'feMorphology', 'feOffset', 'fePointLight', 'feSpecularLighting', 'feSpotLight',
	'feTile', 'feTurbulence', 'math', 'menclose', 'merror', 'mfenced', 'mfrac', 'mglyph', 'mi',
	'mlabeledtr', 'mmultiscripts', 'mn', 'mo', 'mover', 'mpadded', 'mphantom', 'mroot', 'mrow', 'ms',
	'mspace', 'msqrt', 'mstyle', 'msub', 'msup', 'msubsup', 'mtable', 'mtd', 'mtext', 'mtr', 'munder',
	'munderover', 'mprescripts', '#text'
];
GM_addStyle(GM_getResourceText("iziToastCSS"));
GM_addStyle(GM_getResourceText("icomoonCSS"));
GM_addStyle(GM_getResourceText("swal"));
GM_addStyle(GM_getResourceText("animate"));
GM_addStyle(GM_getResourceText("walineCSS"));
GM_addStyle(`
.swal-fixed-popup {
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
}
details {
    padding: .5em 1em;
    margin: 1em 0 1em .2em;
    border-left-width: 5px;
    border-left-style: solid;
    overflow: hidden;
}
details.info {
    border-left-color: rgb(52, 152, 219);
}
details.success {
    border-left-color: rgb(82, 196, 26);
}
details.error {
    border-left-color: rgb(231, 76, 60);
}
details.warning {
    border-left-color: rgb(255, 193, 22);
}
details {
  display: block;
}
a[href="/user/1157535"][target="_blank"]:not(:has(> .luogu-username:first-child))::after {
    content: "AMLG";
    position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.user-header-top img[src="https://cdn.luogu.com.cn/upload/usericon/1157535.png"] + div.user-info.desktop-layout > div.luogu-username.user-name > span:first-child::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.luogu-username > *:nth-last-child(2)[href="/user/1157535"]::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.luogu-username > *:nth-child(1) > *:nth-child(1) > *:nth-child(1)[href="/user/1157535"]::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.luogu-username > span > span > a[href="/user/1157535"]::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.luogu-username > span > span > a[href="/user/1393230"]::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
a[href="/user/1393230"][target="_blank"]:not(:has(> .luogu-username:first-child))::after {
    content: "AMLG";
    position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.luogu-username > *:nth-last-child(2)[href="/user/1393230"]::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.user-header-top img[src="https://cdn.luogu.com.cn/upload/usericon/1393230.png"] + div.user-info.desktop-layout > div.luogu-username.user-name > span:first-child::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
.luogu-username > *:nth-child(1) > *:nth-child(1) > *:nth-child(1)[href="/user/1393230"]::after {
	content: "AMLG";
	position: relative;
    display: inline-block !important;
    background: #00ffff;
    color: white;
    font-weight: bold;
    padding: 4px 10px;
    border-radius: 100px;
    z-index: 2;
    overflow: hidden;
    transition: all 0.3s ease;
    font-size: 60%;
    margin-left: 5px;
    line-height: inherit !important;
    top: 5px;
}
`);
let foldingInterval = null;
let benbenctrlenterInited = false;
let slogenFunctionRunned = false;
let FullBenBenInited = false;
let nbnhhshInited = false;
let Notificationaaaaaaa = null;
let supabaseRunned = false;
let onlineInitialized = false;
let heartbeatInterval = null;
let currentAMLSettings = {
	slogenTimeEnabled: GM_getValue("amlSlogenTimeEnabled", false),
};
let live2DInited = false;
let ocrInitialized = false;
let MODEL_TOPOLOGY = null;
let WEIGHT_SPECS = null;
let WEIGHTS_BASE64 = null;
let isnew = null;
function getCurrentUserId() {
	try {
		const ctx = document.getElementById("lentille-context");
		if (ctx) {
			isnew = true;
			return JSON.parse(ctx.innerHTML).user.uid.toString();
		}
		if (typeof _feInjection !== "undefined" && _feInjection && _feInjection.currentUser) {
			isnew = false;
			return _feInjection.currentUser.uid.toString();
		}
		return null;
	} catch (e) {
		console.debug(e);
		return null;
	}
}
window.getCurrentUserId = getCurrentUserId;
unsafeWindow.getCurrentUserId = getCurrentUserId;
let NotificationCache = GM_getValue("AML_notification_cache", null);
let NotificationCacheTime = GM_getValue("AML_notification_cache_time", 0);
const NOTIFICATION_URLS = [
	"https://amlg.top/Amazing-Luogu/notification.json",
	"https://cdn.jsdmirror.cn/gh/Snow-Domain-Smart-Fox/Amazing-Luogu@main/notification.json",
	"https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/main/notification.json",
];
const NOTIFICATION_CACHE_VERSION_KEY = "notification_update_4";
const NotificationCacheVersion = GM_getValue(
	NOTIFICATION_CACHE_VERSION_KEY,
	false,
);
if (
	NotificationCache &&
	NotificationCacheVersion &&
	Date.now() - NotificationCacheTime < 24 * 60 * 60 * 1000
) {
	Notificationaaaaaaa = NotificationCache;
}
unsafeWindow.amlResetNotification = (id) => {
	GM_setValue("AML_notification_read_" + id, false);
	location.reload();
};
let AML_autoNotificationOpened = false;
let AML_notificationRetried = false;
function notificationRetryOrFail(message) {
	if (!AML_notificationRetried) {
		AML_notificationRetried = true;
		notificationFallback("通知加载失败，正在重试…");
		setTimeout(getNotification, 1500);
		return;
	}
	notificationFallback(message);
}
function openNotificationModal(notification) {
	const tmp = document.createElement("div");
	tmp.innerHTML = marked.parse(notification.content);
	renderMathInElement(tmp, {
		delimiters: [
			{ left: "$$", right: "$$", display: true },
			{ left: "$", right: "$", display: false },
		],
		strict: false,
		escape: false,
		preProcess: (math) => {
			let processed = math.replace(/\\(\r?\n)/g, "\\\\$1");
			return processed;
		},
	});
	const header = document.getElementById("aml-modal-header");
	const body = document.getElementById("aml-modal-body");
	const time = document.getElementById("aml-modal-time");
	const modal = document.getElementById("aml-notification-modal");
	if (!header || !body || !time || !modal) return;
	header.innerHTML =
		"<h4>" +
		notification.title +
		'</h4><button id="aml-close-modal" onclick="document.getElementById(\'aml-notification-modal\').classList.toggle(\'show\');" class="aml-header-btn"><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button>';
	body.innerHTML = tmp.innerHTML;
	time.innerHTML = notification.time;
	modal.classList.add("show");
}
function autoOpenLatestUnreadNotification(sortedResult) {
	if (AML_autoNotificationOpened) return;
	if (!Array.isArray(sortedResult) || sortedResult.length === 0) return;
	const unread = sortedResult.filter(
		(n) => !GM_getValue("AML_notification_read_" + n.id, false),
	);
	if (unread.length === 0) return;
	AML_autoNotificationOpened = true;
	openNotificationModal(unread[0]);
	markNotificationsReadWhenVisible(unread.map((n) => n.id));
}
function markNotificationsReadWhenVisible(ids) {
	const modal = document.getElementById("aml-notification-modal");
	if (!modal || ids.length === 0) return;
	const finish = () => {
		ids.forEach((id) =>
			document.dispatchEvent(
				new CustomEvent("AML_notification_read", { detail: { id } }),
			),
		);
		document
			.querySelectorAll("#aml-notification-list .aml-notification-item")
			.forEach((el) => el.classList.remove("unread"));
		document.querySelectorAll("#aml-notification-btn").forEach((btn) => {
			btn.children[0]?.classList.remove(
				"animate__animated",
				"animate__infinite",
				"animate__swing",
			);
		});
		const badge = document.getElementById("aml-notification-badge");
		if (badge) badge.style.display = "none";
	};
	const visible = () =>
		modal.classList.contains("show") && modal.getClientRects().length > 0;
	if (visible()) {
		finish();
		return;
	}
	const panel = document.querySelector(".searchAnywhere");
	if (!panel) return;
	const observer = new MutationObserver(() => {
		if (visible()) {
			observer.disconnect();
			finish();
		}
	});
	observer.observe(panel, { attributes: true, attributeFilter: ["style", "class"] });
	observer.observe(modal, { attributes: true, attributeFilter: ["class"] });
}
function notificationFallback(message) {
	const d = document.getElementById("aml-notification-list");
	if (d) {
		d.innerHTML = `<div style="text-align:center;padding:20px;color:#64748b;">${message}</div>`;
	}
}
function normalizeNotifications(data) {
	if (typeof data === "string") {
		try {
			data = JSON.parse(data);
		} catch (e) {
			return null;
		}
	}
	return Array.isArray(data) ? data : null;
}
function getNotification() {
	const cachedResult = normalizeNotifications(Notificationaaaaaaa);
	if (cachedResult) {
		let result__ = cachedResult;
		console.debug(result__);
		const sortedResult = result__.sort((a, b) => b.id - a.id);
		let inner = "";
		const d = document.getElementById("aml-notification-list");
		let markdown = "";
		if (!d) {
			console.debug("未找到通知列表容器，跳过通知渲染");
			return;
		}
		let node = null;
		d.innerHTML = "";
		sortedResult.forEach((notification) => {
			const parser = new DOMParser();
			node = parser.parseFromString(
				`<div class="aml-notification-item${GM_getValue("AML_notification_read_" + notification.id, false) ? "" : " unread"}">
				<div class="aml-notif-title">${notification.title}</div>
				<div class="aml-notif-time">${notification.time}</div>
			</div>`,
				"text/html",
			).body.firstChild;
			node.onclick = function () {
				console.debug(notification);
				const tmp = document.createElement("div");
				tmp.innerHTML = marked.parse(notification.content);
				console.debug(tmp);
				renderMathInElement(tmp, {
					delimiters: [
						{ left: "$$", right: "$$", display: true },
						{ left: "$", right: "$", display: false },
					],
					strict: false,
					escape: false,
					preProcess: (math) => {
						let processed = math.replace(/\\(\r?\n)/g, "\\\\$1");
						return processed;
					},
				});
				let Event1 = new CustomEvent("AML_notification_read", {
					detail: { id: notification.id },
				});
				document.dispatchEvent(Event1);
				this.classList.remove("unread");
				console.debug(document.getElementById("aml-modal-header"));
				document.getElementById("aml-modal-header").innerHTML =
					"<h4>" +
					notification.title +
					'</h4><button id="aml-close-modal" onclick="document.getElementById(\'aml-notification-modal\').classList.toggle(\'show\');" class="aml-header-btn"><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button>';
				console.debug(document.getElementById("aml-modal-body"));
				document.getElementById("aml-modal-body").innerHTML =
					tmp.innerHTML;
				document.getElementById("aml-modal-time").innerHTML = notification.time;
				document
					.getElementById("aml-notification-modal")
					.classList.add("show");
			};
			d.appendChild(node);
			if (!GM_getValue("AML_notification_read_" + notification.id, false)) {
				document.getElementById("aml-notification-badge").style.display =
					"block";
				document
					.querySelector(`#aml-notification-btn[onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');"]`).children[0]
					.classList.add("animate__animated");
				document
					.querySelector(`#aml-notification-btn[onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');"]`).children[0]
					.classList.add("animate__infinite");
				document
					.querySelector(`#aml-notification-btn[onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');"]`).children[0]
					.classList.add("animate__swing");
			}
		});
		$("#aml-notification-modal").click((e) => {
			if (e.target != document.querySelector("#aml-notification-modal")) {
				return;
			}
			console.debug(e.target);
			try {
				document.querySelector("#aml-notification-modal").classList.remove("show");
			} catch (e) {
				console.error(e);
			}
		});
			autoOpenLatestUnreadNotification(sortedResult);
		} else {
			requestNotifications(0);
		}
	}
	function requestNotifications(index) {
		if (index >= NOTIFICATION_URLS.length) {
			notificationRetryOrFail("通知加载失败，请检查网络后刷新页面重试");
			return;
		}
		const url = NOTIFICATION_URLS[index];
		const next = () => requestNotifications(index + 1);
		GM_xmlhttpRequest({
			method: "GET",
			url: url,
			timeout: 10000,
			responseType: "json",
			onload: function (response) {
				if (response.status >= 200 && response.status < 300) {
					const result__ = normalizeNotifications(response.response);
					if (result__) {
						Notificationaaaaaaa = result__;
						GM_setValue("AML_notification_cache", result__);
						GM_setValue("AML_notification_cache_time", Date.now());
						GM_setValue(NOTIFICATION_CACHE_VERSION_KEY, true);
					}
					console.debug("数据获取成功：", result__);
					if (Array.isArray(result__)) {
						const sortedResult = result__.sort((a, b) => b.id - a.id);
						let inner = "";
						const d = document.getElementById("aml-notification-list");
						let markdown = "";
						if (!d) {
							console.error("未找到通知列表容器，无法渲染通知");
							return;
						}
						let node = null;
						d.innerHTML = "";
						sortedResult.forEach((notification) => {
							const parser = new DOMParser();
							node = parser.parseFromString(
								`<div class="aml-notification-item${GM_getValue("AML_notification_read_" + notification.id, false) ? "" : " unread"}">
								<div class="aml-notif-title">${notification.title}</div>
								<div class="aml-notif-time">${notification.time}</div>
							</div>`,
								"text/html",
							).body.firstChild;
							node.onclick = function () {
								const tmp = document.createElement("div");
								tmp.innerHTML = marked.parse(notification.content);
								renderMathInElement(tmp, {
									delimiters: [
										{ left: "$$", right: "$$", display: true },
										{ left: "$", right: "$", display: false },
									],
									strict: false,
									escape: false,
									preProcess: (math) => {
										let processed = math.replace(/\\(\r?\n)/g, "\\\\$1");
										return processed;
									},
								});
								let Event1 = new CustomEvent("AML_notification_read", {
									detail: { id: notification.id },
								});
								document.dispatchEvent(Event1);
								this.classList.remove("unread");
								document.getElementById(
									"aml-modal-header",
								).innerHTML =
									"<h4>" +
									notification.title +
									'</h4><button id="aml-close-modal" onclick="document.getElementById(\'aml-notification-modal\').style.display = \'none\'; document.getElementById(\'aml-notification-modal\').classList.toggle(\'show\');" class="aml-header-btn"><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button>';
								document.getElementById("aml-modal-body").innerHTML =
									tmp.innerHTML;
								document.getElementById("aml-modal-time").innerHTML =
									notification.time;
								document
									.getElementById("aml-notification-modal")
									.classList.add("show");
							};
							d.appendChild(node);
							if (
								!GM_getValue("AML_notification_read_" + notification.id, false)
							) {
								document.getElementById(
									"aml-notification-badge",
								).style.display = "block";
								document
									.querySelector(`#aml-notification-btn[onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');"]`).children[0]
									.classList.add("animate__animated");
								document
									.querySelector(`#aml-notification-btn[onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');"]`).children[0]
									.classList.add("animate__infinite");
								document
									.querySelector(`#aml-notification-btn[onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');"]`).children[0]
									.classList.add("animate__swing");
							}
						});
						$("#aml-notification-modal").click((e) => {
							if (e.target != document.querySelector("#aml-notification-modal")) {
								return;
							}
							console.debug(e.target);
							try {
								document.querySelector("#aml-notification-modal").classList.remove("show");
							} catch (e) {
								console.error(e);
							}
						});
						autoOpenLatestUnreadNotification(sortedResult);
					} else {
						console.error("返回的数据不是数组格式：", result__);
						next();
					}
				} else {
					console.error("请求返回错误状态码：", response.status, url);
					next();
				}
			},
			onerror: function (error) {
				console.error("请求失败：", error, url);
				next();
			},
			ontimeout: function () {
				console.error("请求超时：", url);
				next();
			},
		});
	}
document.addEventListener("AML_notification_read", function (e) {
	GM_setValue("AML_notification_read_" + e.detail.id, true);
});
(function preloadNotifications() {
	let tries = 0;
	const tick = () => {
		if (document.getElementById("aml-notification-list")) {
			getNotification();
			return;
		}
		if (++tries < 40) setTimeout(tick, 150);
	};
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => setTimeout(tick, 0));
	} else {
		setTimeout(tick, 0);
	}
})();
unsafeWindow.gotolink = function (link) {
	window.location.href = link.trim();
};
function gettoken() {
	return (document.querySelector("meta[name=csrf-token]") || { content: "" })
		.content;
}
async function follow() {
	const followed = GM_getValue("amazing-luogu-followed-fixbug", false);
	if (!followed && window.location.href.includes("www.luogu.com.cn")) {
		return Swal.fire({
			title: "提示",
			html: "点击“确定”以关注作者洛谷账号，感谢支持！",
			showCancelButton: true,
			allowOutsideClick: false,
			allowEscapeKey: false,
			confirmButtonText: "确定",
			cancelButtonText: "取消",
		}).then(async (result) => {
			GM_setValue("amazing-luogu-followed-fixbug", true);
			if (result.isConfirmed) {
				Swal.fire({
					title: "正在关注中，请稍候",
					text: "如果长时间没有反应，可能是网络问题，请稍后手动关注zhangyimin12345和yangrenrui，谢谢！",
					didOpen: () => {
						Swal.showLoading();
					},
				});
				let result1 = await fetch(
					"https://www.luogu.com.cn/api/user/updateRelationShip",
					{
						headers: [
							["content-type", "application/json"],
							["referer", "https://www.luogu.com.cn/"],
							["x-csrf-token", gettoken()],
						],
						body: JSON.stringify({
							uid: 1393230,
							relationship: 1,
						}),
						method: "POST",
					},
				);
				let json1 = await result1.json();
				let result2 = await fetch(
					"https://www.luogu.com.cn/api/user/updateRelationShip",
					{
						headers: [
							["content-type", "application/json"],
							["referer", "https://www.luogu.com.cn/"],
							["x-csrf-token", gettoken()],
						],
						body: JSON.stringify({
							uid: 1157535,
							relationship: 1,
						}),
						method: "POST",
					},
				);
				let json2 = await result2.json();
				if (json1.errorMessage || json2.errorMessage) {
					await Swal.fire({
						title: "提示",
						text: "关注失败，您可能已经关注了作者。",
						icon: "info",
					});
				}
			}
		});
	}
}
async function all() {
	function main() {
		function checkNew() {
			if (document.getElementById("lentille-context")) {
				isnew = true;
			} else {
				isnew = false;
			}
		}
		checkNew();
		if (foldingInterval) {
			clearInterval(foldingInterval);
		}
		window.jQuery("*").off();
		window.jQuery(document).off();
		window.jQuery(window).off();
		window.jQuery
			("*")
			.each(function () {
				try {
					if (
						((this.innerHTML && this.className.includes("aml-")) ||
							this.className.includes("searchAnywhere") ||
							this.className.includes("welcomeContainer") || this.className.includes("cmd-exec-container")) &&
						!this.className.includes("aml-code") &&
						!this.className.includes("fold") &&
						!this.className.includes("aml-toggle-icon-wrapper")
					) {
						this.remove();
					}
				} catch (err) { }
			});
		document
			.querySelectorAll(
				'[id^="aml-"], .searchAnywhere, .searchAnywhereSettings, .searchAnywhereEntrance',
			)
			.forEach((el) => el.remove());
		(function ($, undefined) {
			"use strict";
			if (
				window.location.pathname.startsWith("/chat") ||
				window.location.pathname === "/"
			) {
				GM_addStyle(GM_getResourceText("hljs"));
				GM_addStyle(`
					.align-left {
						text-align: left !important;
					}
					.align-center {
						text-align: center !important;
					}
					.align-right {
						text-align: right !important;
					}
					.epigraph {
						width: 40%;
						margin-left: 60%;
					}
					.epigraph>:last-child {
						margin-top: 0;
						border-top: 1px solid #888;
						text-align: right;
					}
					summary {
						list-style: none;
						-webkit-user-select: none;
						user-select: none;
						outline: 0;
						margin: 0;
						position: relative;
						padding-left: 24px;
						font-weight: 700;
						list-style: none;
						display: list-item;
						min-height: 1em;
					}
					.foldable {
						padding: .5em 1em;
						margin: 1em 0 1em .2em;
						border-left-width: 5px;
						border-left-style: solid;
						overflow: hidden;
					}
					.foldable.info {
						border-left-color: rgb(52, 152, 219);
					}
					.foldable.warning {
						border-left-color: rgb(255, 193, 22);
					}
					.foldable.success {
						border-left-color: rgb(82, 196, 26);
					}
					.foldable.error {
						border-left-color: rgb(231, 76, 60);
					}
					.foldable.bug {
						border-left-color: rgb(231, 76, 60);
					}
					.foldable.flask {
						border-left-color: rgb(155, 89, 182);
					}
					details.info>summary {
						color: rgb(52, 152, 219);
					}
					details.warning>summary {
						color: rgb(255, 193, 22);
					}
					details.success>summary {
						color: rgb(82, 196, 26);
					}
					details.error>summary {
						color: rgb(231, 76, 60);
					}
					details.bug>summary {
						color: rgb(231, 76, 60);
					}
					details.flask>summary {
						color: rgb(155, 89, 182);
					}
					details.info>summary::before {
						-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>');
						mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>');
					}
					details.success>summary::before {
						-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>');
						mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>');
					}
					details.warning>summary::before {
						-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>');
						mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>');
					}
					details.error>summary::before {
						-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"/></svg>');
						mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg"%20viewBox="0 0 512 512"><path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z"/></svg>');
					}
					details.bug>summary::before {
						-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 0c53 0 96 43 96 96l0 3.6c0 15.7-12.7 28.4-28.4 28.4l-135.1 0c-15.7 0-28.4-12.7-28.4-28.4l0-3.6c0-53 43-96 96-96zM41.4 105.4c12.5-12.5 32.8-12.5 45.3 0l64 64c.7 .7 1.3 1.4 1.9 2.1c14.2-7.3 30.4-11.4 47.5-11.4l112 0c17.1 0 33.2 4.1 47.5 11.4c.6-.7 1.2-1.4 1.9-2.1l64-64c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3l-64 64c-.7 .7-1.4 1.3-2.1 1.9c6.2 12 10.1 25.3 11.1 39.5l64.3 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c0 24.6-5.5 47.8-15.4 68.6c2.2 1.3 4.2 2.9 6 4.8l64 64c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-63.1-63.1c-24.5 21.8-55.8 36.2-90.3 39.6L272 240c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 239.2c-34.5-3.4-65.8-17.8-90.3-39.6L86.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l64-64c1.9-1.9 3.9-3.4 6-4.8C101.5 367.8 96 344.6 96 320l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64.3 0c1.1-14.1 5-27.5 11.1-39.5c-.7-.6-1.4-1.2-2.1-1.9l-64-64c-12.5-12.5-12.5-32.8 0-45.3z"/></svg>');
						mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 0c53 0 96 43 96 96l0 3.6c0 15.7-12.7 28.4-28.4 28.4l-135.1 0c-15.7 0-28.4-12.7-28.4-28.4l0-3.6c0-53 43-96 96-96zM41.4 105.4c12.5-12.5 32.8-12.5 45.3 0l64 64c.7 .7 1.3 1.4 1.9 2.1c14.2-7.3 30.4-11.4 47.5-11.4l112 0c17.1 0 33.2 4.1 47.5 11.4c.6-.7 1.2-1.4 1.9-2.1l64-64c12.5-12.5 32.8-12.5 45.3 0s12.5 32.8 0 45.3l-64 64c-.7 .7-1.4 1.3-2.1 1.9c6.2 12 10.1 25.3 11.1 39.5l64.3 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c0 24.6-5.5 47.8-15.4 68.6c2.2 1.3 4.2 2.9 6 4.8l64 64c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-63.1-63.1c-24.5 21.8-55.8 36.2-90.3 39.6L272 240c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 239.2c-34.5-3.4-65.8-17.8-90.3-39.6L86.6 502.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l64-64c1.9-1.9 3.9-3.4 6-4.8C101.5 367.8 96 344.6 96 320l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64.3 0c1.1-14.1 5-27.5 11.1-39.5c-.7-.6-1.4-1.2-2.1-1.9l-64-64c-12.5-12.5-12.5-32.8 0-45.3z"/></svg>');
					}
					details.flask>summary::before {
						-webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M288 0L160 0 128 0C110.3 0 96 14.3 96 32s14.3 32 32 32l0 132.8c0 11.8-3.3 23.5-9.5 33.5L10.3 406.2C3.6 417.2 0 429.7 0 442.6C0 480.9 31.1 512 69.4 512l309.2 0c38.3 0 69.4-31.1 69.4-69.4c0-12.8-3.6-25.4-10.3-36.4L329.5 230.4c-6.2-10.1-9.5-21.7-9.5-33.5L320 64c17.7 0 32-14.3 32-32s-14.3-32-32-32L288 0zM192 196.8L192 64l64 0 0 132.8c0 23.7 6.6 46.9 19 67.1L309.5 320l-171 0L173 263.9c12.4-20.2 19-43.4 19-67.1z"/></svg>');
						mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M288 0L160 0 128 0C110.3 0 96 14.3 96 32s14.3 32 32 32l0 132.8c0 11.8-3.3 23.5-9.5 33.5L10.3 406.2C3.6 417.2 0 429.7 0 442.6C0 480.9 31.1 512 69.4 512l309.2 0c38.3 0 69.4-31.1 69.4-69.4c0-12.8-3.6-25.4-10.3-36.4L329.5 230.4c-6.2-10.1-9.5-21.7-9.5-33.5L320 64c17.7 0 32-14.3 32-32s-14.3-32-32-32L288 0zM192 196.8L192 64l64 0 0 132.8c0 23.7 6.6 46.9 19 67.1L309.5 320l-171 0L173 263.9c12.4-20.2 19-43.4 19-67.1z"/></svg>');
					}
					summary::before {
						content: "";
						background-color: currentcolor;
						-webkit-mask-size: contain;
						mask-size: contain;
						-webkit-mask-repeat: no-repeat;
						mask-repeat: no-repeat;
						-webkit-mask-position: center;
						mask-position: center;
						position: absolute;
						left: 0;
						top: 50%;
						transform: translateY(-50%);
						width: 16px;
						height: 16px;
						margin-right: 8px;
					}
					summary:after {
						content: "";
						background-color: currentcolor;
						-webkit-mask-size: contain;
						mask-size: contain;
						mask-image: url("data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20512%22%3E%3Cpath%20d%3D%22M246.6%20278.6c12.5-12.5%2012.5-32.8%200-45.3l-128-128c-9.2-9.2-22.9-11.9-34.9-6.9s-19.8%2016.6-19.8%2029.6l0%20256c0%2012.9%207.8%2024.6%2019.8%2029.6s25.7%202.2%2034.9-6.9l128-128z%22%2F%3E%3C%2Fsvg%3E");
						-webkit-mask-repeat: no-repeat;
						mask-repeat: no-repeat;
						-webkit-mask-position: center;
						mask-position: center;
						position: absolute;
						right: 0;
						top: 50%;
						transform: translateY(-50%);
						width: 16px;
						height: 16px;
						transition: transform .2s ease
					}
					details[open]>summary::after {
						transform: translateY(-50%) rotate(90deg);
					}
					.aml-memo-content pre code,
					.aml-luogu-md-rendered pre code{
						font-family: 'Consolas' !important;
						display: block !important;
						padding: 12px !important;
						padding-left: 20px !important;
						margin: 0 0 !important;
						background: #f8fafc !important;
						border-radius: 10px !important;
						border: 1px solid #e2e8f0 !important;
						color: #1e1e1e !important;
						overflow-x: auto !important;
						overflow-y: auto !important;
						line-height: 1.6 !important;
						font-size: 0.95rem !important;
						box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
					}
					.codecopy-btn {
						opacity: 0.7 !important;
						min-height: 1em;
						outline: 0;
						vertical-align: baseline;
						position: absolute;
						top: 40px !important;
						right: 10px !important;
						background: #f8fafc;
						padding: 6px 10px !important;
						color: rgba(0, 0, 0, 0.6);
						border: 1px solid rgba(0, 0, 0, 0.1);
						box-shadow: transparent 0px 0px 0px 1px inset, rgba(34, 36, 38, 0.15) 0px 0px 0px 0px inset;
						cursor: pointer;
						z-index: 10;
						text-transform: none;
						text-shadow: none;
						font-weight: 700;
						line-height: 1em;
						font-style: normal;
						text-align: center;
						text-decoration: none;
						border-radius: .28571429rem;
						font-size: 0.8rem !important;
						display: inline-block !important;
						padding-block: 1px;
						padding-inline: 6px;
						margin: 0 .25em 0 0;
					}
					.codecopy-btn svg {
						font-weight: 0.8rem !important;
					}
					.codecopy-btn:active {
						background-color: rgb(186, 187, 188);
						color: rgba(0, 0, 0, 0.9);
					}
					.codecopy-btn:hover {
						background: #fff;
						transform: translateY(-1px);
						background-color: rgb(202, 203, 205);
						box-shadow: transparent 0px 0px 0px 1px inset, rgba(34, 36, 38, 0.15) 0px 0px 0px 0px inset;
						color: rgba(0, 0, 0, 0.8);
					}
					.codecopy-btn:focus {
						background-color: rgb(202, 203, 205);
						color: rgba(0, 0, 0, 0.8);
					}`);
			}
			function injectSvgSymbol() {
				const svgSpriteId = "ag-svg-sprite";
				if (document.getElementById(svgSpriteId)) {
					return;
				}
				const svgSprite = document.createElementNS(
					"http://www.w3.org/2000/svg",
					"svg",
				);
				svgSprite.id = svgSpriteId;
				svgSprite.style.display = "none";
				svgSprite.innerHTML = `
					<symbol id="icon-drafts" viewBox="0 0 24 24">
						<path d="M12 12.984l8.25-5.156-8.25-4.828-8.25 4.828zM21.984 8.016v9.984q0 0.797-0.586 1.406t-1.383 0.609h-16.031q-0.797 0-1.383-0.609t-0.586-1.406v-9.984q0-1.172 0.938-1.734l9.047-5.297 9.047 5.297q0.938 0.563 0.938 1.734z"></path>
					</symbol>
				`;
				if (document.body) {
					document.body.insertBefore(svgSprite, document.body.firstChild);
				} else {
					addManagedEventListener(document, "DOMContentLoaded", () => {
						document.body.insertBefore(svgSprite, document.body.firstChild);
					});
				}
			}
			GM_addStyle(`
				.icon-drafts-inline {
					width: 22px !important;
					height: 22px !important;
					margin-left: -5px;
					margin-top: -2px;
					vertical-align: middle !important;
				}
			`);
			injectSvgSymbol();
			const customExtensions = [
				{
					name: "alignBlock",
					level: "block",
					start(src) {
						return src.match(/^:::\s*align\s*\{([^}]+)\}/)?.index;
					},
					tokenizer(src, tokens) {
						const match = src.match(
							/^:::\s*align\s*\{([^}]+)\}([\s\S]*?)\n:::/,
						);
						if (match) {
							return {
								type: "alignBlock",
								raw: match[0],
								align: match[1].trim(),
								content: match[2].trim(),
							};
						}
					},
					renderer(token) {
						return `<p style="text-align: ${token.align};">${marked.parse(token.content)}</p>`;
					},
				},
				{
					name: "epigraph",
					level: "block",
					start(src) {
						return src.match(/^:::\s*epigraph(\[([^\]]+)\])?\s*:::/)?.index;
					},
					tokenizer(src, tokens) {
						const match = src.match(
							/^:::\s*epigraph(\[([^\]]+)\])?\s*([\s\S]*?)\s*:::/,
						);
						if (match) {
							return {
								type: "epigraph",
								raw: match[0],
								author: match[2] || "",
								content: match[3].trim(),
							};
						}
					},
					renderer(token) {
						const hasSource = token.author ? " has-source" : "";
						const authorPart = token.author ? `<p>${token.author}</p>` : "";
						return `<div class="epigraph${hasSource}"><p>${marked.parse(token.content)}</p>${authorPart}</div>`;
					},
				},
				{
					name: "foldable",
					level: "block",
					start(src) {
						return src.match(/^:{3,}\s*(info|success|warning|error|bug|flask)/)?.index;
					},
					tokenizer(src, tokens) {
						const colonMatch = src.match(/^(:{3,})\s*(info|success|warning|error|bug|flask)/);
						if (colonMatch) {
							const colonCount = colonMatch[1].length;
							const endMarker = ':'.repeat(colonCount);
							const lines = src.split('\n');
							let content = '';
							let endLineIndex = -1;
							for (let i = 1; i < lines.length; i++) {
								if (lines[i].trim() === endMarker) {
									endLineIndex = i;
									break;
								}
								content += (i > 1 ? '\n' : '') + lines[i];
							}
							if (endLineIndex !== -1) {
								const titleMatch = src.match(/\[([^\]]+)\]/);
								const optionsMatch = src.match(/\{([^}]+)\}/);
								return {
									type: "foldable",
									raw: lines.slice(0, endLineIndex + 1).join('\n'),
									foldType: colonMatch[2] || "info",
									title: titleMatch ? titleMatch[1] : "",
									options: optionsMatch ? optionsMatch[1] : "",
									content: content.trim(),
									level: colonCount - 3,
								};
							}
						}
					},
					renderer(token) {
						const isOpen = token.options.includes("open");
						const indentStyle = token.level > 0 ? `style="padding-left: ${token.level * 20}px;"` : '';
						return `<details class="${token.foldType}" ${isOpen ? 'open=""' : ''} ${indentStyle}><summary>${token.title || "点击展开"}</summary>${marked.parse(token.content)}</details>`;
					},
				},
				{
					name: "cuteTable",
					level: "block",
					start(src) {
						return src.match(/^:::\s*cute-table(\s*\{([^}]+)\})?\s*$/)?.index;
					},
					tokenizer(src, tokens) {
						const match = src.match(
							/^:::\s*cute-table(\s*\{([^}]+)\})?\s*\n([\s\S]*?)\n:::/,
						);
						if (match) {
							return {
								type: "cuteTable",
								raw: match[0],
								options: match[2] || "",
								content: match[3].trim(),
							};
						}
					},
					renderer(token) {
						return `<div>${marked.parse(token.content)}</div>`;
					},
				},
				{
					name: "bilibili",
					level: "inline",
					start(src) {
						return src.match(/^\!\[.*?\]\(bilibili:/)?.index;
					},
					tokenizer(src, tokens) {
						const match = src.match(/^\!\[([^\]]*)\]\(bilibili:([a-zA-Z0-9]+)\)/);
						if (match) {
							return {
								type: "bilibili",
								raw: match[0],
								alt: match[1] || "video",
								bvid: match[2],
							};
						}
					},
					renderer(token) {
						return `<div src="bilibili://${token.bvid}" alt="${token.alt}" style="position: relative; padding-bottom: 62.5%;"><iframe src="https://player.bilibili.com/player.html?danmaku=0&amp;autoplay=0&amp;playlist=0&amp;muted=0&amp;bvid=${token.bvid}" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="" style="position: absolute; top: 0px; left: 0px; width: 100%; height: 100%;"></iframe></div>`;
					},
				},
				{
					name: "taskList",
					level: "block",
					start(src) {
						return src.match(/^\s*-\s*\[[ xX]\]\s/)?.index;
					},
					tokenizer(src, tokens) {
						const match = src.match(/^\s*-\s*\[([ xX])\]\s+([^\n]+)/);
						if (match) {
							return {
								type: "taskList",
								raw: match[0],
								checked: match[1] !== " ",
								text: match[2],
							};
						}
					},
					renderer(token) {
						return `<li class="task-list-item"><input type="checkbox" ${token.checked ? 'checked=""' : ''} disabled="">${marked.parseInline(token.text)}</li>`;
					},
				},
			];
			marked.use({ extensions: customExtensions });
			const renderer = new marked.Renderer();
			renderer.code = function (text, lang, escaped) {
				let originalText = text;
				if (escaped) {
					const textarea = document.createElement('textarea');
					textarea.innerHTML = text;
					originalText = textarea.value;
				} else {
					originalText = text;
				}
				let highlightCode = originalText;
				if (lang && hljs.getLanguage(lang)) {
					highlightCode = hljs.highlight(originalText, { language: lang }).value;
				} else if (lang) {
					highlightCode = hljs.highlightAuto(originalText).value;
				} else {
					try {
						highlightCode = hljs.highlightAuto(originalText).value;
					} catch (e) {
						highlightCode = originalText;
					}
				}
				const textarea = document.createElement('textarea');
				textarea.innerHTML = highlightCode;
				highlightCode = textarea.value;
				const lineNumbers = lang?.includes("line-numbers");
				const linesMatch = lang?.match(/lines=(\d+)-(\d+)/);
				const showLineNumbers = lineNumbers && !lang.includes("hide-numbers");
				const highlightRange = linesMatch ? { start: parseInt(linesMatch[1]), end: parseInt(linesMatch[2]) } : null;
				const cleanLang = lang?.replace(/(line-numbers|lines=\d+-\d+)\s*/g, "").trim() || "";
				const lineCount = (originalText || "").split("\n").length;
				let lineNumbersHtml = "";
				if (showLineNumbers) {
					lineNumbersHtml = `<span aria-hidden="true" class="line-numbers-rows">${Array.from({ length: lineCount }, () => '<span></span>').join('')}</span>`;
				}
				let highlightDiv = "";
				if (highlightRange) {
					const top = (highlightRange.start - 1) * 21;
					const height = (highlightRange.end - highlightRange.start + 1) * 21;
					highlightDiv = `<div aria-hidden="true" data-range="${highlightRange.start}-${highlightRange.end}" class="line-highlight" style="top: ${top}px; height: ${height}px;"></div>`;
				}
				let classes = "pre";
				if (showLineNumbers) classes += " line-numbers";
				if (!showLineNumbers && linesMatch) classes += " hide-numbers";
				if (cleanLang) classes += ` language-${cleanLang}`;
				if (linesMatch) classes += ` data-line="${linesMatch[1]}-${linesMatch[2]}"`;
				return `<div class="code-container"><pre class="${classes}" tabindex="0"><code class="language-${cleanLang}">${highlightCode}${lineNumbersHtml}${highlightDiv}</code></pre></div>`;
			};
			renderer.listitem = function (text, task, checked) {
				if (task) {
					return `<li class="task-list-item"><input type="checkbox" ${checked ? 'checked=""' : ''} disabled="">${text}</li>`;
				}
				return `<li>${text}</li>`;
			};
			renderer.list = function (body, ordered, start) {
				const hasTaskList = body.includes('task-list-item');
				const classAttr = hasTaskList ? ' class="contains-task-list"' : '';
				if (ordered) {
					return `<ol${classAttr}>${body}</ol>`;
				}
				return `<ul${classAttr}>${body}</ul>`;
			};
			renderer.table = function (header, body) {
				const rows = body.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || [];
				const processedRows = [];
				const rowspans = {};
				const colspans = {};
				rows.forEach((row, rowIndex) => {
					const cells = row.match(/<td[^>]*>[\s\S]*?<\/td>/g) || [];
					const processedCells = [];
					let colIndex = 0;
					cells.forEach((cell, cellIndex) => {
						while (rowspans[`${rowIndex}-${colIndex}`]) {
							colIndex++;
						}
						const cellContent = cell.match(/>([\s\S]*?)</)?.[1]?.trim() || "";
						if (cellContent === "^") {
							const prevRowIndex = rowIndex - 1;
							let prevColIndex = colIndex;
							while (colspans[`${prevRowIndex}-${prevColIndex}`]) {
								prevColIndex++;
							}
							rowspans[`${prevRowIndex}-${prevColIndex}`] = (rowspans[`${prevRowIndex}-${prevColIndex}`] || 1) + 1;
							return;
						} else if (cellContent === "<") {
							const prevColIndex = colIndex - 1;
							colspans[`${rowIndex}-${prevColIndex}`] = (colspans[`${rowIndex}-${prevColIndex}`] || 1) + 1;
							return;
						}
						const rowspan = rowspans[`${rowIndex}-${colIndex}`] || 1;
						const colspan = colspans[`${rowIndex}-${colIndex}`] || 1;
						let attrs = "";
						if (rowspan > 1) attrs += ` rowspan="${rowspan}"`;
						if (colspan > 1) attrs += ` colspan="${colspan}"`;
						processedCells.push(`<td${attrs}>${cellContent}</td>`);
						colIndex++;
					});
					if (processedCells.length > 0) {
						processedRows.push(`<tr>${processedCells.join('')}</tr>`);
					}
				});
				return `<table><colgroup>${header.match(/<th[^>]*>/g)?.map(() => '<col class="">').join('')}</colgroup><thead>${header}</thead><tbody>${processedRows.join('')}</tbody></table>`;
			};
			renderer.link = function (href, title, text) {
				let realHref = href || "";
				if (realHref.startsWith("luogu://")) {
					realHref = "/" + realHref.slice(8);
				}
				realHref = realHref.replace(/"/g, "%22");
				const titleAttr = title ? ` title="${title}"` : "";
				return `<a href="${realHref}"${titleAttr}>${text}</a>`;
			};
			marked.setOptions({
				renderer: renderer,
				breaks: false,
				gfm: true,
				mangle: false,
				headerIds: false,
				escape: false,
			});
			const renderMarkdown = (text) => {
				let tmp = document.createElement("div");
				tmp.innerHTML = marked.parse(text);
				renderMathInElement(tmp, {
					delimiters: [
						{ left: "$$", right: "$$", display: true },
						{ left: "$", right: "$", display: false },
					],
					errorCallback: (msg, err) => {
						console.error("MathJax Error:", msg, err);
					},
					errorSettings: {
						message: ["[MathJax error]"],
						style: {
							"font-size": "1.2em",
							color: "red",
						},
					},
				});
				return tmp.innerHTML;
			};
			function addCopyButtons(eee) {
				const preElements = eee.querySelectorAll("pre code");
				preElements.forEach((codeElement) => {
					if (!codeElement.parentElement.querySelector(".codecopy-btn")) {
						const button = document.createElement("button");
						button.innerHTML = '<i class="fa fa-copy"></i>';
						button.classList.add("codecopy-btn");
						const div = document.createElement("div");
						div.style = "width:100%; position:relative;";
						div.appendChild(button);
						codeElement.before(div);
						new ClipboardJS(button, {
							text: () => codeElement.innerText.replace(/\n/g, "\n"),
						})
							.on("success", (e) => {
								e.trigger.innerHTML = '<i class="fa fa-check"></i>';
								setTimeout(
									() => (e.trigger.innerHTML = '<i class="fa fa-copy"></i>'),
									1000,
								);
							})
							.on("error", (e) => {
								e.trigger.innerHTML = '<i class="fa fa-xmark"></i>';
								setTimeout(
									() => (e.trigger.innerHTML = '<i class="fa fa-copy"></i>'),
									1000,
								);
							});
					}
				});
			}
			const currentPath = window.location.pathname;
			currentAMLSettings = {
				vscodeLuoguEnabled: GM_getValue("amlVscodeLuoguEnabled", false),
				codeforcesOriginDifEnabled: GM_getValue(
					"amlCodeforcesOriginDifEnabled",
					true,
				),
				userSearchEnabled: GM_getValue("amlUserSearchEnabled", true),
				showUserIntroductionEnabled: GM_getValue(
					"amlShowUserIntroductionEnabled",
					true,
				),
				benbentopEnabled: GM_getValue("amlBenbentopEnabled", true),
				extendTaskEnabled: GM_getValue("amlExtendTaskEnabled", true),
				userMarkEnabled: GM_getValue("amlUserMarkEnabled", true),
				userEloColorEnabled: GM_getValue("amlUserEloColorEnabled", true),
				benbenctrlenterEnabled: GM_getValue("amlBenbenctrlenterEnabled", true),
				live2DEnabled: GM_getValue("amlLive2DEnabled", false),
				runCommandEnabled: GM_getValue("amlRunCommandEnabled", true),
				fullBenBenEnabled: GM_getValue("amlFullBenBenEnabled", true),
				contestReplayEnabled: GM_getValue("amlContestReplayEnabled", true),
				OCRCaptchaEnabled: GM_getValue("amlOCRCaptchaEnabled", true),
				acceptedProblemCmpEnabled: GM_getValue(
					"amlAcceptedProblemCmpEnabled",
					true,
				),
				autoO2Enabled: GM_getValue("amlAutoO2Enabled", false),
				slogenTimeFormat: GM_getValue(
					"amlSlogenTimeFormat",
					"{time} || {format}",
				),
				discussListLengthEnabled: GM_getValue(
					"amlDiscussListLengthEnabled",
					false,
				),
				slogenTimeEnabled: GM_getValue("amlSlogenTimeEnabled", false),
				nbnhhshEnabled: GM_getValue("amlNbnhhshEnabled", true),
				problemRandom: GM_getValue("amlProblemRandom", true),
				useAMLGTOP: GM_getValue("amlUseAMLGTOP", false),
				isOpen: GM_getValue("amlPanelOpen", true),
				chatMarkdown: GM_getValue("amlChatMarkdown", true),
				problemColors: GM_getValue("amlProblemColors", true),
				coverRemoval: GM_getValue("amlCoverRemoval", false),
				captchaAutofill: GM_getValue("amlCaptchaAutofill", false),
				problemJumper: GM_getValue("amlProblemJumper", true),
				saveStationJumper: GM_getValue("amlSaveStationJumper", true),
				codeFolding: GM_getValue("amlCodeFolding", true),
				problemBackgroundFoldEnabled: GM_getValue(
					"amlProblemBackgroundFoldEnabled",
					true,
				),
				problemBackgroundFoldThreshold: GM_getValue(
					"amlProblemBackgroundFoldThreshold",
					200,
				),
				achievementBannerEnabled: GM_getValue(
					"amlAchievementBannerEnabled",
					false,
				),
				followerCheckerEnabled: GM_getValue(
					"amlFollowerCheckerEnabled",
					false,
				),
				recordTestcaseBgEnabled: GM_getValue(
					"amlRecordTestcaseBgEnabled",
					false,
				),
				autoCheckIn: GM_getValue("amlAutoCheckIn", true),
				captchaOCREndpoint: GM_getValue(
					"amlCaptchaOCREndpoint",
					"http://8.140.166.24:44963/?base64=",
				),
				vscodePort: GM_getValue("amlVscodePort", 1145),
				discussListLength: GM_getValue("amlDiscussListLength", 20),
				colorUpdateInterval: GM_getValue("amlColorUpdateInterval", 300),
				memoContent: GM_getValue(
					"amlMemoContent",
					"关注 zhangyimin12345 谢谢啦！",
				),
				memoEnabled: GM_getValue("amlMemoEnabled", true),
				buttonUnlocker: GM_getValue("amlButtonUnlocker", true),
				problemJumpStyling: GM_getValue("amlProblemJumpStyling", true),
				autoExpandBenben: GM_getValue("amlAutoExpandBenben", true),
				benbenBlockedUids: GM_getValue("amlBenbenBlockedUids", [""]),
				copyMarkdownEnabled: GM_getValue("amlCopyMarkdownEnabled", true),
				discussCopyButtonEnabled: GM_getValue(
					"amlDiscussCopyButtonEnabled",
					true,
				),
				walineEnabled: GM_getValue("amlWalineEnabled", false),
				customCSS: GM_getValue("amlCustomCSS", ""),
				customCSSPosition: GM_getValue("amlCustomCSSPosition", "head"),
				customFontURL: GM_getValue("amlCustomFontURL", ""),
				customFontEnabled: GM_getValue("amlCustomFontEnabled", true),
				customStyleEnabled: GM_getValue("amlCustomStyleEnabled", true),
				defaultCodeEnabled: GM_getValue("amlDefaultCodeEnabled", true),
				defaultCodeContent: GM_getValue("amlDefaultCodeContent", ""),
				autoReplyEnabled: GM_getValue("amlAutoReplyEnabled", false),
				autoReplyFocusModeMessage: GM_getValue(
					"amlAutoReplyFocusModeMessage",
					"该用户开启了专注模式认真学术，可能暂时无法回复您的私信！",
				),
				autoReplyNormalMessage: GM_getValue(
					"amlAutoReplyNormalMessage",
					"已经提示该用户，请耐心等待 TA 的回复！",
				),
				userFinderEnabled: GM_getValue("amlUserFinderEnabled", false),
				focusModeEnabled: GM_getValue("amlFocusModeEnabled", false),
				focusModeHideChat: GM_getValue("amlFocusModeHideChat", true),
				focusModeHideNotification: GM_getValue(
					"amlFocusModeHideNotification",
					true,
				),
				focusModeHideArticle: GM_getValue("amlFocusModeHideArticle", true),
				focusModeHidePaste: GM_getValue("amlFocusModeHidePaste", true),
				focusModeHideSolution: GM_getValue("amlFocusModeHideSolution", true),
				focusModeHideContest: GM_getValue("amlFocusModeHideContest", false),
				focusModeHideUser: GM_getValue("amlFocusModeHideUser", true),
				focusModeHideTicket: GM_getValue("amlFocusModeHideTicket", true),
				focusModeHideHelp: GM_getValue("amlFocusModeHideHelp", true),
				focusModeHideFooter: GM_getValue("amlFocusModeHideFooter", true),
				focusModeHideZhiNeng: GM_getValue("amlFocusModeHideZhiNeng", true),
				focusModeHideHome: GM_getValue("amlFocusModeHideHome", true),
				focusModeHideAD: GM_getValue("amlFocusModeHideAD", true),
				focusModeHidePunchAndAd: GM_getValue(
					"amlFocusModeHidePunchAndAd",
					false,
				),
				focusModeHidediscuss: GM_getValue("amlFocusModeHidediscuss", true),
				focusModeHideFriendLinks: GM_getValue(
					"amlFocusModeHideFriendLinks",
					true,
				),
				focusModeHideTeam: GM_getValue("amlFocusModeHideTeam", true),
				focusModeHideTag: GM_getValue("amlFocusModeHideTag", true),
				focusModeHideThemeList: GM_getValue("amlFocusModeHideThemeList", true),
				focusModeHideImageHosting: GM_getValue(
					"amlFocusModeHideImageHosting",
					true,
				),
				focusModeHideRank: GM_getValue("amlFocusModeHideRank", true),
				focusModeHideJudgement: GM_getValue("amlFocusModeHideJudgement", true),
				focusModeHidePage: GM_getValue("amlFocusModeHidePage", true),
				focusModeHideLinksButtons: GM_getValue(
					"amlFocusModeHideLinksButtons",
					true,
				),
				focusModeHideSidebarLeft: GM_getValue(
					"amlFocusModeHideSidebarLeft",
					true,
				),
				focusModeHideSidebarRight: GM_getValue(
					"amlFocusModeHideSidebarRight",
					true,
				),
				focusModeHideBenben: GM_getValue("amlFocusModeHideBenben", true),
				focusModeHideBenbenInput: GM_getValue(
					"amlFocusModeHideBenbenInput",
					true,
				),
				focusModeHideBenbenMore: GM_getValue(
					"amlFocusModeHideBenbenMore",
					true,
				),
				focusModeHideProblemStats: GM_getValue(
					"amlFocusModeHideProblemStats",
					true,
				),
				focusModeHideProblemSolutions: GM_getValue(
					"amlFocusModeHideProblemSolutions",
					true,
				),
				focusModeHideProblemTickets: GM_getValue(
					"amlFocusModeHideProblemTickets",
					true,
				),
				focusModeHideProblemProviders: GM_getValue(
					"amlFocusModeHideProblemProviders",
					true,
				),
				focusModeHideProblemPersonalList: GM_getValue(
					"amlFocusModeHideProblemPersonalList",
					true,
				),
				focusModeHideProblemTeamList: GM_getValue(
					"amlFocusModeHideProblemTeamList",
					true,
				),
				focusModeHideProblemDiscuss: GM_getValue(
					"amlFocusModeHideProblemDiscuss",
					true,
				),
				focusModeHideProblemTags: GM_getValue(
					"amlFocusModeHideProblemTags",
					true,
				),
				focusModeHideTrainingStats: GM_getValue(
					"amlFocusModeHideTrainingStats",
					true,
				),
				focusModeHideTrainingOperations: GM_getValue(
					"amlFocusModeHideTrainingOperations",
					true,
				),
				focusModeHideRecordFilters: GM_getValue(
					"amlFocusModeHideRecordFilters",
					true,
				),
				chatNotificationEnabled: GM_getValue(
					"amlChatNotificationEnabled",
					true,
				),
				emojiRenderingEnabled: GM_getValue("amlEmojiRenderingEnabled", true),
				superEmojiEnabled: GM_getValue("amlSuperEmojiEnabled", false),
				aiProblemAnalysisEnabled: GM_getValue("amlAIProblemAnalysisEnabled", false),
				aiProblemAnalysisApiUrl: GM_getValue("amlAIProblemAnalysisApiUrl", ""),
				aiProblemAnalysisApiKey: GM_getValue("amlAIProblemAnalysisApiKey", ""),
				aiProblemAnalysisModel: GM_getValue("amlAIProblemAnalysisModel", "gpt-3.5-turbo"),
				autoJudgeEnabled: GM_getValue("amlAutoJudgeEnabled", true),
				contestCalendarEnabled: GM_getValue("amlContestCalendarEnabled", true),
				darkMode: GM_getValue("amlDarkMode", "auto"),
			};
			const settingKeyMap = {
				vscodeLuoguEnabled: "amlVscodeLuoguEnabled",
				showUserIntroductionEnabled: "amlShowUserIntroductionEnabled",
				extendTaskEnabled: "amlExtendTaskEnabled",
				benbenctrlenterEnabled: "amlBenbenctrlenterEnabled",
				live2DEnabled: "amlLive2DEnabled",
				userEloColorEnabled: "amlUserEloColorEnabled",
				userMarkEnabled: "amlUserMarkEnabled",
				benbentopEnabled: "amlBenbentopEnabled",
				runCommandEnabled: "amlRunCommandEnabled",
				fullBenBenEnabled: "amlFullBenBenEnabled",
				contestReplayEnabled: "amlContestReplayEnabled",
				OCRCaptchaEnabled: "amlOCRCaptchaEnabled",
				acceptedProblemCmpEnabled: "amlAcceptedProblemCmpEnabled",
				autoO2Enabled: "amlAutoO2Enabled",
				codeforcesOriginDifEnabled: "amlCodeforcesOriginDifEnabled",
				slogenTimeFormat: "amlSlogenTimeFormat",
				slogenTimeEnabled: "amlSlogenTimeEnabled",
				discussListLengthEnabled: "amlDiscussListLengthEnabled",
				nbnhhshEnabled: "amlNbnhhshEnabled",
				problemRandom: "amlProblemRandom",
				useAMLGTOP: "amlUseAMLGTOP",
				isOpen: "amlPanelOpen",
				chatMarkdown: "amlChatMarkdown",
				problemColors: "amlProblemColors",
				coverRemoval: "amlCoverRemoval",
				captchaAutofill: "amlCaptchaAutofill",
				problemJumper: "amlProblemJumper",
				saveStationJumper: "amlSaveStationJumper",
				captchaOCREndpoint: "amlCaptchaOCREndpoint",
				vscodePort: "amlVscodePort",
				discussListLength: "amlDiscussListLength",
				colorUpdateInterval: "amlColorUpdateInterval",
				codeFolding: "amlCodeFolding",
				problemBackgroundFoldEnabled: "amlProblemBackgroundFoldEnabled",
				problemBackgroundFoldThreshold: "amlProblemBackgroundFoldThreshold",
				achievementBannerEnabled: "amlAchievementBannerEnabled",
				followerCheckerEnabled: "amlFollowerCheckerEnabled",
				recordTestcaseBgEnabled: "amlRecordTestcaseBgEnabled",
				autoCheckIn: "amlAutoCheckIn",
				memoEnabled: "amlMemoEnabled",
				memoContent: "amlMemoContent",
				buttonUnlocker: "amlButtonUnlocker",
				problemJumpStyling: "amlProblemJumpStyling",
				userSearchEnabled: "amlUserSearchEnabled",
				benbenBlockedUids: "amlBenbenBlockedUids",
				autoExpandBenben: "amlAutoExpandBenben",
				copyMarkdownEnabled: "amlCopyMarkdownEnabled",
				discussCopyButtonEnabled: "amlDiscussCopyButtonEnabled",
				walineEnabled: "amlWalineEnabled",
				customCSS: "amlCustomCSS",
				customCSSPosition: "amlCustomCSSPosition",
				customFontURL: "amlCustomFontURL",
				customFontEnabled: "amlCustomFontEnabled",
				customStyleEnabled: "amlCustomStyleEnabled",
				defaultCodeEnabled: "amlDefaultCodeEnabled",
				defaultCodeContent: "amlDefaultCodeContent",
				autoReplyEnabled: "amlAutoReplyEnabled",
				autoReplyFocusModeMessage: "amlAutoReplyFocusModeMessage",
				autoReplyNormalMessage: "amlAutoReplyNormalMessage",
				userFinderEnabled: "amlUserFinderEnabled",
				focusModeEnabled: "amlFocusModeEnabled",
				focusModeHideChat: "amlFocusModeHideChat",
				focusModeHideNotification: "amlFocusModeHideNotification",
				focusModeHideArticle: "amlFocusModeHideArticle",
				focusModeHidePaste: "amlFocusModeHidePaste",
				focusModeHideSolution: "amlFocusModeHideSolution",
				focusModeHideContest: "amlFocusModeHideContest",
				focusModeHideUser: "amlFocusModeHideUser",
				focusModeHideTicket: "amlFocusModeHideTicket",
				focusModeHideHelp: "amlFocusModeHideHelp",
				focusModeHideFooter: "amlFocusModeHideFooter",
				focusModeHideZhiNeng: "amlFocusModeHideZhiNeng",
				focusModeHideHome: "amlFocusModeHideHome",
				focusModeHideAD: "amlFocusModeHideAD",
				focusModeHidePunchAndAd: "amlFocusModeHidePunchAndAd",
				focusModeHidediscuss: "amlFocusModeHidediscuss",
				focusModeHideFriendLinks: "amlFocusModeHideFriendLinks",
				focusModeHideTeam: "amlFocusModeHideTeam",
				focusModeHideTag: "amlFocusModeHideTag",
				focusModeHideThemeList: "amlFocusModeHideThemeList",
				focusModeHideImageHosting: "amlFocusModeHideImageHosting",
				focusModeHideRank: "amlFocusModeHideRank",
				focusModeHideJudgement: "amlFocusModeHideJudgement",
				focusModeHidePage: "amlFocusModeHidePage",
				focusModeHideLinksButtons: "amlFocusModeHideLinksButtons",
				focusModeHideSidebarLeft: "amlFocusModeHideSidebarLeft",
				focusModeHideSidebarRight: "amlFocusModeHideSidebarRight",
				focusModeHideBenben: "amlFocusModeHideBenben",
				focusModeHideBenbenInput: "amlFocusModeHideBenbenInput",
				focusModeHideBenbenMore: "amlFocusModeHideBenbenMore",
				focusModeHideProblemStats: "amlFocusModeHideProblemStats",
				focusModeHideProblemSolutions: "amlFocusModeHideProblemSolutions",
				focusModeHideProblemTickets: "amlFocusModeHideProblemTickets",
				focusModeHideProblemProviders: "amlFocusModeHideProblemProviders",
				focusModeHideProblemPersonalList: "amlFocusModeHideProblemPersonalList",
				focusModeHideProblemTeamList: "amlFocusModeHideProblemTeamList",
				focusModeHideProblemDiscuss: "amlFocusModeHideProblemDiscuss",
				focusModeHideProblemTags: "amlFocusModeHideProblemTags",
				focusModeHideTrainingStats: "amlFocusModeHideTrainingStats",
				focusModeHideTrainingOperations: "amlFocusModeHideTrainingOperations",
				focusModeHideRecordFilters: "amlFocusModeHideRecordFilters",
				chatNotificationEnabled: "amlChatNotificationEnabled",
				emojiRenderingEnabled: "amlEmojiRenderingEnabled",
				superEmojiEnabled: "amlSuperEmojiEnabled",
				aiProblemAnalysisEnabled: "amlAIProblemAnalysisEnabled",
				aiProblemAnalysisApiUrl: "amlAIProblemAnalysisApiUrl",
				aiProblemAnalysisApiKey: "amlAIProblemAnalysisApiKey",
				aiProblemAnalysisModel: "amlAIProblemAnalysisModel",
				autoJudgeEnabled: "amlAutoJudgeEnabled",
				contestCalendarEnabled: "amlContestCalendarEnabled",
				darkMode: "amlDarkMode",
			};
			const features = [
				{
					key: "slogenTimeEnabled",
					label: "签名与网站时间提示",
					desc: "在个人签名（仅 Amazing Luogu 用户可见，有延迟，不使用洛谷 API）与 amlg.top 处显示最后在线时间",
					tag: "功能",
					status: "stable",
				},
				{
					key: "discussListLengthEnabled",
					label: "限制首页讨论列表长度",
					desc: "限制首页讨论列表长度，默认 16 条",
					tag: "功能",
					status: "stable",
				},
				{
					key: "benbenctrlenterEnabled",
					label: "按 Ctrl+Enter 发送犇犇",
					desc: "当聚焦（focus）在犇犇输入框时按下 Ctrl(Windows)/Command(Mac) +Enter 快捷键可以发送犇犇",
					tag: "功能",
					status: "stable",
				},
				{
					key: "defaultCodeEnabled",
					label: "代码缺省源",
					desc: "在题目提交和 IDE 页面的代码框为空时，自动填充默认代码",
					tag: "功能",
					status: "stable",
				},
				{
					key: "userEloColorEnabled",
					label: "用户主页用户名 Elo 颜色",
					desc: "在用户主页按洛谷官方咕值颜色显示用户名（灰/蓝/绿/橙/红/紫/棕），等级分显示在鼠标悬停提示中",
					tag: "功能",
					status: "stable",
				},
				{
					key: "userMarkEnabled",
					label: "用户标记",
					desc: "在用户主页显示用户标记，标记可以在插件面板设置，个人主页也可以在用户名旁设置标记",
					tag: "功能",
					status: "stable",
				},
				{
					key: "runCommandEnabled",
					label: "运行命令",
					desc: "为洛谷添加运行命令功能，通过 Ctrl+K 打开命令面板，使用 help 命令获取帮助",
					tag: "功能",
					status: "stable",
				},
				{
					key: "contestReplayEnabled",
					label: "创建重现赛",
					desc: "在比赛页面添加创建重现赛功能，快捷键：Ctrl+Alt+C（macOS 为 Command+Option+C）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "OCRCaptchaEnabled",
					label: "自动填充字母识别验证码",
					desc: "自动填充字母识别验证码（本地 TF.js 模型推理，无需联网）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "live2DEnabled",
					label: "Live2D 看板娘",
					desc: "在页面左下角显示 Live2D 看板娘",
					tag: "功能",
					status: "beta",
				},
				{
					key: "acceptedProblemCmpEnabled",
					label: "题目数量对比",
					desc: "在他人主页显示做题数量对比，红色为你的题数更少，绿色为你的题数更多，并显示为 你的题数 / 用户的题数",
					tag: "功能",
					status: "stable",
				},
				{
					key: "autoO2Enabled",
					label: "自动打开 O2 优化",
					desc: "在题目提交和 IDE 页面自动打开 O2 优化选项",
					tag: "功能",
					status: "stable",
				},
				{
					key: "vscodeLuoguEnabled",
					label: "跳转到 VSCode Luogu",
					desc: "在题目和比赛页面添加跳转到 VSCode Luogu 的快捷键：Ctrl+Alt+V（macOS 为 Command+Option+V，需要安装 VSCode 插件 AmazingLuoguDevTeam.vscode-luogu-api）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "codeforcesOriginDifEnabled",
					label: "显示 Codeforces 原始难度",
					desc: "在题目页面显示 Codeforces 原始难度，缓存时间为 24 小时，首次访问题目不会更改，需要刷新页面才能看到效果，API 来自 Codeforces",
					tag: "功能",
					status: "stable",
				},
				{
					key: "showUserIntroductionEnabled",
					label: "显示用户介绍",
					desc: "在用户介绍页面（原来显示的除外，如：管理员）显示用户介绍（仅支持标准 Markdown、Katex 格式，多余的空格等将导致渲染失败），并添加一些功能（复制、渲染为 HTML）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "extendTaskEnabled",
					label: "任务计划增强",
					desc: "在任务计划中添加随机跳转功能，并自动不显示已完成的题目",
					tag: "功能",
					status: "stable",
				},
				{
					key: "nbnhhshEnabled",
					label: "缩写查询",
					desc: "集成“能不能好好说话”缩写查询",
					tag: "功能",
					status: "stable",
				},
				{
					key: "aiProblemAnalysisEnabled",
					label: "AI 题目分析",
					desc: "使用 AI 分析题目，支持自定义 API URL、密钥和模型（仅支持 OpenAI API 格式）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "problemRandom",
					label: "随机跳题",
					desc: "根据筛选条件或题单随机跳转到一道题目，快捷键：Ctrl+Alt+R（macOS 为 Command+Option+R）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "useAMLGTOP",
					label: "保存站更换",
					desc: "使用 luogu.amlg.top 作为保存站网址",
					tag: "设置",
					status: "beta",
				},
				{
					key: "copyMarkdownEnabled",
					label: "复制 Markdown",
					desc: "页面按 Ctrl(Command)+Alt+M 复制当前内容 Markdown",
					tag: "功能",
					status: "stable",
				},
				{
					key: "discussCopyButtonEnabled",
					label: "讨论区复制",
					desc: "在讨论区帖子中添加复制 Markdown 按钮和引用按钮，可能会导致部分洛谷特殊 Markdown 失效",
					tag: "功能",
					status: "stable",
				},
				{
					key: "walineEnabled",
					label: "Waline 评论",
					desc: "在讨论区帖子中启用 Waline 匿名评论系统，使用 Ctrl+Alt+W 快捷键加载，在主页中启用 Waline 匿名犇犇，可在犇犇导航栏加载",
					tag: "功能",
					status: "beta",
				},
				{
					key: "chatNotificationEnabled",
					label: "私信通知",
					desc: "收到新私信时弹出桌面通知并在洛谷提示",
					tag: "功能",
					status: "stable",
				},
				{
					key: "autoJudgeEnabled",
					label: "自动测评样例",
					desc: "在 IDE 模式下自动运行所有样例，全部 AC 后自动提交",
					tag: "功能",
					status: "stable",
				},
				{
					key: "contestCalendarEnabled",
					label: "比赛日历",
					desc: "在设置面板中查看 Codeforces、AtCoder、洛谷的近期与即将开始的比赛",
					tag: "功能",
					status: "stable",
				},
				{
					key: "emojiRenderingEnabled",
					label: "表情渲染",
					desc: "自动渲染聊天和评论中的 QQ 表情代码",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "superEmojiEnabled",
					label: "QQ 超级表情",
					desc: "使用 Lottie 动画渲染 QQ 超级表情（需先开启表情渲染），鼠标悬停时播放",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "problemBackgroundFoldEnabled",
					label: "折叠题目背景",
					desc: "题目背景字数超过设定值时自动折叠，并提供展开/折叠按钮",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "achievementBannerEnabled",
					label: "成就横幅",
					desc: "评测记录 AC 后按题目难度弹出横幅",
					tag: "功能",
					status: "stable",
				},
				{
					key: "followerCheckerEnabled",
					label: "粉丝变化",
					desc: "在设置面板中对比粉丝增减（开启后，手动操作时可能会向洛谷发起大量请求）",
					tag: "功能",
					status: "stable",
				},
				{
					key: "recordTestcaseBgEnabled",
					label: "测试点背景",
					desc: "用图片替换评测记录中测试点的背景，右侧评测状态保持不变（首次使用会从 CDN 下载图片）",
					tag: "外观",
					status: "stable",
				},
				{
					key: "chatMarkdown",
					label: "聊天 Markdown",
					desc: "支持在聊天窗口渲染 Markdown 和 KaTeX 公式",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "focusModeEnabled",
					label: "专注模式",
					desc: "隐藏干扰元素，营造沉浸式学习环境",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "autoCheckIn",
					label: "自动签到",
					desc: "进入首页时自动完成每日签到",
					tag: "功能",
					status: "stable",
				},
				{
					key: "memoEnabled",
					label: "首页备忘录",
					desc: "在首页显示自定义备忘录内容",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "autoExpandBenben",
					label: "犇犇优化",
					desc: "首页犇犇自动展开与屏蔽特定用户",
					tag: "功能",
					status: "stable",
				},
				{
					key: "buttonUnlocker",
					label: "报名解锁",
					desc: "解锁比赛报名按钮的倒计时限制",
					tag: "功能",
					status: "stable",
				},
				{
					key: "problemJumper",
					label: "题目跳转",
					desc: "双击题目编号或特定快捷键快速跳转",
					tag: "功能",
					status: "stable",
				},
				{
					key: "saveStationJumper",
					label: "保存站跳转",
					desc: "自动跳转至保存站",
					tag: "功能",
					status: "stable",
				},
				{
					key: "customStyleEnabled",
					label: "自定义样式",
					desc: "允许注入自定义 CSS 代码修改页面外观",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "customFontEnabled",
					label: "自定义字体",
					desc: "加载并使用自定义网络字体",
					tag: "阅读",
					status: "beta",
				},
				{
					key: "problemColors",
					label: "难度颜色",
					desc: "在题目列表中显示题目难度颜色，缓存时间一个月",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "problemJumpStyling",
					label: "跳转样式",
					desc: "优化首页题目跳转输入框的样式",
					tag: "阅读",
					status: "stable",
				},
				{
					key: "userSearchEnabled",
					label: "用户搜索",
					desc: "在主页添加用户搜索功能",
					tag: "功能",
					status: "stable",
				},
				{
					key: "codeFolding",
					label: "代码折叠、扫描与复制",
					desc: "自动折叠过长的代码块以便阅读并自动识别危险代码，新老前端皆可复制，并去除洛谷原生按钮",
					tag: "功能",
					status: "stable",
				},
			];
			GM_addStyle(`
				.aml-tab-container {
					display: flex;
					height: 100%;
					gap: 16px;
				}
				.aml-tab-list {
					width: 120px;
					background: #f8fafc;
					box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
					padding: 12px 0;
					display: flex;
					flex-direction: column;
					gap: 8px;
					flex-shrink: 0;
					margin-left: 5px;
					border-right: 2px #ddd solid;
					backdrop-filter: blur(10px);
					-webkit-backdrop-filter: blur(10px);
					margin-right: -10px;
				}
				.aml-tab-btn {
					padding: 14px 16px;
					border: none;
					background: none;
					color: #64748b;
					font-weight: 600;
					text-align: left;
					border-radius: 8px;
					border-top-right-radius: 0px;
					border-bottom-right-radius: 0px;
					cursor: pointer;
					transition: all 0.3s ease;
					display: flex;
					align-items: center;
					gap: 8px;
				}
				.aml-tab-btn:hover {
					background: #e2e8f0;
					color: #334155;
				}
				.aml-tab-btn.active {
					background: #6366f1;
					color: #fff;
					box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);
					transform: translateX(4px);
				}
				.aml-tab-content-container {
					flex: 1;
					position: relative;
					overflow: hidden;
					background: #fff;
				}
				.aml-tab-content {
					position: absolute;
					inset: 0;
					width: 93%;
					padding: 20px;
					overflow-y: auto;
					opacity: 0;
					transform: translateX(20px);
					transition: opacity 0.4s ease, transform 0.4s ease;
					pointer-events: none;
				}
				.aml-tab-content.active {
					opacity: 1;
					transform: translateX(0);
					z-index: 2;
					pointer-events: auto;
				}
				.aml-tab-content h4 {
					margin: 0 0 8px;
					font-size: 1.15em;
					color: #1e293b;
					font-weight: 700;
					display: flex;
					align-items: center;
					gap: 8px;
					padding-bottom: 10px;
					border-bottom: 2px solid #6366f1;
				}
				.aml-tab-content p,
				.aml-tab-content li {
					line-height: 1.65;
					color: #334155;
				}
				.aml-tab-content a {
					color: #6366f1;
					text-decoration: none;
					transition: color 0.2s ease;
				}
				.aml-tab-content a:hover {
					color: #4f46e5;
					text-decoration: underline;
				}
				.features-section,
				.announcement-section {
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 20px;
					margin-top: 20px;
					box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					position: relative;
					overflow: hidden;
					display: flex;
					flex-direction: column;
					gap: 12px;
				}
				.features-section::before,
				.announcement-section::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.features-section:hover,
				.announcement-section:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.features-section:hover::before,
				.announcement-section:hover::before {
					opacity: 1;
				}
				.announcement-section { margin-bottom: 20px; }
				.features-section h3,
				.features-section h5,
				.announcement-section h3,
				.announcement-section h5 {
					margin: 0;
					font-size: 14px;
					color: #64748b;
					font-weight: 700;
					text-transform: uppercase;
					letter-spacing: 0.5px;
					padding-bottom: 8px;
					border-bottom: 1px dashed #cbd5e1;
					display: flex;
					align-items: center;
					gap: 6px;
				}
				.announcement-content p {
					margin: 8px 0;
					line-height: 1.6;
					color: #334155;
				}
				.announcement-content p strong {
					color: #6366f1;
					font-weight: 700;
				}
				.features-grid {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
					gap: 14px;
					margin-top: 12px;
				}
				.feature-card {
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					padding: 16px 12px;
					border: 1px solid #e2e8f0;
					border-radius: 10px;
					cursor: pointer;
					transition: all 0.25s ease;
					background: linear-gradient(145deg, #f8fafc, #fff);
					text-align: center;
				}
				.feature-card:hover {
					background: linear-gradient(145deg, #e0e7ff, #fff);
					border-color: #6366f1;
					transform: translateY(-3px);
					box-shadow: 0 6px 16px rgba(99, 102, 241, 0.15);
				}
				.feature-card i,
				.feature-card svg {
					font-size: 22px;
					color: #6366f1;
					margin-bottom: 8px;
					transition: transform 0.2s ease;
				}
				.feature-card:hover i { transform: scale(1.1); }
				.feature-card span {
					font-size: 13px;
					color: #1e293b;
					font-weight: 500;
				}
				.thanks-grid {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
					gap: 20px;
					margin: 20px 0 30px;
				}
				.thanks-card {
					text-align: center;
					background: #fff;
					border-radius: 14px;
					padding: 22px 18px;
					box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
					transition: all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
					opacity: 0;
					transform: translateY(20px);
					animation: fadeInUp 0.6s forwards;
					position: relative;
					overflow: hidden;
					border: 1px solid #f1f5f9;
				}
				@keyframes fadeInUp {
					to { opacity: 1; transform: translateY(0); }
				}
				.thanks-card:nth-child(1) { animation-delay: 0.05s; }
				.thanks-card:nth-child(2) { animation-delay: 0.1s; }
				.thanks-card:nth-child(3) { animation-delay: 0.15s; }
				.thanks-card:nth-child(4) { animation-delay: 0.2s; }
				.thanks-card:nth-child(5) { animation-delay: 0.25s; }
				.thanks-card:nth-child(n+6) { animation-delay: 0.3s; }
				.thanks-card:hover {
					transform: translateY(-6px) scale(1.02);
					box-shadow: 0 12px 28px rgba(99, 102, 241, 0.22);
					z-index: 3;
					border-color: #6366f1;
				}
				.thanks-avatar {
					width: 68px;
					height: 68px;
					border-radius: 50%;
					object-fit: cover;
					border: 3px solid #e2e8f0;
					transition: all 0.3s ease;
					margin: 0 auto 14px;
					display: block;
				}
				.thanks-card:hover .thanks-avatar {
					transform: scale(1.1);
					border-color: #6366f1;
					box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.18);
				}
				.thanks-username {
					font-size: 1.2em;
					font-weight: 700;
					margin: 0 0 10px;
					color: #1e293b;
				}
				.thanks-contribution {
					font-size: 0.95em;
					line-height: 1.6;
					color: #475569;
					margin: 12px 0;
					min-height: 48px;
				}
				.thanks-action { margin-top: 14px; }
				.thanks-follow-btn {
					width: 100%;
					display: inline-flex;
					align-items: center;
					justify-content: center;
					gap: 6px;
					padding: 9px 20px;
					background: linear-gradient(135deg, #6366f1, #8b5cf6);
					color: #fff;
					font-weight: 600;
					font-size: 14px;
					border: none;
					border-radius: 30px;
					cursor: pointer;
					transition: all 0.3s ease;
					box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
				}
				.thanks-follow-btn:hover {
					transform: scale(1.04) translateY(-2px);
					box-shadow: 0 8px 20px rgba(99, 102, 241, 0.45);
					background: linear-gradient(135deg, #7c3aed, #a78bfa);
				}
				.thanks-follow-btn:active { transform: scale(0.98); }
				.thanks-follow-btn:disabled {
					opacity: 0.7;
					cursor: not-allowed;
					transform: none;
					box-shadow: none;
				}
				.thanks-follow-btn i { font-size: 14px; }
				#submit-bug-btn {
					margin-top: 14px;
					padding: 11px 24px;
					background: linear-gradient(135deg, #ef4444, #f97316);
					color: #fff;
					border: none;
					border-radius: 8px;
					font-weight: 600;
					font-size: 14px;
					cursor: pointer;
					box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
					transition: all 0.25s ease;
					display: inline-flex;
					align-items: center;
					justify-content: center;
					gap: 6px;
				}
				#submit-bug-btn:hover {
					transform: translateY(-2px);
					box-shadow: 0 6px 14px rgba(239, 68, 68, 0.25);
				}
				#submit-bug-btn:active { transform: translateY(0); }
				#submit-bug-btn:disabled { opacity: 0.7; cursor: not-allowed; }
				#bug-submit-status {
					margin-left: 12px;
					color: #475569;
					font-size: 14px;
					transition: color 0.2s ease;
				}
				.aml-bug-content {
					margin: 20px 0 30px;
				}
				.aml-bug-content label {
					display: block;
					margin: 14px 0 6px;
					color: #334155;
					font-weight: 600;
					font-size: 14px;
				}
				.aml-bug-content input[type="text"],
				.aml-bug-content textarea {
					width: 100%;
					padding: 10px 14px;
					border: 1px solid #cbd5e1;
					border-radius: 8px;
					font-size: 14px;
					color: #1e293b;
					background: #f8fafc;
					transition: border-color 0.2s ease, box-shadow 0.2s ease;
					box-sizing: border-box;
				}
				.aml-bug-content input[type="text"]:focus,
				.aml-bug-content textarea:focus {
					outline: none;
					border-color: #6366f1;
					box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
					background: #fff;
				}
				.aml-bug-content textarea { resize: vertical; min-height: 100px; }
				.aml-help-content h5 {
					color: #334155;
					font-size: 15px;
					font-weight: 600;
					margin: 18px 0 8px;
				}
				.aml-help-content code {
					background: #f1f5f9;
					padding: 2px 6px;
					border-radius: 4px;
					font-size: 13px;
					color: #dc2626;
				}
				.aml-help-content img {
					max-width: 100%;
					border-radius: 8px;
					box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
					margin: 8px 0;
				}
				.aml-tab-content::-webkit-scrollbar { width: 6px; }
				.aml-tab-content::-webkit-scrollbar-track { background: transparent; }
				.aml-tab-content::-webkit-scrollbar-thumb {
					background: #cbd5e1;
					border-radius: 3px;
					transition: background 0.2s ease;
				}
				.aml-tab-content::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
				.aml-header {
					display: flex; align-items: center; justify-content: space-between;
					height: 44px; padding: 0 12px;
					color: #1e1e1e; border-radius: 12px 12px 0 0; flex-shrink: 0;
					background: #f8fafc;
					backdrop-filter: blur(10px);
					-webkit-backdrop-filter: blur(10px);
					border-bottom: 2px #ddd solid;
				}
				.aml-header-title { font-weight: 700; font-size: 14px; }
				.aml-header-btn {
					width: 28px; height: 28px; border: none; border-radius: 6px;
					background: rgba(255,255,255,.2); color: #1e1e1e; cursor: pointer;
					display: flex; align-items: center; justify-content: center;
					transition: .2s;
				}
				.aml-header-btn:hover { background: rgba(255,255,255,.3); }
				.aml-tab-list { transition: width .25s ease; overflow: hidden; }
				.aml-tab-list.collapsed { width: 52px !important; }
				.aml-tab-list.collapsed .aml-tab-btn span { display: none; }
				.aml-tab-btn { white-space: nowrap; }
				.aml-home-greeting {
					font-size: 1.6em;
					font-weight: 800;
					color: #1e293b;
					margin: 0 0 20px;
					letter-spacing: -0.5px;
				}
				.aml-home-grid {
					display: flex;
					align-items: stretch;
					gap: 20px;
					margin-bottom: 24px;
				}
				.aml-home-card {
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 20px;
					display: flex;
					flex-direction: column;
					gap: 12px;
					box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					position: relative;
					overflow: hidden;
				}
				.aml-home-card::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.aml-home-card:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.aml-home-card:hover::before {
					opacity: 1;
				}
				.aml-home-card h5 {
					margin: 0;
					font-size: 14px;
					color: #64748b;
					font-weight: 700;
					text-transform: uppercase;
					letter-spacing: 0.5px;
					padding-bottom: 8px;
					border-bottom: 1px dashed #cbd5e1;
					display: flex;
					align-items: center;
					gap: 6px;
				}
				.aml-time-container {
					display: flex;
					align-items: center;
					gap: 10px;
					background: rgba(99, 102, 241, 0.05);
					padding: 8px 12px;
					border-radius: 8px;
					border: 1px solid rgba(99, 102, 241, 0.1);
				}
				.aml-time {
					font-size: 1.2em;
					font-weight: 700;
					color: #1e293b;
					font-family: 'Consolas', 'Monaco', monospace;
					letter-spacing: -0.5px;
				}
				.aml-time-icon {
					color: #6366f1;
					font-size: 1.1em;
				}
				.aml-yiyan {
					font-size: 14px;
					color: #334155;
					line-height: 1.6;
					flex: 1;
					font-style: italic;
					position: relative;
					padding: 0 4px;
				}
				.aml-yiyan::before {
					content: '“';
					color: #6366f1;
					font-size: 1.5em;
					position: absolute;
					left: -10px;
					top: -5px;
					opacity: 0.5;
				}
				.aml-yiyan::after {
					content: '”';
					color: #6366f1;
					font-size: 1.5em;
					position: absolute;
					right: -3px;
					bottom: -19px;
					opacity: 0.5;
				}
				.aml-yiyan-from {
					font-size: 12px;
					color: #64748b;
					text-align: right;
					margin-top: 6px;
					font-style: normal;
					font-weight: 600;
				}
				.aml-history {
					font-size: 13px;
					color: #334155;
					line-height: 1.6;
					max-height: 200px;
					overflow-y: auto;
					padding-right: 5px;
				}
				.aml-history::-webkit-scrollbar {
					width: 4px;
				}
				.aml-history::-webkit-scrollbar-thumb {
					background: #cbd5e1;
					border-radius: 2px;
				}
				.aml-history-item {
					margin: 10px 0;
					padding-left: 16px;
					position: relative;
					border-left: 2px solid #e2e8f0;
					transition: border-color 0.3s ease;
				}
				.aml-history-item:hover {
					border-left-color: #6366f1;
				}
				.aml-history-item::before {
					content: '';
					position: absolute;
					left: -5px;
					top: 6px;
					width: 8px;
					height: 8px;
					border-radius: 50%;
					background: #cbd5e1;
					transition: background 0.3s ease;
				}
				.aml-history-item:hover::before {
					background: #6366f1;
				}
				.aml-history-year {
					font-weight: 700;
					color: #6366f1;
					font-size: 1.1em;
					margin-right: 6px;
				}
				.aml-loading { color: #64748b; font-style: italic; }
				.aml-error { color: #ef4444; font-size: 13px; }
				@media (max-width: 768px) { .aml-home-grid { grid-template-columns: 1fr; } }
				.aml-settings-section {
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 20px;
					margin-bottom: 20px;
					box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					position: relative;
					overflow: hidden;
				}
				.aml-settings-section:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.aml-settings-section::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.aml-settings-section:hover::before {
					opacity: 1;
				}
				.aml-settings-grid {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
					gap: 12px;
				}
				.aml-focus-grid {
					grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
				}
				.aml-setting-item {
					display: flex;
					align-items: center;
					padding: 8px 12px;
					border-radius: 6px;
					transition: background 0.2s ease;
					cursor: pointer;
				}
				.aml-setting-item:hover {
					background: #f1f5f9;
				}
				.aml-setting-item input[type="checkbox"] {
					width: 16px;
					height: 16px;
					accent-color: #6366f1;
					cursor: pointer;
					margin-right: 10px;
				}
				.aml-setting-item label {
					font-size: 0.95em;
					color: #334155;
					cursor: pointer;
					flex: 1;
					margin: 0;
				}
				.aml-settings-group {
					display: flex;
					flex-direction: column;
					gap: 16px;
				}
				.aml-input-group {
					display: flex;
					flex-direction: column;
					gap: 6px;
				}
				.aml-input-group label {
					font-weight: 600;
					color: #1e293b;
					font-size: 0.95em;
				}
				.aml-settings-section input[type="text"],
				.aml-settings-section input[type="number"],
				.aml-settings-section textarea,
				.aml-settings-section select {
					width: 100%;
					padding: 8px 12px;
					border: 2px solid #e2e8f0;
					border-radius: 6px;
					font-size: 0.9em;
					color: #1e293b;
					background: #fff;
					transition: border-color 0.3s ease, box-shadow 0.3s ease;
					box-sizing: border-box;
				}
				.aml-settings-section input:focus,
				.aml-settings-section textarea:focus,
				.aml-settings-section select:focus {
					outline: none;
					border-color: #6366f1;
					box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
				}
				.aml-primary-btn {
					width: 100%;
					padding: 10px 16px;
					background: linear-gradient(135deg, #6366f1, #8b5cf6);
					color: #fff;
					font-weight: 600;
					border: none;
					border-radius: 6px;
					cursor: pointer;
					transition: all 0.3s ease;
					box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
					display: flex;
					align-items: center;
					justify-content: center;
					gap: 8px;
				}
				.aml-primary-btn:hover {
					transform: translateY(-2px);
					box-shadow: 0 6px 16px rgba(99, 102, 241, 0.45);
				}
				.aml-primary-btn:active {
					transform: translateY(0);
				}
				.aml-tip {
					margin-top: 8px;
					font-size: 0.85em;
					color: #64748b;
					background: #f1f5f9;
					padding: 8px 12px;
					border-radius: 6px;
					border-left: 3px solid #6366f1;
				}
				.aml-status-msg {
					font-size: 0.9em;
				}
				.disabled-notice {
					color: #64748b;
					font-style: italic;
					text-align: center;
					padding: 20px;
					background: #f8fafc;
					border-radius: 8px;
					border: 2px dashed #cbd5e1;
					margin-top: 10px;
				}
				.aml-search-bar {
					width: 100%;
					padding: 10px 15px;
					margin-top: -10px !important;
					margin-bottom: -2px !important;
					border: 2px solid #e2e8f0;
					border-radius: 8px;
					font-size: 14px;
					transition: all 0.3s ease;
					box-sizing: border-box;
					background: #fff;
				}
				.aml-search-bar:focus {
					outline: none;
					border-color: #6366f1;
					box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
				}
				.aml-features-grid {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
					gap: 16px;
				}
				.aml-feature-card {
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 16px;
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					position: relative;
					overflow: hidden;
					display: flex;
					flex-direction: column;
					gap: 10px;
				}
				.aml-feature-card:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.aml-feature-card::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.aml-feature-card:hover::before {
					opacity: 1;
				}
				.aml-card-header {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 4px;
				}
				.aml-bg-fold-btn {
					margin-left: 0.6em;
					padding: 0 0.5em;
					font-size: 0.75em;
					line-height: 1.6;
					vertical-align: middle;
					cursor: pointer;
					color: #3498db;
					background: transparent;
					border: 1px solid #3498db;
					border-radius: 4px;
					transition: background-color 0.2s, color 0.2s;
				}
				.aml-bg-fold-btn:hover {
					color: #fff;
					background: #3498db;
				}
				.aml-feature-tag {
					font-size: 12px;
					padding: 2px 8px;
					border-radius: 4px;
					background: #e0e7ff;
					color: #4338ca;
					font-weight: 600;
				}
				.aml-feature-status {
					font-size: 11px;
					padding: 2px 6px;
					border-radius: 4px;
					font-weight: 600;
				}
				.aml-feature-status.stable { background: #dcfce7; color: #166534; }
				.aml-feature-status.beta { background: #fef9c3; color: #854d0e; }
				.aml-feature-status.deprecated { background: #fee2e2; color: #991b1b; }
				.aml-card-title {
					display: flex;
					align-items: center;
					gap: 8px;
					font-weight: 600;
					color: #1e293b;
					font-size: 15px;
				}
				.aml-card-title input[type="checkbox"] {
					width: 18px;
					height: 18px;
					accent-color: #6366f1;
					cursor: pointer;
					margin: 0;
				}
				.aml-card-title label {
					cursor: pointer;
					flex: 1;
					margin: 0;
					color: inherit;
				}
				.aml-card-desc {
					font-size: 13px;
					color: #64748b;
					line-height: 1.5;
					margin-top: 4px;
				}
				.aml-no-results {
					text-align: center;
					padding: 40px;
					color: #94a3b8;
					font-size: 14px;
					grid-column: 1 / -1;
					display: none;
				}
				.aml-tab-content#thanks-panel {
					padding: 20px;
				}
				.aml-tab-content#thanks-panel h4 {
					margin: 0 0 16px;
					font-size: 1.15em;
					color: #1e293b;
					font-weight: 700;
					display: flex;
					align-items: center;
					gap: 8px;
					padding-bottom: 10px;
					border-bottom: 2px solid #6366f1;
				}
				.aml-tab-content#thanks-panel > p {
					color: #64748b;
					margin-bottom: 20px;
					font-size: 0.95em;
				}
				.thanks-grid {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
					gap: 16px;
					margin: 0;
				}
				.thanks-card {
					text-align: center;
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 20px 18px;
					box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					position: relative;
					overflow: hidden;
					opacity: 0;
					transform: translateY(20px);
					animation: fadeInUp 0.6s forwards;
					display: flex;
					flex-direction: column;
					align-items: center;
				}
				.thanks-card::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.thanks-card:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.thanks-card:hover::before {
					opacity: 1;
				}
				@keyframes fadeInUp {
					to { opacity: 1; transform: translateY(0); }
				}
				.thanks-card:nth-child(1) { animation-delay: 0.05s; }
				.thanks-card:nth-child(2) { animation-delay: 0.1s; }
				.thanks-card:nth-child(3) { animation-delay: 0.15s; }
				.thanks-card:nth-child(4) { animation-delay: 0.2s; }
				.thanks-card:nth-child(5) { animation-delay: 0.25s; }
				.thanks-card:nth-child(n+6) { animation-delay: 0.3s; }
				.thanks-avatar {
					width: 68px;
					height: 68px;
					border-radius: 50%;
					object-fit: cover;
					border: 3px solid #e2e8f0;
					transition: all 0.3s ease;
					margin: 0 auto 14px;
					display: block;
					background: #fff;
				}
				.thanks-card:hover .thanks-avatar {
					transform: scale(1.05);
					border-color: #6366f1;
					box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
				}
				.thanks-username {
					font-size: 1.1em;
					font-weight: 700;
					margin: 0 0 8px;
					color: #1e293b;
					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;
					max-width: 100%;
				}
				.thanks-contribution {
					font-size: 0.9em;
					line-height: 1.5;
					color: #64748b;
					margin: 8px 0 16px;
					flex: 1;
					display: -webkit-box;
					-webkit-line-clamp: 3;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
				.thanks-action {
					margin-top: auto;
					width: 100%;
				}
				.thanks-follow-btn {
					width: 100%;
					display: inline-flex;
					align-items: center;
					justify-content: center;
					gap: 6px;
					padding: 8px 16px;
					background: linear-gradient(135deg, #6366f1, #8b5cf6);
					color: #fff;
					font-weight: 600;
					font-size: 13px;
					border: none;
					border-radius: 6px;
					cursor: pointer;
					transition: all 0.3s ease;
					box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
				}
				.thanks-follow-btn:hover {
					transform: translateY(-2px);
					box-shadow: 0 6px 16px rgba(99, 102, 241, 0.45);
					background: linear-gradient(135deg, #7c3aed, #a78bfa);
				}
				.thanks-follow-btn:active {
					transform: translateY(0);
				}
				.thanks-follow-btn:disabled {
					opacity: 0.7;
					cursor: not-allowed;
					transform: none;
					box-shadow: none;
					background: #cbd5e1;
				}
				.thanks-follow-btn i {
					font-size: 13px;
				}
				.aml-explore-top-grid {
					display: grid;
					grid-template-columns: 2fr 1fr;
					gap: 20px;
					margin-bottom: 20px;
				}
				.aml-explore-carousel {
					position: relative;
					border-radius: 12px;
					overflow: hidden;
					background: #fff;
					border: 1px solid #e2e8f0;
					box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
					cursor: pointer;
					transition: all 0.3s ease;
				}
				.aml-explore-carousel:hover {
					transform: translateY(-3px);
					border-color: #6366f1;
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
				}
				.aml-carousel-track {
					display: flex;
					transition: transform 0.5s ease-in-out;
				}
				.aml-carousel-slide {
					min-width: 100%;
					position: relative;
				}
				.aml-carousel-slide img {
					width: 100%;
					height: 200px;
					object-fit: cover;
					display: block;
				}
				.aml-carousel-caption {
					padding: 12px 16px;
					background: #fff;
					border-top: 1px solid #f1f5f9;
					font-size: 14px;
					color: #334155;
					font-weight: 500;
					text-align: center;
				}
				.aml-carousel-indicators {
					position: absolute;
					bottom: 10px;
					left: 50%;
					transform: translateX(-50%);
					display: flex;
					gap: 6px;
					z-index: 10;
				}
				.aml-carousel-dot {
					width: 8px;
					height: 8px;
					border-radius: 50%;
					background: rgba(30, 30, 30, 0.5);
					cursor: pointer;
					transition: all 0.3s ease;
				}
				.aml-carousel-dot.active {
					background: #1e1e1e;
					transform: scale(1.2);
				}
				.aml-count-card {
					display: flex;
					flex-direction: column;
					justify-content: center;
					align-items: center;
					text-align: center;
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 20px;
					box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					position: relative;
					overflow: hidden;
				}
				.aml-count-card::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.aml-count-card:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.aml-count-card:hover::before {
					opacity: 1;
				}
				.aml-count-number {
					font-size: 3.5em;
					font-weight: 800;
					line-height: 1;
					margin-bottom: 8px;
					font-family: 'Consolas', monospace;
					background: linear-gradient(135deg, #6366f1, #a855f7);
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
					background-clip: text;
				}
				.aml-count-label {
					font-size: 14px;
					color: #64748b;
					font-weight: 600;
					text-transform: uppercase;
					letter-spacing: 0.5px;
				}
				.aml-scripts-grid {
					display: grid;
					grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
					gap: 16px;
				}
				.aml-script-card {
					background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
					border: 1px solid #e2e8f0;
					border-radius: 12px;
					padding: 16px;
					transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
					cursor: pointer;
					display: flex;
					flex-direction: column;
					gap: 10px;
					position: relative;
					overflow: hidden;
				}
				.aml-script-card::before {
					content: '';
					position: absolute;
					top: 0; left: 0; width: 4px; height: 100%;
					background: linear-gradient(to bottom, #6366f1, #a855f7);
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				.aml-script-card:hover {
					transform: translateY(-3px);
					box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);
					border-color: #6366f1;
				}
				.aml-script-card:hover::before {
					opacity: 1;
				}
				.aml-script-header {
					display: flex;
					align-items: center;
					gap: 12px;
				}
				.aml-script-icon {
					width: 40px;
					height: 40px;
					border-radius: 8px;
					background: #e0e7ff;
					color: #6366f1;
					display: flex;
					align-items: center;
					justify-content: center;
					font-size: 20px;
					flex-shrink: 0;
				}
				.aml-script-info {
					flex: 1;
					min-width: 0;
				}
				.aml-script-name {
					font-size: 15px;
					font-weight: 700;
					color: #1e293b;
					margin: 0 0 4px;
					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;
				}
				.aml-script-type {
					font-size: 11px;
					padding: 2px 6px;
					border-radius: 4px;
					font-weight: 600;
					display: inline-block;
				}
				.aml-script-type.stylus { background: #fee2e2; color: #991b1b; }
				.aml-script-type.tampermonkey { background: #e0e7ff; color: #3730a3; }
				.aml-script-type.scriptcat { background: #e0e7ff; color: #3730a3;
				.aml-script-type.software { background: #dcfce7; color: #166534; }
				.aml-script-type.website { background: #fef9c3; color: #854d0e; }
				.aml-script-desc {
					font-size: 13px;
					color: #64748b;
					line-height: 1.5;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					overflow: hidden;
					margin: 0;
				}
				#aml-explore-carousel {
					padding-bottom: 20px;
				}
			`);
			let my_info;
			async function initPanel() {
				const { yiyan, historyHtml } = ["", ""];
				my_info = `
	<div class="welcomeContainer">
		<div class="welcomeRight">
			<div class="aml-header">
				<div style="display:flex;align-items:center;gap:8px">
					<button class="aml-header-btn" id="aml-toggle-sidebar" title="折叠侧栏">
						<i class="fas fa-bars"></i>
					</button>
					<span class="aml-header-title">Amazing Luogu v${GM_info.script.version}</span>
				</div>
				<div style="display:flex;align-items:center;gap:8px">
					<button onclick="document.getElementById('aml-notification-drawer').classList.toggle('open');" class="aml-header-btn" id="aml-notification-btn" title="消息" style="position:relative;">
						<svg class="fa-bell svg-inline--fa" data-prefix="fas" data-icon="bell" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M224 0c-17.7 0-32 14.3-32 32l0 3.2C119 50 64 114.6 64 192l0 21.7c0 48.1-16.4 94.8-46.4 132.4L7.8 358.3C2.7 364.6 0 372.4 0 380.5 0 400.1 15.9 416 35.5 416l376.9 0c19.6 0 35.5-15.9 35.5-35.5 0-8.1-2.7-15.9-7.8-22.2l-9.8-12.2C400.4 308.5 384 261.8 384 213.7l0-21.7c0-77.4-55-142-128-156.8l0-3.2c0-17.7-14.3-32-32-32zM162 464c7.1 27.6 32.2 48 62 48s54.9-20.4 62-48l-124 0z"></path></svg>
						<span id="aml-notification-badge" style="position:absolute;top:-2px;right:-2px;width:8px;height:8px;background:#ef4444;border-radius:50%;display:none;"></span>
					</button>
				</div>
			</div>
			<div class="aml-tab-container">
				<nav class="aml-tab-list" id="aml-sidebar">
					<button class="aml-tab-btn active" data-tab="announcement">
						<i class="fas fa-home"></i><span> 首页</span>
					</button>
					<button class="aml-tab-btn" data-tab="settings">
						<i class="fas fa-sliders-h"></i><span> 设置</span>
					</button>
					<button class="aml-tab-btn" data-tab="help">
						<i class="far fa-question-circle"></i><span> 帮助</span>
					</button>
					<button class="aml-tab-btn" data-tab="explore">
						<i class="fas fa-compass"></i><span> 探索</span>
					</button>
					<button class="aml-tab-btn" data-tab="thanks">
						<i class="fas fa-heart"></i><span> 鸣谢</span>
					</button>
					<button class="aml-tab-btn" data-tab="debug">
						<i class="fas fa-bug"></i><span> 反馈</span>
					</button>
					<button class="aml-tab-btn" data-tab="update">
						<i class="fas fa-list"></i><span> 日志</span>
					</button>
				</nav>
				<div class="aml-tab-content-container" role="tabpanel">
					<div class="aml-tab-content" data-tab-pane="settings" role="tabpanel" id="settings-panel">
						<div id="aml-settings-container"></div>
					</div>
					<div class="aml-tab-content" data-tab-pane="thanks" role="tabpanel" id="thanks-panel">
						<h4><i class="fas fa-heart" aria-hidden="true"></i> 鸣谢</h4>
						<p>🌟 感谢 TA 们为 Amazing Luogu 建设添砖加瓦！（排名不分先后）</p>
						<div class="thanks-grid" id="aml-thanks-grid" aria-live="polite"></div>
					</div>
					<div class="aml-tab-content" data-tab-pane="explore" role="tabpanel" id="explore-panel">
						<h4><i class="fas fa-compass" aria-hidden="true"></i> 探索</h4>
						<div class="aml-explore-top-grid">
							<div id="aml-explore-carousel" class="aml-explore-carousel">
								<div id="aml-carousel-track" class="aml-carousel-track"></div>
								<div id="aml-carousel-indicators" class="aml-carousel-indicators"></div>
							</div>
							<div class="aml-count-card aml-home-card">
								<div class="aml-count-number" id="aml-script-count">0</div>
								<div class="aml-count-label">收录数量</div>
							</div>
						</div>
						<div class="aml-home-card">
							<h5><i class="fas fa-puzzle-piece"></i> 推荐</h5>
							<div id="aml-scripts-grid" class="aml-scripts-grid"></div>
						</div>
					</div>
					<div class="aml-tab-content" data-tab-pane="update" role="tabpanel" id="update-panel">
						<h4><i class="fas fa-list" aria-hidden="true"></i> 日志</h4>
						<div class="announcement-section aml-home-card" style="margin-top: 20px;">
							<h5><i class="fas fa-rocket"></i> v1.2.5 - 2026/7/14</h5>
							<div class="announcement-content">
								<p><strong>注册流程升级，接入 CP OAuth 统一身份认证平台！</strong></p>
							</div>
							<div class="features-section aml-home-card" style="margin-top: 10px">
								<h5><i class="fas fa-key"></i> 安全升级</h5>
								<ul class="announcement-content" style="list-style: none; padding-left: 0;">
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>使用 CP OAuth 授权码模式替代简介验证，无需修改个人简介</li>
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>实现 PKCE 安全流程，防止授权码被窃取</li>
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>弹窗授权方式，用户体验更友好</li>
								</ul>
							</div>
							<h5><i class="fas fa-rocket"></i> v0.8.6 - 2026/2/24</h5>
							<div class="announcement-content">
								<p><strong>Amazing Luogu 大更新，欢迎使用 Amazing Luogu 4 - Beta！</strong></p>
							</div>
							<div class="features-section aml-home-card" style="margin-top: 0px">
								<h5><i class="fas fa-paint-brush"></i> UI 重构，更加精细，提升插件美感</h5>
								<ul class="announcement-content" style="list-style: none; padding-left: 0;">
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>新增顶栏、侧边栏可折叠</li>
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>主题色更换、模态框样式重构</li>
								</ul>
							</div>
							<div class="features-section aml-home-card" style="margin-top: 10px">
								<h5><i class="fas fa-cogs"></i> 服务升级，更加完善，提升插件体验</h5>
								<ul class="announcement-content" style="list-style: none; padding-left: 0;">
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>开放诸多网页服务</li>
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>新增 <strong>探索</strong> 板块，促进插件交流</li>
									<li style="margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: #6366f1; margin-right: 8px;"></i>修复 10+ 遗留问题</li>
								</ul>
							</div>
							<div class="announcement-section aml-home-card" style="border-left: 4px solid #f59e0b; margin-top: 10px">
								<h5><i class="fas fa-exclamation-triangle"></i> 注意事项</h5>
								<div class="announcement-content">
									<p>插件仍然存在诸多问题，如有发现，或有意见，欢迎咨询 <strong>zhangyimin12345</strong>（洛谷私信）！</p>
								</div>
							</div>
						</div>
					</div>
					<div class="aml-tab-content aml-help-content" data-tab-pane="help" role="tabpanel" id="help-panel">
						<style>
							.aml-help-content p { margin: 5px 0; }
							.aml-help-content h5 { color: #475569; font-size: 15px; margin: 0 0 4px; }
						</style>
						<h4><i class="far fa-question-circle" aria-hidden="true"></i> 帮助</h4>
						<p>还没写完。征集用户写的帮助。</p>
						<h5>Q：如何配置搜索使其可以搜索文章？</h5>
						<p>在 <a href="https://www.luogu.me/search" target="_blank" rel="noopener">保存站搜索页面</a> 打开控制台（按 <code>F12</code> 或 <code>Ctrl+Shift+I</code>）。<br>
						点击"Network"标签 → 刷新网页 → 点击第一条 <strong>document</strong> 类型请求 → 找到"Request Headers" → 复制 <code>cf_clearance</code> 值。<br>
						粘贴到 Amazing Luogu 搜索设置的最后一项，保存并刷新页面即可。</p>
						<p><img src="https://cdn.luogu.com.cn/upload/image_hosting/70dzgnv4.png" alt="配置示意" style="max-width:100%;border-radius:8px" /></p>
						<h5>Q：如何开启此面板？</h5>
						<p>A：<code>Ctrl + ;</code>（请勿与 Luogu Search Any Where 冲突，本插件已内置）</p>
						<h5>Q：如何开/关功能？</h5>
						<p>A：左侧「设置」面板中切换</p>
						<h5>Q：如何设置备忘录/自定义样式？</h5>
						<p>A：左侧「设置」→ 下滑至对应区域</p>
						<h5>Q：如何更新脚本？</h5>
						<p>A：支持自动更新；若关闭，可在「设置」底部手动检查更新</p>
						<h5>Q：自定义字体怎么用？</h5>
						<p>A：「设置」中填入字体链接，然后在「自定义样式」中使用 <code>font-family: "AML-CustomFont";</code></p>
						<h5>Q：可以加入这个项目吗？</h5>
						<p>A：暂不开放成员，但欢迎贡献代码～</p>
					</div>
					<div class="aml-tab-content" data-tab-pane="debug" role="tabpanel" id="debug-panel">
						<h4><i class="fas fa-bug" aria-hidden="true"></i> 反馈</h4>
						<p>请通过私信反馈问题，避免在 Amazing Luogu 全网犇犇留言（作者可能无法及时查看）。</p>
						<p><strong>反馈时请尽量包含：</strong></p>
						<ul>
							<li>插件版本（当前：<code>${GM_info.script.version}</code>）</li>
							<li>浏览器及版本（如：Chrome 125）</li>
							<li>复现步骤</li>
							<li>预期行为 vs 实际行为</li>
							<li>截图/录屏链接（如有）</li>
						</ul>
						<div class="aml-bug-content">
							<label for="bug-title"><strong>标题</strong>（20 字以内）</label>
							<input type="text" id="bug-title" placeholder="例如：扩展语法样式加载失败" maxlength="20">
							<label for="bug-content"><strong>详细描述</strong>（100 字以内）</label>
							<textarea id="bug-content" rows="6" placeholder="请在此详细描述 BUG……" maxlength="100"></textarea>
							<button id="submit-bug-btn" type="button">
								<i class="fas fa-paper-plane" aria-hidden="true"></i> 发送反馈
							</button>
							<span id="bug-submit-status" role="status" aria-live="polite"></span>
						</div>
					</div>
					<div class="aml-tab-content active" data-tab-pane="announcement">
						<h1 class="aml-home-greeting">👋 Hi !</h1>
						<div class="aml-home-grid">
							<div style="width: 40%;">
								<div class="aml-home-card">
									<h5><i class="fas fa-clock"></i> 当前时间</h5>
									<div class="aml-time-container">
										<i class="fas fa-clock aml-time-icon"></i>
										<div class="aml-time" id="aml-current-time">${new Date().toLocaleString("zh-CN", { hour12: false })}</div>
									</div>
									<div class="aml-yiyan">${"正在获取..."}</div>
									<div class="aml-yiyan-from">${yiyan?.tag ? "—— " + yiyan.tag : ""}</div>
								</div>
							</div>
							<div class="aml-home-card" style="width: 60%;">
								<h5><i class="fas fa-history"></i> 历史上的今天</h5>
								<div class="aml-history">${"正在获取..."}</div>
							</div>
						</div>
						<div class="features-section aml-home-card">
							<h5><i class="fas fa-star"></i> 服务列表</h5>
							<div class="features-grid">
								<div class="feature-card" onclick="window.open('https://amlg.top/', '_blank')">
									<i class="fas fa-home"></i>
									<span>新版插件首页</span>
								</div>
								<div class="feature-card" onclick="window.open('https://dash.amlg.top/', '_blank')">
									<i class="fa-solid fa-gauge-high"></i>
									<span>新版插件面板</span>
								</div>
								<div class="feature-card" onclick="window.open('https://luogu.amlg.top/', '_blank')">
									<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
										<path fill="currentColor" d="M12.424 0c-.435-.005-.964.138-1.569.65c-.967.817-2.554 3.235-3.56 4.38s-2.002 1.65-2.48 2.493c-.477.844-.824 1.598-.385 2.568s2.308 2.592 3.018 3.247s.724.566 1.24.68c.517.113 1.38.188 1.857 0c.478-.19.993-.63 1.006-1.133s-.515-1.409-.928-1.887c-.413-.479-1.213-.769-1.549-.983s-.373-.076-.463-.303s-.413-.59-.078-1.056c.336-.466 1.38-1.033 2.09-1.738s1.625-1.61 2.167-2.492s1.06-2.064 1.085-2.794C13.901.902 13.603.285 13.1.12a2.2 2.2 0 0 0-.676-.12m-.397 6.936c-.243.008-.443.037-.566.097c-.492.24-.48.997-.151 1.515s1.618 1.223 2.124 1.59c.505.366.883.292.908.607c.026.316.102.315-.757 1.287c-.86.973-3.222 3.371-4.397 4.546c-1.175 1.174-1.77 1.503-2.654 2.5S4.259 21.78 3.88 22.563s-.15.997.38 1.212c.531.214 2.11.34 2.804.075c.695-.265.822-1.034 1.365-1.666c.543-.63.721-.859 1.896-2.122c.472-.507 1.242-1.32 1.998-2.118c.048.151.126.324.243.525c.423.727 1.922 2.219 2.537 3.009s.77 1.33 1.154 1.73c.384.402.55.564 1.152.677c.602.112 1.998.188 2.459 0c.461-.189.552-.576.308-1.127c-.243-.552-1.346-1.555-1.768-2.182c-.423-.627-1.243-2.095-1.845-2.71s-1.025-.776-1.768-.977c-.43-.115-.982-.11-1.444-.034c.769-.811 1.564-1.647 2.129-2.246c1.415-1.503 2.88-2.614 3.335-3.56c.455-.948-.214-1.492-.606-2.123c-.391-.631-1.124-1.363-1.743-1.666c-.62-.303-1.151-.1-1.972-.151c-.616-.038-1.737-.197-2.467-.173"></path>
									</svg>
									<span>新版洛谷国际</span>
								</div>
								<div class="feature-card" onclick="window.open('https://dash.amlg.top/services/list', '_blank')">
									<i class="fa-solid fa-ellipsis"></i>
									<span>更多服务</span>
								</div>
							</div>
						</div>
						<div class="announcement-section aml-home-card">
							<h5><i class="fas fa-bullhorn"></i> 重要公告</h5>
							<div class="announcement-content">
								<p><strong>广告位招租</strong></p>
								<p>Amazing Luogu 有新板块“探索”啦！支持公益学术/开发项目广告！</p>
								<p>审核较严格，目的是让其是“探索”而不是广告。</p>
								<p>了解更多请私信 zhangyimin12345！</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div id="aml-notification-drawer" class="aml-notification-drawer">
				<div class="aml-notification-header">
					<h5><svg class="svg-inline--fa fa-bell" data-prefix="fas" data-icon="bell" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M224 0c-17.7 0-32 14.3-32 32l0 3.2C119 50 64 114.6 64 192l0 21.7c0 48.1-16.4 94.8-46.4 132.4L7.8 358.3C2.7 364.6 0 372.4 0 380.5 0 400.1 15.9 416 35.5 416l376.9 0c19.6 0 35.5-15.9 35.5-35.5 0-8.1-2.7-15.9-7.8-22.2l-9.8-12.2C400.4 308.5 384 261.8 384 213.7l0-21.7c0-77.4-55-142-128-156.8l0-3.2c0-17.7-14.3-32-32-32zM162 464c7.1 27.6 32.2 48 62 48s54.9-20.4 62-48l-124 0z"></path></svg> 消息中心</h5>
					<button id="aml-close-notification" onclick="document.getElementById('aml-notification-drawer').classList.remove('open');" class="aml-header-btn"><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button>
				</div>
				<div id="aml-notification-list" class="aml-notification-list">
					<div style="text-align:center;padding:20px;color:#64748b;">正在加载...</div>
				</div>
			</div>
			<div id="aml-notification-modal" class="aml-notification-modal" style="display:flex;">
				<div class="aml-modal-content">
					<div class="aml-modal-header" id="aml-modal-header">
						<h4 id="aml-modal-title">标题</h4>
						<button id="aml-close-modal" class="aml-header-btn"><svg class="svg-inline--fa fa-xmark" data-prefix="fas" data-icon="xmark" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg></button>
					</div>
					<div class="aml-modal-body" id="aml-modal-body"></div>
					<div class="aml-modal-footer">
						<span id="aml-modal-time" style="color:#64748b;font-size:0.9em;"></span>
					</div>
				</div>
			</div>
			<script>
				if(typeof exploreAds=='undefined'){
					exploreAds = [
						{ image: 'https://cdn.luogu.com.cn/upload/image_hosting/8ttmk18r.png', text: 'Amazing Luogu 面板，多功能', link: 'https://dash.amlg.top' },
						{ image: 'https://cdn.luogu.com.cn/upload/image_hosting/3s3czya0.png', text: 'GenGen 队', link: 'https://gengen.qzz.io' },
					];
				}
				if(typeof exploreScripts=='undefined'){
					exploreScripts = [
						{ name: 'GenGen RMJ', icon: 'fas fa-rocket', type: 'scriptcat', desc: '新的 RMJ', link: 'https://gengen.qzz.io/projects/rmj/' },
						{ name: 'Better Luogu', icon: 'fas fa-puzzle-piece', type: 'tampermonkey', desc: '强大的洛谷插件', link: 'https://blg.volatiles.dpdns.org/' },
						{ name: 'Argon Luogu 2026', icon: 'fa-brands fa-css', type: 'software', desc: '比 Argon Luogu 更兼容 Amazing Luogu ，而且更美丽', link: 'https://userstyles.world/style/28284/argon-luogu-dev-2026' },
						{ name: 'OI CPP', icon: 'fa-solid fa-code', type: 'software', desc: '强大的 IDE', link: 'https://oicpp.mywwzh.top/' },
						{ name: 'S-A-OJ', icon: 'fa-brands fa-css', type: 'software', desc: '完美的 OJ - OJ 样式修改', link: 'https://userstyles.world/style/26790/sa-oj-oj-luoguatcoder'}
					];
				}
				function initExplorePage() {
					const carouselTrack = document.getElementById('aml-carousel-track');
					const carouselDots = document.getElementById('aml-carousel-indicators');
					const carouselContainer = document.getElementById('aml-explore-carousel');
					const scriptCountEl = document.getElementById('aml-script-count');
					const scriptsGrid = document.getElementById('aml-scripts-grid');
					if (!carouselTrack || !carouselDots || !scriptsGrid) return;
					let currentSlide = 0;
					const totalSlides = exploreAds.length;
					exploreAds.forEach((ad, index) => {
						const slide = document.createElement('div');
						slide.className = 'aml-carousel-slide';
						slide.innerHTML = \`<img src="\${ad.image}" alt="Ad \${index}"><div class="aml-carousel-caption">\${ad.text}</div>\`;
						addManagedEventListener(slide, 'click', () => { window.open(ad.link, '_blank'); });
						carouselTrack.appendChild(slide);
						const dot = document.createElement('div');
						dot.className = \`aml-carousel-dot \${index === 0 ? 'active' : ''}\`;
						carouselDots.appendChild(dot);
					});
					function updateCarousel() {
						carouselTrack.style.transform = \`translateX(-\${currentSlide * 100}%)\`;
						document.querySelectorAll('.aml-carousel-dot').forEach((dot, index) => {
							dot.classList.toggle('active', index === currentSlide);
						});
					}
					setInterval(() => {
						currentSlide = (currentSlide + 1) % totalSlides;
						updateCarousel();
					}, 5000);
					if (scriptCountEl) {
						scriptCountEl.textContent = exploreAds.length;
					}
					exploreScripts.forEach(script => {
						const card = document.createElement('div');
						card.className = 'aml-script-card';
						card.innerHTML = \`
							<div class="aml-script-header">
								<div class="aml-script-icon"><i class="\${script.icon}"></i></div>
								<div class="aml-script-info">
									<div class="aml-script-name">\${script.name}</div>
									<span class="aml-script-type \${script.type}">\${script.type.toUpperCase()}</span>
								</div>
							</div>
							<p class="aml-script-desc">\${script.desc}</p>
						\`;
						addManagedEventListener(card, 'click', () => { window.open(script.link, '_blank'); });
						scriptsGrid.appendChild(card);
					});
				}
				(function initAfterRender() {
					setTimeout(() => {
						if (document.getElementById('explore-panel')) {
							initExplorePage();
						}
						function updateTime() {
							const el = document.getElementById('aml-current-time');
							if (!el) return;
							const now = new Date();
							el.textContent = now.toLocaleString('zh-CN', { hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
						}
						updateTime(); setInterval(updateTime, 1000);
						if (typeof window.thanks === 'undefined') { window.thanks = null; }
						function gotolink(url) { window.location.href = url.trim(); }
						(function(){
							const toggleBtn = document.getElementById('aml-toggle-sidebar');
							const sidebar = document.getElementById('aml-sidebar');
							const closeBtn = document.getElementById('aml-close-panel');
							toggleBtn && addManagedEventListener(toggleBtn, 'click', () => {
								sidebar?.classList.toggle('collapsed');
							});
							closeBtn && addManagedEventListener(closeBtn, 'click', () => {
								document.querySelector('.welcomeContainer')?.remove();
							});
						})();
						(function initTabs() {
							const tabBtns = document.querySelectorAll('.aml-tab-btn');
							const tabPanes = document.querySelectorAll('.aml-tab-content');
							function switchTab(targetId) {
								tabBtns.forEach(btn => {
									const isActive = btn.dataset.tab === targetId;
									btn.classList.toggle('active', isActive);
									btn.setAttribute('aria-selected', isActive);
								});
								tabPanes.forEach(pane => {
									const isActive = pane.dataset.tabPane === targetId;
									pane.classList.toggle('active', isActive);
									pane.setAttribute('aria-hidden', !isActive);
								});
							}
							tabBtns.forEach(btn => {
								addManagedEventListener(btn, 'click', (e) => {
									e.preventDefault();
									switchTab(btn.dataset.tab);
								});
							});
						})();
						let isnew = document.getElementById("lentille-context")?true:false;
						console.debug('Current user ID:', getCurrentUserId());
						(function initThanks() {
							const thanksBtn = document.querySelector('[data-tab="thanks"]');
							if (!thanksBtn) return;
							addManagedEventListener(thanksBtn, 'click', function renderThanks() {
								const grid = document.getElementById('aml-thanks-grid');
								if (!grid || grid.querySelector('.thanks-card')) return;
								const contributors = [
									{ id: 749539, name: '__yun__', contribution: '报告许多 BUG 与提出许多建议' },
									{ id: 1157535, name: 'yangrenrui', contribution: '开发者之一' },
									{ id: 542128, name: 'wing_heart', contribution: '报告 BUG 与提出建议' },
									{ id: 613794, name: 'jianhe', contribution: '报告 BUG 与提出建议' },
									{ id: 365751, name: 'Mr_罗', contribution: '提供了删除广告并将运势居中的代码~' },
									{ id: 1676730, name: 'ZBXAPCY', contribution: '报告 BUG 或提出建议' },
									{ id: 934350, name: 'EasonLIkeMath', contribution: '报告 BUG 或提出建议' },
									{ id: 1047592, name: 'mondayrain', contribution: '报告 BUG 与提出建议' },
									{ id: 466596, name: 'MorningStarCzy', contribution: '报告 BUG 或提出建议' },
									{ id: 748015, name: '__Segment_Tree__', contribution: '报告 BUG 或提出建议' },
									{ id: 1293314, name: 'Lqs888', contribution: '报告 BUG 或提出建议' },
									{ id: 1015977, name: 'heyZZZ', contribution: '报告 BUG 或提出建议' },
									{ id: 1025097, name: 'koukou', contribution: '报告 BUG 或提出建议' },
									{ id: 681292, name: 'banglee', contribution: '报告 BUG 或提出建议' },
									{ id: 930718, name: 'Eason_lyx', contribution: '报告 BUG 或提出建议' },
									{ id: 1447705, name: 'Hel_Y', contribution: '报告 BUG 或提出建议' },
									{ id: 1255556, name: 'tingting28', contribution: '报告 BUG 或提出建议' },
								];
								const failedFollowUids =
									window.__amlFailedFollowUids ||
									(window.__amlFailedFollowUids = new Set());
								contributors.forEach(contrib => {
									const card = document.createElement('div');
									card.className = 'thanks-card';
									card.innerHTML = \`
										<img class="thanks-avatar" src="https://cdn.luogu.com.cn/upload/usericon/\${contrib.id}.png" alt="\${contrib.name}" loading="lazy">
										<div class="thanks-username">\${contrib.name}</div>
										<div class="thanks-contribution">\${contrib.contribution}</div>
										<div class="thanks-action">
											<button class="thanks-follow-btn" data-uid="\${contrib.id}" data-url="https://www.luogu.com.cn/user/\${contrib.id}">
												<i class="fas fa-user-plus" aria-hidden="true"></i> 关注 TA
											</button>
										</div>
									\`;
									grid.appendChild(card);
									const btn = card.querySelector('.thanks-follow-btn');
									console.debug('Checking follow status for user', contrib.id, 'currentUid:', getCurrentUserId(), 'getCurrentUserId', getCurrentUserId);
									if (contrib.id == getCurrentUserId() || failedFollowUids.has(contrib.id)) {
										btn.innerHTML = '<i class="fas fa-exclamation"></i> 无法关注';
										btn.disabled = true;
										return;
									}
									addManagedEventListener(btn, 'click', async () => {
										btn.disabled = true;
										btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 关注中…';
										try {
											const res = await fetch('https://www.luogu.com.cn/api/user/updateRelationShip', {
												method: 'POST',
												headers: {
													'Content-Type': 'application/json',
													'Referer': 'https://www.luogu.com.cn/',
													'X-CSRF-Token': '${gettoken()}',
												},
												body: JSON.stringify({ uid: contrib.id, relationship: 1 }),
												credentials: 'include',
											});
											if (res.ok) {
												btn.innerHTML = '<i class="fas fa-check"></i> 已关注';
											} else {
												failedFollowUids.add(contrib.id);
												btn.innerHTML = '<i class="fas fa-exclamation"></i> 无法关注';
												btn.disabled = true;
											}
										} catch {
											failedFollowUids.add(contrib.id);
											btn.innerHTML = '<i class="fas fa-exclamation"></i> 无法关注';
											btn.disabled = true;
										}
									});
								});
								thanksBtn.removeEventListener('click', renderThanks);
							}, { once: false });
						})();
						(function initBugForm() {
							const submitBtn = document.getElementById('submit-bug-btn');
							const statusEl = document.getElementById('bug-submit-status');
							if (!submitBtn) return;
							addManagedEventListener(submitBtn, 'click', async function () {
								const title = document.getElementById('bug-title').value.trim();
								const content = document.getElementById('bug-content').value.trim();
								if (!title) return showStatus('请输入标题', 'error');
								if (!content) return showStatus('请填写详细描述', 'error');
								if (title.length > 20) return showStatus('标题不超过 20 字', 'error');
								if (content.length > 100) return showStatus('描述不超过 100 字', 'error');
								const originalBtnText = submitBtn.innerHTML;
								submitBtn.disabled = true;
								submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发送中…';
								showStatus('', 'normal');
								try {
									async function sendMessage(content) {
										await fetch('https://www.luogu.com.cn/api/chat/new', {
											method: 'POST',
											headers: {
												'Content-Type': 'application/json',
												'Referer': 'https://www.luogu.com.cn/',
												'X-CSRF-Token': '${gettoken()}',
											},
											body: JSON.stringify({
												user: 1157535,
												content: content,
											}),
											credentials: 'include',
										});
									}
									const message = \`[BUG 反馈] \${title}\\n\\n\${content}\\n\\n---\\n插件版本：${GM_info.script.version}\\n提交时间：\${new Date().toLocaleString('zh-CN')}\`;
									await sendMessage(message);
									showStatus('提交成功，感谢反馈！✅', 'success');
									document.getElementById('bug-title').value = '';
									document.getElementById('bug-content').value = '';
								} catch (e) {
									showStatus('发送失败，请重试或私信作者', 'error');
								} finally {
									submitBtn.disabled = false;
									submitBtn.innerHTML = originalBtnText;
								}
							});
							function showStatus(text, type) {
								statusEl.textContent = text;
								statusEl.style.color = type === 'error' ? '#ef4444' : type === 'success' ? '#22c55e' : '#64748b';
							}
						})();
					}, 0);
				})();
			</script>
		</div>
	</div>`;
				console.debug(my_info);
			}
			let homeDataMidnightTimer = null;
			async function fetchHomeData() {
				const defaultYiyan = { text: "暂无内容", tag: "" };
				const defaultHistory = "";
				let yiyan = defaultYiyan;
				let historyHtml = defaultHistory;
				const CACHE_KEY = {
					YIYAN: "aml_yiyan_cache",
					YIYAN_TIME: "aml_yiyan_cache_time",
					HISTORY: "aml_history_cache",
					HISTORY_TIME: "aml_history_cache_time",
				};
				function getNextMidnightTimestamp(now) {
					const date = new Date(now);
					date.setHours(24, 0, 0, 0);
					return date.getTime();
				}
				function getCache(key, expireKey) {
					try {
						const expireAt = Number(GM_getValue(expireKey, 0));
						if (expireAt > 0 && Date.now() < expireAt) {
							return GM_getValue(key, null);
						}
					} catch (e) { }
					return null;
				}
				function setCache(key, expireKey, data) {
					try {
						GM_setValue(key, data);
						GM_setValue(expireKey, getNextMidnightTimestamp(Date.now()));
					} catch (e) { }
				}
				if (typeof GM_xmlhttpRequest !== "undefined") {
					const cacheYiyan = getCache(
						CACHE_KEY.YIYAN,
						CACHE_KEY.YIYAN_TIME,
					);
					if (cacheYiyan) {
						yiyan = cacheYiyan;
					} else {
						try {
							const res = await new Promise((resolve, reject) => {
								GM_xmlhttpRequest({
									method: "GET",
									url: "https://uapis.cn/api/v1/saying",
									timeout: 4000,
									onload: (r) => resolve(r),
									onerror: reject,
									ontimeout: reject,
								});
							});
							const data = JSON.parse(res.responseText);
							if (data?.text) {
								yiyan = { text: data.text, tag: data.tag || "" };
								setCache(CACHE_KEY.YIYAN, CACHE_KEY.YIYAN_TIME, yiyan);
							}
						} catch {
							const fallback = GM_getValue(CACHE_KEY.YIYAN, defaultYiyan);
							yiyan = fallback;
						}
					}
				}
				if (typeof GM_xmlhttpRequest !== "undefined") {
					const cacheHistory = getCache(
						CACHE_KEY.HISTORY,
						CACHE_KEY.HISTORY_TIME,
					);
					if (cacheHistory) {
						historyHtml = cacheHistory;
					} else {
						try {
							const res = await new Promise((resolve, reject) => {
								GM_xmlhttpRequest({
									method: "GET",
									url: "https://uapis.cn/api/v1/history/programmer/today",
									timeout: 5000,
									onload: (r) => resolve(r),
									onerror: reject,
									ontimeout: reject,
								});
							});
							const data = JSON.parse(res.responseText);
							let tempHtml = "";
							if (
								(data?.code === 200 && Array.isArray(data?.events)) ||
								Array.isArray(data?.events)
							) {
								tempHtml = data.events
									.slice(0, 5)
									.map(
										(item) =>
											`<div class="aml-history-item"><span class="aml-history-year">${item.year}年</span>：${item.title ? (item.title == item.description ? item.title : item.title + "<br>" + item.description) : "无描述"}</div>`,
									)
									.join("");
							}
							if (tempHtml) {
								historyHtml = tempHtml;
								setCache(
									CACHE_KEY.HISTORY,
									CACHE_KEY.HISTORY_TIME,
									historyHtml,
								);
							}
						} catch (e) {
							console.warn("History API error:", e);
							const fallback = GM_getValue(CACHE_KEY.HISTORY, defaultHistory);
							historyHtml = fallback;
						}
					}
				}
				let yiyan_ = document.getElementsByClassName("aml-yiyan")[0];
				if (yiyan_) {
					yiyan_.innerHTML = yiyan?.text || "暂无内容";
				}
				let tagyiyan_ = document.getElementsByClassName("aml-yiyan-from")[0];
				if (tagyiyan_) {
					tagyiyan_.innerHTML = yiyan?.tag ? "—— " + yiyan.tag : "";
				}
				let history = document.getElementsByClassName("aml-history")[0];
				if (history) {
					history.innerHTML = historyHtml || "暂无记录";
				}
				if (homeDataMidnightTimer === null) {
					const now = Date.now();
					homeDataMidnightTimer = setTimeout(() => {
						homeDataMidnightTimer = null;
						if (document.getElementsByClassName("aml-yiyan")[0]) {
							fetchHomeData();
						}
					}, getNextMidnightTimestamp(now) - now);
				}
				return { yiyan, historyHtml };
			}
			function gettoken() {
				return (
					document.querySelector("meta[name=csrf-token]") || { content: "" }
				).content;
			}
			let getuid = getCurrentUserId;
			async function getusername(uid) {
				if (uid == null) {
					return null;
				}
				if (uid == getuid() && !location.pathname.startsWith("/ticket")) {
					let a = document.querySelector("body>div>div>div>div>span[style*='font']")
					let b = document.querySelector("a[class='color-none'][colorscheme='none'][target='_blank'][href*='/user/']");
					if (a) {
						return a.textContent.trim();
					} else {
						return b ? b.textContent.trim() : null;
					}
				}
				if (uid == getuid()) {
					return 'User ' + uid;
				}
				console.debug(`https://www.luogu.com.cn/api/user/search?keyword=${uid}`);
				const response = await fetch(
					`https://www.luogu.com.cn/api/user/search?keyword=${uid}`,
				);
				const data = await response.json();
				if (data.users && data.users.length > 0) {
					return data.users[0].name;
				}
				return null;
			}
			async function getusernameandset(uid) {
				const username = await getusername(uid);
				const greeting =
					document.getElementsByClassName("aml-home-greeting")[0];
				if (greeting) {
					greeting.innerHTML = `👋 Hi, ${username == null ? "访客" : username} !`;
				}
			}
			if (window.location.href.includes("www.luogu.com")) {
				let uid = getuid();
				GM_setValue("aml-uid", uid);
				(async () => {
					if (uid) {
						let username = await getusername(uid);
						GM_setValue("aml-username", username);
					}
				})();
			}
			if (!window.location.href.includes("www.luogu.com")) return;
			function createAMLSettingsHTML(currentSettings) {
				let featuresHTML = `
					<div class="aml-settings-section aml-home-card">
						<h4><i class="fas fa-wrench"></i> &nbsp;功能开关</h4>
						<input type="text" id="aml-feature-search" class="aml-search-bar" placeholder="搜索功能、标签或描述...">
						<div id="aml-features-container" class="aml-features-grid">`;
				features.forEach((feature) => {
					const statusText =
						feature.status === "stable"
							? "稳定"
							: feature.status === "beta"
								? "Beta"
								: "弃用";
					const featureDisabled = feature.key === "superEmojiEnabled" && !currentSettings.emojiRenderingEnabled;
					featuresHTML += `<div class="aml-feature-card" data-search-text="${feature.label} ${feature.desc} ${feature.tag} ${statusText}">
				<div class="aml-card-header">
					<span class="aml-feature-tag">${feature.tag}</span>
					<span class="aml-feature-status ${feature.status}">${statusText}</span>
				</div>
				<div class="aml-card-body">
					<div class="aml-card-title">
						<input type="checkbox" id="aml-${feature.key}" ${currentSettings[feature.key] ? "checked" : ""} ${featureDisabled ? "disabled" : ""}>
						<label for="aml-${feature.key}">${feature.label}</label>
					</div>
					<div class="aml-card-desc">${feature.desc}</div>
				</div>
			</div>`;
				});
				featuresHTML += `<div class="aml-no-results" id="aml-no-results">未找到匹配的功能项</div></div></div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fa-solid fa-code"></i> &nbsp;VSCode Luogu API</h4>
			<div id="aml-vscode-luogu-section" style="display: ${currentSettings.vscodeLuoguEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-vscode-port">VSCode Luogu API 端口号:</label>
					<input type="number" min="1" max="65535" id="aml-vscode-port" value="${currentSettings.vscodePort || 1145}">
				</div>
			</div>
			<div id="aml-vscode-luogu-disabled-notice" class="disabled-notice" style="display: ${currentSettings.vscodeLuoguEnabled ? "none" : "block"};">VSCode Luogu API 功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fa-regular fa-comment-dots"></i> &nbsp;犇犇优化</h4>
			<div id="aml-benben-section" style="display: ${currentSettings.autoExpandBenben ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-benben-blocked-uids">屏蔽的用户 UID (逗号分隔):</label>
					<input type="text" id="aml-benben-blocked-uids" value="${currentSettings.benbenBlockedUids.join(",")}">
				</div>
			</div>
			<div id="aml-benben-disabled-notice" class="disabled-notice" style="display: ${currentSettings.autoExpandBenben ? "none" : "block"};">犇犇优化功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fa-regular fa-comments"></i> &nbsp;首页讨论个数限制</h4>
			<div id="aml-discuss-section" style="display: ${currentSettings.discussListLengthEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-discuss-length">讨论列表长度限制:</label>
					<input type="number" min="4" max="20" id="aml-discuss-length" value="${currentSettings.discussListLength || 16}">
				</div>
			</div>
			<div id="aml-discuss-disabled-notice" class="disabled-notice" style="display: ${currentSettings.discussListLengthEnabled ? "none" : "block"};">讨论列表长度限制功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fa-solid fa-book-open"></i> &nbsp;题目背景折叠</h4>
			<div id="aml-bgfold-section" style="display: ${currentSettings.problemBackgroundFoldEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-bgfold-threshold">背景字数超过该值时默认折叠（0 表示默认展开）:</label>
					<input type="number" min="0" id="aml-bgfold-threshold" value="${currentSettings.problemBackgroundFoldThreshold}">
				</div>
			</div>
			<div id="aml-bgfold-disabled-notice" class="disabled-notice" style="display: ${currentSettings.problemBackgroundFoldEnabled ? "none" : "block"};">题目背景折叠功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fa-regular fa-clock"></i> &nbsp;签名时间提示</h4>
			<div id="aml-slogentime-section" style="display: ${currentSettings.slogenTimeEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-slogen-time-format">自定义签名时间显示格式 ({time} 表示当前时间，{slogan} 表示当前用户签名):</label>
					<input type="text" id="aml-slogen-time-format" value="${currentSettings.slogenTimeFormat}">
				</div>
			</div>
			<div id="aml-slogentime-disabled-notice" class="disabled-notice" style="display: ${currentSettings.slogenTimeEnabled ? "none" : "block"};">签名时间提示功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-user-secret"></i> &nbsp;专注模式设置</h4>
			<div id="aml-focusmode-section" style="display: ${currentSettings.focusModeEnabled ? "block" : "none"};">
				<div class="aml-settings-grid aml-focus-grid">
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHidePage" ${currentSettings.focusModeHidePage ? "checked" : ""}><label for="aml-focusModeHidePage">禁用一些页面</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideLinksButtons" ${currentSettings.focusModeHideLinksButtons ? "checked" : ""}><label for="aml-focusModeHideLinksButtons">隐藏导航栏链接/按钮</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideSidebarLeft" ${currentSettings.focusModeHideSidebarLeft ? "checked" : ""}><label for="aml-focusModeHideSidebarLeft">隐藏左侧边栏</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideSidebarRight" ${currentSettings.focusModeHideSidebarRight ? "checked" : ""}><label for="aml-focusModeHideSidebarRight">隐藏右侧边栏</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideChat" ${currentSettings.focusModeHideChat ? "checked" : ""}><label for="aml-focusModeHideChat">隐藏私信</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideNotification" ${currentSettings.focusModeHideNotification ? "checked" : ""}><label for="aml-focusModeHideNotification">隐藏消息</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideArticle" ${currentSettings.focusModeHideArticle ? "checked" : ""}><label for="aml-focusModeHideArticle">隐藏专栏</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHidePaste" ${currentSettings.focusModeHidePaste ? "checked" : ""}><label for="aml-focusModeHidePaste">隐藏剪贴板</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideSolution" ${currentSettings.focusModeHideSolution ? "checked" : ""}><label for="aml-focusModeHideSolution">隐藏题解</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideContest" ${currentSettings.focusModeHideContest ? "checked" : ""}><label for="aml-focusModeHideContest">隐藏比赛</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideUser" ${currentSettings.focusModeHideUser ? "checked" : ""}><label for="aml-focusModeHideUser">隐藏用户主页/设置</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideTicket" ${currentSettings.focusModeHideTicket ? "checked" : ""}><label for="aml-focusModeHideTicket">隐藏工单</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideHelp" ${currentSettings.focusModeHideHelp ? "checked" : ""}><label for="aml-focusModeHideHelp">隐藏帮助中心</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideFooter" ${currentSettings.focusModeHideFooter ? "checked" : ""}><label for="aml-focusModeHideFooter">隐藏页脚</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideZhiNeng" ${currentSettings.focusModeHideZhiNeng ? "checked" : ""}><label for="aml-focusModeHideZhiNeng">隐藏首页“智能推荐”</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideHome" ${currentSettings.focusModeHideHome ? "checked" : ""}><label for="aml-focusModeHideHome">隐藏首页内容</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideAD" ${currentSettings.focusModeHideAD ? "checked" : ""}><label for="aml-focusModeHideAD">隐藏首页广告</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHidePunchAndAd" ${currentSettings.focusModeHidePunchAndAd ? "checked" : ""}><label for="aml-focusModeHidePunchAndAd">隐藏运势和广告</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHidediscuss" ${currentSettings.focusModeHidediscuss ? "checked" : ""}><label for="aml-focusModeHidediscuss">隐藏讨论</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideFriendLinks" ${currentSettings.focusModeHideFriendLinks ? "checked" : ""}><label for="aml-focusModeHideFriendLinks">隐藏友情链接</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideTeam" ${currentSettings.focusModeHideTeam ? "checked" : ""}><label for="aml-focusModeHideTeam">隐藏团队</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideTag" ${currentSettings.focusModeHideTag ? "checked" : ""}><label for="aml-focusModeHideTag">隐藏标签</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideThemeList" ${currentSettings.focusModeHideThemeList ? "checked" : ""}><label for="aml-focusModeHideThemeList">隐藏主题商店</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideImageHosting" ${currentSettings.focusModeHideImageHosting ? "checked" : ""}><label for="aml-focusModeHideImageHosting">隐藏图床</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideRank" ${currentSettings.focusModeHideRank ? "checked" : ""}><label for="aml-focusModeHideRank">隐藏排名</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideJudgement" ${currentSettings.focusModeHideJudgement ? "checked" : ""}><label for="aml-focusModeHideJudgement">隐藏桃片</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideBenben" ${currentSettings.focusModeHideBenben ? "checked" : ""}><label for="aml-focusModeHideBenben">隐藏犇犇列表</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemStats" ${currentSettings.focusModeHideProblemStats ? "checked" : ""}><label for="aml-focusModeHideProblemStats">隐藏题目统计</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemSolutions" ${currentSettings.focusModeHideProblemSolutions ? "checked" : ""}><label for="aml-focusModeHideProblemSolutions">隐藏题目题解</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemTickets" ${currentSettings.focusModeHideProblemTickets ? "checked" : ""}><label for="aml-focusModeHideProblemTickets">隐藏题目反馈</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemProviders" ${currentSettings.focusModeHideProblemProviders ? "checked" : ""}><label for="aml-focusModeHideProblemProviders">隐藏题目提供者</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemPersonalList" ${currentSettings.focusModeHideProblemPersonalList ? "checked" : ""}><label for="aml-focusModeHideProblemPersonalList">隐藏个人题单</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemTeamList" ${currentSettings.focusModeHideProblemTeamList ? "checked" : ""}><label for="aml-focusModeHideProblemTeamList">隐藏团队题单</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemDiscuss" ${currentSettings.focusModeHideProblemDiscuss ? "checked" : ""}><label for="aml-focusModeHideProblemDiscuss">隐藏题目讨论</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideProblemTags" ${currentSettings.focusModeHideProblemTags ? "checked" : ""}><label for="aml-focusModeHideProblemTags">隐藏题目标签</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideTrainingStats" ${currentSettings.focusModeHideTrainingStats ? "checked" : ""}><label for="aml-focusModeHideTrainingStats">隐藏题单信息</label></div>
					<div class="aml-setting-item"><input type="checkbox" id="aml-focusModeHideTrainingOperations" ${currentSettings.focusModeHideTrainingOperations ? "checked" : ""}><label for="aml-focusModeHideTrainingOperations">隐藏题单按钮</label></div>
				</div>
			</div>
			<div id="aml-focusmode-disabled-notice" class="disabled-notice" style="display: ${currentSettings.focusModeEnabled ? "none" : "block"};">专注模式功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-sticky-note"></i> &nbsp;默认代码设置</h4>
			<div id="aml-defaultcode-section" style="display: ${currentSettings.defaultCodeEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-defaultcode-content">默认代码内容：</label>
					<textarea id="aml-defaultcode-content" placeholder="输入默认代码内容...">${currentSettings.defaultCodeContent}</textarea>
				</div>
				<button id="aml-save-defaultcode-btn" class="aml-primary-btn">保存内容</button>
				<div id="aml-defaultcode-status" class="aml-status-msg" style="margin-top: 10px; font-weight: bold;"></div>
			</div>
			<div id="aml-memo-disabled-notice" class="disabled-notice" style="display: ${currentSettings.memoEnabled ? "none" : "block"};">备忘录功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-sticky-note"></i> &nbsp;备忘录设置</h4>
			<div id="aml-memo-section" style="display: ${currentSettings.memoEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-memo-content">备忘录内容：</label>
					<textarea id="aml-memo-content" placeholder="输入备忘录内容...">${currentSettings.memoContent}</textarea>
				</div>
				<button id="aml-save-memo-btn" class="aml-primary-btn">保存内容</button>
				<div id="aml-memo-status" class="aml-status-msg" style="margin-top: 10px; font-weight: bold;"></div>
			</div>
			<div id="aml-memo-disabled-notice" class="disabled-notice" style="display: ${currentSettings.memoEnabled ? "none" : "block"};">备忘录功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-user-tag"></i> &nbsp;用户标记设置</h4>
			<div id="aml-usermarkenabled-section" style="display: ${currentSettings.userMarkEnabled ? "block" : "none"};">
				<div id="aml-comment-management"></div>
			</div>
			<div id="aml-usermarkenabled-disabled-notice" class="disabled-notice" style="display: ${currentSettings.userMarkEnabled ? "none" : "block"};">用户标记功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-paint-brush"></i> &nbsp;自定义样式</h4>
			<div id="aml-customcss-section" style="display: ${currentSettings.customStyleEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-custom-css-input">自定义 CSS 代码：</label>
					<textarea id="aml-custom-css-input" placeholder="在此处输入你的自定义 CSS 代码……">${currentSettings.customCSS}</textarea>
				</div>
				<div class="aml-input-group">
					<label for="aml-css-position-select">CSS 注入位置:</label>
					<select id="aml-css-position-select">
						<option value="head" ${currentSettings.customCSSPosition === "head" ? "selected" : ""}>head</option>
						<option value="body" ${currentSettings.customCSSPosition === "body" ? "selected" : ""}>body</option>
					</select>
				</div>
			</div>
			<div id="aml-customcss-disabled-notice" class="disabled-notice" style="display: ${currentSettings.customStyleEnabled ? "none" : "block"};">自定义样式功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-font"></i> &nbsp;自定义字体</h4>
			<div id="aml-customfont-section" style="display: ${currentSettings.customFontEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-custom-font-input">字体文件 URL：</label>
					<input type="text" id="aml-custom-font-input" placeholder="输入字体文件的完整 URL……" value="${currentSettings.customFontURL}">
				</div>
				<div class="aml-tip">提示：并不是所有的字体链接都支持，目前只支持引用一个字体，加载后可在「自定义样式」中使用 <code>font-family: "AML-CustomFont";</code></div>
			</div>
			<div id="aml-customfont-disabled-notice" class="disabled-notice" style="display: ${currentSettings.customFontEnabled ? "none" : "block"};">自定义字体功能已关闭，请在功能开关中开启。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-robot"></i> &nbsp;AI 题目分析设置</h4>
			<div id="aml-aiproblemanalysis-section" style="display: ${currentSettings.aiProblemAnalysisEnabled ? "block" : "none"};">
				<div class="aml-input-group">
					<label for="aml-ai-api-url">API URL（仅支持 OpenAI Chat Completions 格式）：</label>
					<input type="text" id="aml-ai-api-url" placeholder="例如: https://api.openai.com/v1/chat/completions" value="${currentSettings.aiProblemAnalysisApiUrl}">
				</div>
				<div class="aml-input-group">
					<label for="aml-ai-api-key">API 密钥：</label>
					<input type="text" id="aml-ai-api-key" placeholder="输入你的 API 密钥" value="${currentSettings.aiProblemAnalysisApiKey}">
				</div>
				<div class="aml-input-group">
					<label for="aml-ai-model">模型名称：</label>
					<input type="text" id="aml-ai-model" placeholder="例如: gpt-3.5-turbo" value="${currentSettings.aiProblemAnalysisModel}">
				</div>
				<div class="aml-tip">注意：仅支持 OpenAI Chat Completions API 格式，AI 不会输出代码，只会提供分析和思路指导。</div>
			</div>
			<div id="aml-aiproblemanalysis-disabled-notice" class="disabled-notice" style="display: ${currentSettings.aiProblemAnalysisEnabled ? "none" : "block"};">AI 题目分析功能已关闭，请在功能开关中开启。</div>
	</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-moon"></i> &nbsp;外观</h4>
			<div class="aml-input-group">
				<label for="al-dark-mode-select">主题模式</label>
				<select id="al-dark-mode-select" class="aml-select">
					<option value="auto" ${currentSettings.darkMode === "auto" ? "selected" : ""}>跟随系统</option>
					<option value="light" ${currentSettings.darkMode === "light" ? "selected" : ""}>浅色</option>
					<option value="dark" ${currentSettings.darkMode === "dark" ? "selected" : ""}>深色</option>
				</select>
			</div>
			<div class="aml-tip">支持设置面板、AI 分析面板、代码块等 Amazing Luogu 自带组件的暗色显示。</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-calendar-alt"></i> &nbsp;比赛日历</h4>
			<div>
				<div id="aml-contest-calendar-container">
					<div style="text-align:center;padding:20px;color:#888;"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>
				</div>
			</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-user-friends"></i> &nbsp;粉丝变化</h4>
			<div id="aml-fchecker-container">
				<div id="aml-fc-disabled-notice" class="disabled-notice" style="display: ${currentSettings.followerCheckerEnabled ? "none" : "block"};">该功能默认关闭。开启后，手动操作时可能会向洛谷发起大量请求（获取粉丝列表、关注/取关），请确认后到「功能开关」中开启。</div>
				<div id="aml-fc-section" style="display: ${currentSettings.followerCheckerEnabled ? "block" : "none"};">
					<div class="aml-fc-toolbar">
						<button id="aml-fc-fetch-btn" class="aml-primary-btn"><i class="fas fa-users"></i> 获取粉丝列表</button>
						<label class="aml-fc-option"><input type="checkbox" id="aml-fc-show-btn"> 显示回敬/回关按钮</label>
					</div>
					<div id="aml-fc-status" class="aml-fc-status"></div>
					<div id="aml-fc-list"></div>
					<div class="aml-tip" style="margin-top: 8px;">算法与界面改自 Gary0 的「洛谷取关提醒器」6.0，已获作者许可按 CC-BY-NC-ND 4.0 分发。</div>
				</div>
			</div>
			<style>
				.aml-fc-toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
				.aml-fc-option { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #555; cursor: pointer; }
				.aml-fc-status { font-size: 12px; color: #888; margin: 8px 0; }
				.aml-fc-actions { display: flex; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
				.aml-fc-section { margin: 10px 0 4px; font-size: 13px; font-weight: 600; color: #333; }
				.aml-fc-users { display: flex; flex-direction: column; max-height: 360px; overflow-y: auto; }
				.aml-fc-user { display: flex; align-items: center; gap: 8px; padding: 8px 4px; border-bottom: 1px solid #eee; width: 100%; box-sizing: border-box; }
				.aml-fc-avatar { width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; }
				.aml-fc-user-main { flex: 1; min-width: 0; }
				.aml-fc-user-name { display: flex; align-items: center; gap: 6px; font-weight: 600; font-size: 13px; overflow: hidden; white-space: nowrap; }
				.aml-fc-user-name a { text-decoration: none; overflow: hidden; text-overflow: ellipsis; }
				.aml-fc-badge { color: #fff; font-size: 10px; font-weight: 400; padding: 1px 6px; border-radius: 2px; flex-shrink: 0; }
				.aml-fc-slogan { font-size: 12px; color: #888; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
				.aml-fc-action { border: none; border-radius: 4px; padding: 4px 10px; font-size: 11px; color: #fff; cursor: pointer; white-space: nowrap; }
				.aml-fc-action:disabled { background: #bfbfbf !important; cursor: default; }
				.aml-fc-empty { text-align: center; color: #888; padding: 14px; font-size: 13px; }
				.aml-fc-pager { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 10px; font-size: 12px; color: #666; }
				.aml-fc-pager span { white-space: nowrap; flex-shrink: 0; }
				.aml-fc-pager .aml-primary-btn,
				.aml-fc-actions .aml-primary-btn,
				.aml-fc-toolbar .aml-primary-btn { width: auto; padding: 4px 12px; font-size: 12px; font-weight: 500; box-shadow: none; justify-content: center; }
			</style>
		</div>
        <div class="aml-settings-section aml-home-card">
			<h4><i class="fas fa-bell"></i> &nbsp;授权注册提示</h4>
			<div>
				<button id="aml-reset-register-prompt-btn" class="aml-primary-btn" style="width: 100%;">
					<i class="fas fa-undo"></i> 复原 CP OAuth 注册提示
				</button>
				<div class="aml-tip" style="margin-top: 8px;">若您此前选择了“不再提示”，点击后可重新开启注册授权弹窗。</div>
			</div>
		</div>
		<div class="aml-settings-section aml-home-card">
			<h4 id="aml-update-section-title"><i class="fas fa-sync-alt"></i> &nbsp;检查更新</h4>
			<div>
				<div class="aml-tip" style="margin-top: 0px; margin-bottom: 8px">建议：前往 <a href="https://dash.amlg.top/download">https://dash.amlg.top/download</a> 以获得最佳体验。</div>
				<button id="aml-check-update-btn" class="aml-primary-btn" style="width: 100%;">
					<i class="fas fa-sync-alt"></i> 手动检查更新
				</button>
				<div id="aml-update-status" class="aml-status" style="margin-top: 10px; font-weight: 500;"></div>
			</div>
		</div>`;
				return featuresHTML;
			}
			function saveAMLSetting(key, value) {
				const storageKey = settingKeyMap[key];
				if (storageKey) {
					GM_setValue(storageKey, value);
				}
			}
			function qwq() {
				const settingsContainer = document.getElementById("aml-settings-container");
				if (!settingsContainer) return;
				const amlSettingsHTML = createAMLSettingsHTML(currentAMLSettings);
				settingsContainer.innerHTML = amlSettingsHTML;
				if (currentAMLSettings.userMarkEnabled) {
					renderCommentManagement('aml-comment-management');
				}
				const chatNotificationToggle = document.getElementById(
					"aml-chatNotificationEnabled",
				);
				if (chatNotificationToggle) {
					addManagedEventListener(chatNotificationToggle, "change", async function (e) {
						const newValue = e.target.checked;
						saveAMLSetting("chatNotificationEnabled", newValue);
						currentAMLSettings.chatNotificationEnabled = newValue;
						const section = document.getElementById(
							"aml-chatNotification-section",
						);
						const notice = document.getElementById(
							"aml-chatNotification-disabled-notice",
						);
						if (section && notice) {
							section.style.display = newValue ? "block" : "none";
							notice.style.display = newValue ? "none" : "block";
						}
						if (
							newValue &&
							"Notification" in window &&
							Notification.permission === "default"
						) {
							Notification.requestPermission().then(async (permission) => {
								if (permission === "denied") {
									await Swal.fire({
										title: "浏览器通知权限被拒绝",
										text: "收到新私信时将无法弹出系统通知，可在浏览器站点设置中重新开启",
										icon: "warning",
									});
								}
							});
						} else if (
							newValue &&
							"Notification" in window &&
							Notification.permission === "denied"
						) {
							Swal.fire({
								title: "浏览器通知权限已被阻止",
								text: "请点击地址栏左侧的站点设置，将通知权限改为允许后刷新页面",
								icon: "warning",
							});
						}
					});
				}
				const searchInput = document.getElementById("aml-feature-search");
				const featureCards = document.querySelectorAll(".aml-feature-card");
				const noResults = document.getElementById("aml-no-results");
				if (searchInput) {
					const fuseOptions = {
						includeScore: true,
						threshold: 0.4,
						keys: ["label", "desc", "tag"]
					};
					const fuse = new Fuse(features, fuseOptions);
					addManagedEventListener(searchInput, "input", function (e) {
						const query = e.target.value.trim();
						featureCards.forEach((card) => {
							card.style.display = "none";
						});
						if (!query) {
							featureCards.forEach((card) => {
								card.style.display = "flex";
							});
							if (noResults) {
								noResults.style.display = "none";
							}
							return;
						}
						const results = fuse.search(query);
						if (results.length > 0) {
							results.forEach((result) => {
								const card = document.querySelector(`.aml-feature-card[data-search-text*="${result.item.label}"]`);
								if (card) {
									card.style.display = "flex";
								}
							});
						}
						if (noResults) {
							noResults.style.display = results.length === 0 ? "block" : "none";
						}
					});
				}
				const focusModeSettingsKeys = [
					"focusModeHidePage",
					"focusModeHideLinksButtons",
					"focusModeHideSidebarLeft",
					"focusModeHideSidebarRight",
					"focusModeHideChat",
					"focusModeHideNotification",
					"focusModeHideArticle",
					"focusModeHidePaste",
					"focusModeHideSolution",
					"focusModeHideContest",
					"focusModeHideUser",
					"focusModeHideTicket",
					"focusModeHideHelp",
					"focusModeHideFooter",
					"focusModeHideZhiNeng",
					"focusModeHideHome",
					"focusModeHideAD",
					"focusModeHidePunchAndAd",
					"focusModeHidediscuss",
					"focusModeHideFriendLinks",
					"focusModeHideTeam",
					"focusModeHideTag",
					"focusModeHideThemeList",
					"focusModeHideImageHosting",
					"focusModeHideRank",
					"focusModeHideJudgement",
					"focusModeHideBenben",
					"focusModeHideBenbenInput",
					"focusModeHideBenbenMore",
					"focusModeHideProblemStats",
					"focusModeHideProblemSolutions",
					"focusModeHideProblemTickets",
					"focusModeHideProblemProviders",
					"focusModeHideProblemPersonalList",
					"focusModeHideProblemTeamList",
					"focusModeHideProblemDiscuss",
					"focusModeHideProblemTags",
					"focusModeHideTrainingStats",
					"focusModeHideTrainingOperations",
					"focusModeHideRecordFilters",
				];
				focusModeSettingsKeys.forEach((key) => {
					const element = document.getElementById(`aml-${key}`);
					if (element) {
						addManagedEventListener(element, "change", function (e) {
							const newValue = e.target.checked;
							saveAMLSetting(key, newValue);
							currentAMLSettings[key] = newValue;
						});
					}
				});
				const focusModeEnabledEl = document.getElementById("aml-focusModeEnabled");
				focusModeEnabledEl && addManagedEventListener(focusModeEnabledEl, "change", function (e) {
					const newValue = e.target.checked;
					saveAMLSetting("focusModeEnabled", newValue);
					currentAMLSettings.focusModeEnabled = newValue;
					const focusModeSection = document.getElementById(
						"aml-focusmode-section",
					);
					if (focusModeSection) {
						focusModeSection.style.display = newValue ? "block" : "none";
					}
				});
				[
					"focusModeHidePassedProblems",
					"focusModeHideUserNav",
					"focusModeHideDiscussions",
					"focusModeHideSolutions",
					"focusModeHideBenben",
					"focusModeHideArticle",
					"focusModeHidePaste",
				].forEach((key) => {
					const el = document.getElementById(`aml-${key}`);
					el && addManagedEventListener(el, "change", function (e) {
						const newValue = e.target.checked;
						saveAMLSetting(key, newValue);
						currentAMLSettings[key] = newValue;
					});
				});
				const resetPromptBtn = document.getElementById("aml-reset-register-prompt-btn");
				resetPromptBtn && addManagedEventListener(resetPromptBtn, "click", async function (e) {
					e.preventDefault();
					GM_setValue("showregisterprompt", 0);
					await Swal.fire({
						title: "已复原",
						text: "CP OAuth 注册提示已重新开启，刷新页面后将再次显示。",
						icon: "success",
						confirmButtonText: "确定",
					});
				});
				const checkUpdateBtn = document.getElementById("aml-check-update-btn");
				checkUpdateBtn && addManagedEventListener(checkUpdateBtn, "click", function (e) {
					e.preventDefault();
					const statusDiv = document.getElementById("aml-update-status");
					if (statusDiv) {
						statusDiv.textContent = "正在检查更新...";
						statusDiv.style.color = "green";
						statusDiv.style.display = "block";
					}
					checkScriptVersion(0)
						.then(async () => {
							if (
								statusDiv &&
								statusDiv.textContent.includes("正在检查更新")
							) {
								statusDiv.textContent = "检查完成。";
								await Swal.fire({
									title: "提示",
									text: "检查完成。",
									icon: "info",
									confirmButtonText: "确定",
								});
								statusDiv.style.color = "green";
								setTimeout(() => {
									if (statusDiv.textContent === "正在检查更新...") {
										statusDiv.textContent = "";
									}
								}, 3000);
							}
						})
						.catch(async (error) => {
							if (statusDiv) {
								statusDiv.textContent = "检查更新时发生错误或取消了更新。";
								statusDiv.style.color = "red";
							}
							await Swal.fire({
								title: "错误",
								text: "检查更新时发生错误或取消了更新。",
								icon: "error",
								confirmButtonText: "确定",
							});
						});
				});
				const darkModeSelect = document.getElementById("al-dark-mode-select");
				darkModeSelect && addManagedEventListener(darkModeSelect, "change", function (e) {
					const value = e.target.value;
					saveAMLSetting("darkMode", value);
					currentAMLSettings.darkMode = value;
					if (typeof unsafeWindow.__amlApplyTheme === "function") unsafeWindow.__amlApplyTheme();
				});
				renderContestCalendar(false);
				initFollowerChecker();
				initRecordTestcaseBg();
				const customCSSInput = document.getElementById("aml-custom-css-input");
				const cssPositionSelect = document.getElementById(
					"aml-css-position-select",
				);
				const customFontInput = document.getElementById(
					"aml-custom-font-input",
				);
				customCSSInput && addManagedEventListener(customCSSInput, "input", () => {
					saveAMLSetting("customCSS", customCSSInput.value);
					if (currentAMLSettings.customStyleEnabled) injectCustomCSS();
				});
				cssPositionSelect && addManagedEventListener(cssPositionSelect, "change", () => {
					saveAMLSetting("customCSSPosition", cssPositionSelect.value);
					if (currentAMLSettings.customStyleEnabled) injectCustomCSS();
				});
				customFontInput && addManagedEventListener(customFontInput, "input", () => {
					saveAMLSetting("customFontURL", customFontInput.value);
					if (currentAMLSettings.customFontEnabled && customFontInput.value) {
						loadCustomFont();
					}
				});
				const customStyleEnabledEl = document.getElementById("aml-customStyleEnabled");
				customStyleEnabledEl && addManagedEventListener(customStyleEnabledEl, "change", function () {
					saveAMLSetting("customStyleEnabled", this.checked);
					if (this.checked) {
						injectCustomCSS();
					} else {
						removeCustomCSS();
					}
				});
				const customCssInputEl = document.getElementById("aml-custom-css-input");
				customCssInputEl && addManagedEventListener(customCssInputEl, "input", function () {
					saveAMLSetting("customCSS", this.value);
					if (document.getElementById("aml-customStyleEnabled")?.checked) {
						injectCustomCSS();
					}
				});
				const cssPositionSelectEl = document.getElementById("aml-css-position-select");
				cssPositionSelectEl && addManagedEventListener(cssPositionSelectEl, "change", function () {
					saveAMLSetting("customCSSPosition", this.value);
					if (document.getElementById("aml-customStyleEnabled")?.checked) {
						injectCustomCSS();
					}
				});
				const customFontEnabledEl = document.getElementById("aml-customFontEnabled");
				customFontEnabledEl && addManagedEventListener(customFontEnabledEl, "change", function () {
					saveAMLSetting("customFontEnabled", this.checked);
					if (this.checked && currentAMLSettings.customFontURL) {
						loadCustomFont();
					} else {
						removeCustomFontFace();
					}
				});
				$(".welcomeContainer").click(function (event) {
					event.stopPropagation();
				});
				features.forEach((feature) => {
					const checkbox = document.querySelector(`#aml-${feature.key}`);
					if (checkbox) {
						checkbox.onchange = (e) => {
							const newValue = e.target.checked;
							saveAMLSetting(feature.key, newValue);
							if (feature.key === "emojiRenderingEnabled") {
								const superCb = document.getElementById("aml-superEmojiEnabled");
								if (superCb) {
									superCb.disabled = !newValue;
									if (!newValue) {
										superCb.checked = false;
										saveAMLSetting("superEmojiEnabled", false);
									}
								}
							}
							if (feature.key === "memoEnabled") {
								const memoSection = document.getElementById("aml-memo-section");
								const memoNotice = document.getElementById(
									"aml-memo-disabled-notice",
								);
								if (newValue) {
									memoSection.style.display = "block";
									memoNotice.style.display = "none";
								} else {
									memoSection.style.display = "none";
									memoNotice.style.display = "block";
								}
							}
							if (feature.key === "userMarkEnabled") {
								const userMarkEnabledSection = document.getElementById(
									"aml-usermarkenabled-section",
								);
								const userMarkEnabledNotice = document.getElementById(
									"aml-usermarkenabled-disabled-notice",
								);
								if (newValue) {
									userMarkEnabledSection.style.display = "block";
									userMarkEnabledNotice.style.display = "none";
								} else {
									userMarkEnabledSection.style.display = "none";
									userMarkEnabledNotice.style.display = "block";
								}
							}
							if (feature.key === "vscodeLuoguEnabled") {
								const vscodeLuoguSection = document.getElementById(
									"aml-vscode-luogu-section",
								);
								const vscodeLuoguNotice = document.getElementById(
									"aml-vscode-luogu-disabled-notice",
								);
								if (newValue) {
									vscodeLuoguSection.style.display = "block";
									vscodeLuoguNotice.style.display = "none";
								} else {
									vscodeLuoguSection.style.display = "none";
									vscodeLuoguNotice.style.display = "block";
								}
							}
							if (feature.key === "discussListLengthEnabled") {
								const discussSection = document.getElementById(
									"aml-discuss-section",
								);
								const discussNotice = document.getElementById(
									"aml-discuss-disabled-notice",
								);
								if (newValue) {
									discussSection.style.display = "block";
									discussNotice.style.display = "none";
								} else {
									discussSection.style.display = "none";
									discussNotice.style.display = "block";
								}
							}
							if (feature.key === "problemBackgroundFoldEnabled") {
								currentAMLSettings.problemBackgroundFoldEnabled = newValue;
								const bgFoldSection = document.getElementById(
									"aml-bgfold-section",
								);
								const bgFoldNotice = document.getElementById(
									"aml-bgfold-disabled-notice",
								);
								if (newValue) {
									bgFoldSection.style.display = "block";
									bgFoldNotice.style.display = "none";
									if (typeof window.__amlBgFoldRescan === "function") {
										window.__amlBgFoldRescan();
									}
								} else {
									bgFoldSection.style.display = "none";
									bgFoldNotice.style.display = "block";
									if (typeof window.__amlBgFoldUnfold === "function") {
										window.__amlBgFoldUnfold();
									}
								}
							}
							if (feature.key === "achievementBannerEnabled") {
								currentAMLSettings.achievementBannerEnabled = newValue;
								if (newValue) {
									if (typeof window.__amlAchievementInit === "function") {
										window.__amlAchievementInit();
									}
								} else if (
									typeof window.__amlAchievementCleanup === "function"
								) {
									window.__amlAchievementCleanup();
								}
							}
							if (feature.key === "followerCheckerEnabled") {
								currentAMLSettings.followerCheckerEnabled = newValue;
								const fcSection = document.getElementById("aml-fc-section");
								const fcNotice = document.getElementById("aml-fc-disabled-notice");
								if (newValue) {
									fcSection.style.display = "block";
									fcNotice.style.display = "none";
									initFollowerChecker();
								} else {
									fcSection.style.display = "none";
									fcNotice.style.display = "block";
								}
							}
							if (feature.key === "recordTestcaseBgEnabled") {
								currentAMLSettings.recordTestcaseBgEnabled = newValue;
								if (newValue) {
									if (typeof window.__amlRecordTestcaseBgInit === "function") {
										window.__amlRecordTestcaseBgInit();
									} else {
										initRecordTestcaseBg();
									}
								} else if (
									typeof window.__amlRecordTestcaseBgCleanup === "function"
								) {
									window.__amlRecordTestcaseBgCleanup();
								}
							}
							if (feature.key === "slogenTimeEnabled") {
								currentAMLSettings.slogenTimeEnabled = newValue;
								if (!newValue && heartbeatInterval) {
									clearInterval(heartbeatInterval);
									heartbeatInterval = null;
								}
								const focusmodeSection = document.getElementById(
									"aml-slogentime-section",
								);
								const focusmodeNotice = document.getElementById(
									"aml-slogentime-disabled-notice",
								);
								if (newValue) {
									focusmodeSection.style.display = "block";
									focusmodeNotice.style.display = "none";
								} else {
									focusmodeSection.style.display = "none";
									focusmodeNotice.style.display = "block";
								}
								GM_setValue("amlSlogenTimeFormat", "{time} || {slogan}");
								document.querySelector("#aml-slogen-time-format").value =
									GM_getValue("amlSlogenTimeFormat");
							}
							if (feature.key === "customFontEnabled") {
								const customfontSection = document.getElementById(
									"aml-customfont-section",
								);
								const customfontNotice = document.getElementById(
									"aml-customfont-disabled-notice",
								);
								if (newValue) {
									customfontSection.style.display = "block";
									customfontNotice.style.display = "none";
								} else {
									customfontSection.style.display = "none";
									customfontNotice.style.display = "block";
								}
							}
							if (feature.key === "customStyleEnabled") {
								const customcssSection = document.getElementById(
									"aml-customcss-section",
								);
								const customcssNotice = document.getElementById(
									"aml-customcss-disabled-notice",
								);
								if (newValue) {
									customcssSection.style.display = "block";
									customcssNotice.style.display = "none";
								} else {
									customcssSection.style.display = "none";
									customcssNotice.style.display = "block";
								}
							}
							if (feature.key === "focusModeEnabled") {
								const focusmodeSection = document.getElementById(
									"aml-focusmode-section",
								);
								const focusmodeNotice = document.getElementById(
									"aml-focusmode-disabled-notice",
								);
								if (newValue) {
									focusmodeSection.style.display = "block";
									focusmodeNotice.style.display = "none";
								} else {
									focusmodeSection.style.display = "none";
									focusmodeNotice.style.display = "block";
								}
							}
							if (feature.key === "autoExpandBenben") {
								const focusmodeSection =
									document.getElementById("aml-benben-section");
								const focusmodeNotice = document.getElementById(
									"aml-benben-disabled-notice",
								);
								if (newValue) {
									focusmodeSection.style.display = "block";
									focusmodeNotice.style.display = "none";
								} else {
									focusmodeSection.style.display = "none";
									focusmodeNotice.style.display = "block";
								}
							}
							if (feature.key === "problemColors") {
								const focusmodeSection = document.getElementById(
									"aml-problemcolors-section",
								);
								const focusmodeNotice = document.getElementById(
									"aml-problemcolors-disabled-notice",
								);
								if (newValue) {
									focusmodeSection.style.display = "block";
									focusmodeNotice.style.display = "none";
								} else {
									focusmodeSection.style.display = "none";
									focusmodeNotice.style.display = "block";
								}
							}
							if (feature.key === "aiProblemAnalysisEnabled") {
								const aiSection = document.getElementById(
									"aml-aiproblemanalysis-section",
								);
								const aiNotice = document.getElementById(
									"aml-aiproblemanalysis-disabled-notice",
								);
								if (newValue) {
									aiSection.style.display = "block";
									aiNotice.style.display = "none";
								} else {
									aiSection.style.display = "none";
									aiNotice.style.display = "block";
								}
							}
						};
					}
				});
				const aiApiUrlInput = document.getElementById("aml-ai-api-url");
				if (aiApiUrlInput) {
					aiApiUrlInput.oninput = (e) => {
						const newValue = e.target.value;
						saveAMLSetting("aiProblemAnalysisApiUrl", newValue);
						currentAMLSettings.aiProblemAnalysisApiUrl = newValue;
					};
				}
				const aiApiKeyInput = document.getElementById("aml-ai-api-key");
				if (aiApiKeyInput) {
					aiApiKeyInput.oninput = (e) => {
						const newValue = e.target.value;
						saveAMLSetting("aiProblemAnalysisApiKey", newValue);
						currentAMLSettings.aiProblemAnalysisApiKey = newValue;
					};
				}
				const aiModelInput = document.getElementById("aml-ai-model");
				if (aiModelInput) {
					aiModelInput.oninput = (e) => {
						const newValue = e.target.value;
						saveAMLSetting("aiProblemAnalysisModel", newValue);
						currentAMLSettings.aiProblemAnalysisModel = newValue;
					};
				}
				const colorIntervalInput = document.querySelector(
					"#aml-color-interval",
				);
				if (colorIntervalInput) {
					colorIntervalInput.oninput = (e) => {
						const newValue = parseInt(e.target.value) || 300;
						saveAMLSetting("colorUpdateInterval", newValue);
					};
				}
				const vscodePortInput = document.querySelector("#aml-vscode-port");
				if (vscodePortInput) {
					vscodePortInput.oninput = (e) => {
						const newValue = Math.min(
							Math.max(parseInt(e.target.value) || 1145, 1),
							65535,
						);
						saveAMLSetting("vscodePort", newValue);
						vscodePortInput.value = newValue;
					};
				}
				const discussLengthInput = document.querySelector(
					"#aml-discuss-length",
				);
				if (discussLengthInput) {
					discussLengthInput.oninput = (e) => {
						const newValue = Math.min(
							Math.max(parseInt(e.target.value) || 16, 4),
							20,
						);
						saveAMLSetting("discussListLength", newValue);
						discussLengthInput.value = newValue;
					};
				}
				const bgFoldThresholdInput = document.querySelector(
					"#aml-bgfold-threshold",
				);
				if (bgFoldThresholdInput) {
					bgFoldThresholdInput.oninput = (e) => {
						const newValue = Math.max(parseInt(e.target.value) || 0, 0);
						saveAMLSetting("problemBackgroundFoldThreshold", newValue);
						currentAMLSettings.problemBackgroundFoldThreshold = newValue;
						bgFoldThresholdInput.value = newValue;
						if (typeof window.__amlBgFoldUnfold === "function") {
							window.__amlBgFoldUnfold();
						}
						if (typeof window.__amlBgFoldRescan === "function") {
							window.__amlBgFoldRescan();
						}
					};
				}
				const benbenUidsInput = document.querySelector(
					"#aml-benben-blocked-uids",
				);
				if (benbenUidsInput) {
					benbenUidsInput.oninput = (e) => {
						const newValue = e.target.value
							.split(",")
							.map((uid) => uid.trim())
							.filter((uid) => uid !== "");
						saveAMLSetting("benbenBlockedUids", newValue);
					};
				}
				const slogenTimeFormatInput = document.querySelector(
					"#aml-slogen-time-format",
				);
				if (slogenTimeFormatInput) {
					slogenTimeFormatInput.oninput = (e) => {
						const newValue = e.target.value;
						saveAMLSetting("slogenTimeFormat", newValue);
					};
				}
				const defaultCodeContentInput = document.querySelector("#aml-defaultcode-content");
				const saveDefaultCodeBtn = document.querySelector("#aml-save-defaultcode-btn");
				if (defaultCodeContentInput && saveDefaultCodeBtn) {
					saveDefaultCodeBtn.onclick = () => {
						const newValue = defaultCodeContentInput.value;
						saveAMLSetting("defaultCodeContent", newValue);
						const statusDiv = document.getElementById("aml-defaultcode-status");
						statusDiv.textContent = "默认代码内容已保存！";
						statusDiv.style.color = "green";
						setTimeout(() => (statusDiv.textContent = ""), 2000);
					};
				}
				const memoContentInput = document.querySelector("#aml-memo-content");
				const saveMemoBtn = document.querySelector("#aml-save-memo-btn");
				if (memoContentInput && saveMemoBtn) {
					saveMemoBtn.onclick = () => {
						const newValue = memoContentInput.value;
						saveAMLSetting("memoContent", newValue);
						const statusDiv = document.getElementById("aml-memo-status");
						statusDiv.textContent = "备忘录内容已保存！";
						statusDiv.style.color = "green";
						setTimeout(() => (statusDiv.textContent = ""), 2000);
					};
				}
				if (currentAMLSettings.customStyleEnabled) injectCustomCSS();
				if (
					currentAMLSettings.customFontEnabled &&
					currentAMLSettings.customFontURL
				)
					loadCustomFont();
			}
			$(async function () {
				Date.prototype.pattern = function (format) {
					let date = {
						"y+": this.getYear(),
						"M+": this.getMonth() + 1,
						"d+": this.getDate(),
						"h+": this.getHours(),
						"m+": this.getMinutes(),
						"s+": this.getSeconds(),
						"q+": Math.floor((this.getMonth() + 3) / 3),
						"S+": this.getMilliseconds(),
					};
					if (/(y+)/i.test(format)) {
						format = format.replace(
							RegExp.$1,
							(this.getFullYear() + "").substr(4 - RegExp.$1.length),
						);
					}
					for (let k in date) {
						if (new RegExp("(" + k + ")").test(format)) {
							format = format.replace(
								RegExp.$1,
								RegExp.$1.length == 1
									? date[k]
									: ("00" + date[k]).substr(("" + date[k]).length),
							);
						}
					}
					return format;
				};
				let settings = localStorage.getItem("lsaw_settings");
				if (settings == undefined || settings == "undefined") settings = {};
				else settings = JSON.parse(settings);
				let majorSettings = [
					["lsawUserDisplay", true],
					["lsawProblemDisplay", true],
					["lsawDiscussDisplay", true],
					["lsawArticleDisplay", true],
					["lsawSelectListDisplay", false],
					["lsawProblemDisplayNumber", 50],
					["lsawListDisplayNumber", 50],
					["lsawArticleDisplayNumber", 12],
					["lsawLuoguMeCf", ""],
				];
				for (let i = 0; i < majorSettings.length; i++) {
					let key = majorSettings[i][0],
						val = majorSettings[i][1];
					if (settings[key] == undefined || typeof settings[key] != typeof val)
						settings[key] = val;
				}
				localStorage.setItem("lsaw_settings", JSON.stringify(settings));
				await initPanel();
				$("head").append(`
		<style>
		.welcomeContainer ::-webkit-scrollbar {
			width: 6px;
		}
		.welcomeLeft ::-webkit-scrollbar {
			width: 3px !important;
		}
		.welcomeContainer ::-webkit-scrollbar-track {
			background: rgba(0, 0, 0, 0.1) !important;
			border-radius: 3px !important;
		}
		.welcomeLeft ::-webkit-scrollbar-track {
			background: rgba(0, 0, 0, 0.1) !important;
			border-radius: 3px !important;
		}
		.welcomeLeft ::-webkit-scrollbar-thumb {
			background: #9c9 !important;
			border-radius: 3px !important;
		}
		.welcomeContainer ::-webkit-scrollbar-thumb {
			background: rgba(102, 126, 234, 0.6);
			border-radius: 3px;
		}
		.welcomeContainer {
			display: flex;
			gap: 15px;
			width: 100%;
			height: 100%;
			overflow: hidden;
			z-index: 1000;
		}
		.welcomeLeft {
			flex: 2;
			display: flex;
			flex-direction: column;
			overflow: hidden;
			padding: 10px;
			box-sizing: border-box;
			background: #fff;
			backdrop-filter: blur(3px);
			border-radius: 10px;
			border: 1px solid #888;
		}
		.welcomeRight {
			flex: 5;
			display: flex;
			flex-direction: column;
			overflow: hidden;
			box-sizing: border-box;
			background: #fff;
			backdrop-filter: blur(3px);
			border-radius: 10px;
			border: 1px solid #888;
			overflow-y: auto;
		}
		.welcomeTitle {
			font-size: 18px;
			font-weight: bold;
			margin-bottom: 10px;
			color: #ddd;
			text-align: center;
		}
		.welcomeContent {
			flex: 1;
			overflow-y: auto;
			color: #ccc;
			font-size: 14px;
			line-height: 1.5;
			padding-bottom: 10px;
			padding-right: 10px;
		}
		.welcomeContent ul,
		.welcomeContent ol {
			padding-left: 20px;
			margin: 5px 0;
		}
		.welcomeContent li {
			margin-bottom: 5px;
		}
		.welcomeItem {
			margin-bottom: 15px;
			padding-bottom: 10px;
			border-bottom: 1px solid #777;
		}
		.welcomeItem:last-child {
			border-bottom: none;
			margin-bottom: 0;
			padding-bottom: 0;
		}
		.eventYear {
			font-weight: bold;
			color: #bbb;
		}
		.eventTitle {
			color: #9c9;
		}
		.eventDescription {
			color: #aaa;
			font-size: 12px;
			margin-top: 5px;
			display: block;
		}
		.poetryContent {
			font-size: 18px;
			font-style: italic;
			text-align: center;
			margin-bottom: 10px;
			color: #e0e0e0;
		}
		.poetryOrigin {
			font-size: 14px;
			text-align: right;
			color: #aaa;
			margin-bottom: 10px;
		}
		.poetryOrigin a {
			color: #9c9;
			text-decoration: none;
		}
		.poetryOrigin a:hover {
			text-decoration: underline;
		}
		.poetryTranslation {
			font-size: 14px;
			color: #aaa;
			margin-top: 10px;
			padding-top: 10px;
			border-top: 1px solid #777;
		}
		.poetryTranslationTitle {
			font-weight: bold;
			color: #bbb;
			margin-bottom: 5px;
		}
		.poetryTranslationItem {
			margin-bottom: 5px;
		}
		.poetryTranslationItem:last-child {
			margin-bottom: 0;
		}
		#poetryContent {
			border-bottom: 1px solid #777;
		}
		#chajianinfo {
			margin-bottom: 10px;
			color: #1e1e1e;
			line-height: 1.8;
		}
		</style>
				`);
				$("body").append(`
		<style>
		.searchAnywhere {
			position: fixed;
			top: 0px;
			left: 0px;
			height: 100%;
			width: 100%;
			background-color: rgba(0, 0, 0, 0.8);
			z-index: 999;
			transition: 0.2s;
			color: white;
			font-family: LXGW Wenkai Screen;
		}
		.searchAnywhereMain {
			height: min(600px, 100% - 10px);
			width: min(750px, 100% - 10px);
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			display: flex;
			flex-direction: column;
		}
		.inputArea {
			display: block;
			width: 100%;
			height: 48px;
			color: #aaa;
			position: relative;
			transition: 0.2s;
			margin-bottom: 10px;
		}
		.inputArea>input {
			border-radius: 5px;
			border: 2px solid #aaa;
			height: 48px;
			width: 100%;
			font-size: 18px;
			color: #aaa;
			padding: 14px 24px;
			outline: 0;
			background: transparent;
			box-sizing: border-box;
		}
		.inputArea.onHover>input,
		.inputArea.onFocus>input {
			border: 2px solid white;
		}
		.inputArea.onHover,
		.inputArea.onFocus,
		.inputArea.withContent {
			color: white !important;
		}
		.inputArea.onHover>input,
		.inputArea.onFocus>input,
		.inputArea.withContent>input {
			color: white !important;
		}
		.inputArea.withIconLeft>input {
			padding-left: 42px;
		}
		.inputArea.withIconRight>input {
			padding-right: 42px;
		}
		.inputArea>div.iconLeft {
			height: 48px;
			width: 48px;
			position: absolute;
			display: grid;
			place-items: center;
			top: 0px;
			left: 0px;
		}
		.inputArea>div.iconRight {
			height: 48px;
			width: 48px;
			position: absolute;
			display: grid;
			place-items: center;
			top: 0px;
			right: 0px;
		}
		.inputArea>div.iconLeft>svg {
			width: 20px !important;
			height: 20px !important;
		}
		.inputArea>div.iconRight>svg {
			width: 20px !important;
			height: 20px !important;
		}
		.inputAreaSmall {
			display: block;
			width: 100%;
			height: 30px;
			color: #aaa;
			position: relative;
			transition: 0.2s;
		}
		.inputAreaSmall>input {
			border-radius: 5px;
			border: 2px solid #aaa;
			height: 30px;
			width: 100%;
			font-size: 18px;
			color: #aaa;
			padding: 5px 10px;
			outline: 0;
			background: transparent;
			box-sizing: border-box;
		}
		.inputAreaSmall.onHover>input,
		.inputAreaSmall.onFocus>input {
			border: 2px solid white;
		}
		.inputAreaSmall.onHover,
		.inputAreaSmall.onFocus,
		.inputAreaSmall.withContent {
			color: white !important;
		}
		.inputAreaSmall.onHover>input,
		.inputAreaSmall.onFocus>input,
		.inputAreaSmall.withContent>input {
			color: white !important;
		}
		.userPurple {
			color: #cf5bff;
			font-weight: bold;
		}
		.userRed {
			color: #e74c3c;
			font-weight: bold;
		}
		.userOrange {
			color: #e67e22;
			font-weight: bold;
		}
		.userYellow {
			color: #d9a71d;
			font-weight: bold;
		}
		.userGreen {
			color: #5eb95e;
			font-weight: bold;
		}
		.userGray {
			color: #aaa;
			font-weight: bold;
		}
		.userCheater {
			color: #d3961c;
			font-weight: bold;
		}
		.userBlue {
			color: #07a2f1;
			font-weight: bold;
		}
		.userGold {
			color: #f1c40f;
			font-weight: bold;
		}
		.badgePurple {
			background-color: #cf5bff;
		}
		.badgeRed {
			background-color: #e74c3c;
		}
		.badgeOrange {
			background-color: #e67e22;
		}
		.badgeCyan {
			background-color: rgb(19, 194, 194);
		}
		.badgeYellow {
			background-color: #d9a71d;
		}
		.badgeGreen {
			background-color: #5eb95e;
		}
		.badgeGray {
			background-color: #999;
		}
		.badgeCheater {
			background-color: #d3961c;
		}
		.badgeBlue {
			background-color: #07a2f1;
		}
		.badgeBlack {
			background-color: #0e1d69;
		}
		.badgeGold {
			background-color: #f1c40f;
		}
		.searchAnywhereContent {
			color: white;
			flex: 1;
			scrollbar-width: none;
			-ms-overflow-style: none;
			overflow-x: hidden;
			overflow-y: auto;
		}
		.searchAnywhereContent::-webkit-scrollbar {
			width: 0 !important;
		}
		.searchUserCard {
			background: #444;
			border-radius: 10px;
			display: flex;
			flex-direction: column;
			cursor: pointer;
			color: white;
			padding: 10px;
			line-height: 1;
			margin-bottom: 10px;
			border: 2px solid #888;
			box-sizing: border-box;
		}
		.searchCard.light {
			border: 2px solid white;
		}
		.searchUserCard>div {
			width: 100%;
		}
		.searchUserCardBody {
			display: flex;
			flex-direction: row;
		}
		.searchUserCardImg {
			height: 36px;
			width: 36px;
			border-radius: 50%;
			margin-right: 10px;
		}
		.searchUserCardInfo>span:first-child {
			font-size: 14px;
			margin-bottom: 3px;
			display: inline-block;
			color: #bbb;
		}
		.searchUserCardInfo>span:last-child {
			font-size: 20px;
		}
		.searchUserCardMedia {
			display: flex;
			flex-direction: row;
		}
		.searchUserCardMedia>div {
			margin-top: 5px;
			flex: 1;
			display: inline-block;
			height: 23px;
			verticle-align: center;
		}
		.searchUserCardMedia>div>div {
			padding: 4px;
			position: relative;
			display: inline-block;
			background: #777;
			margin-right: 15px;
		}
		.searchUserCardMedia>div>div:after {
			width: 10px;
			height: 100%;
			content: "";
			border: 5px;
			position: absolute;
			top: 0px;
			left: 100%;
			clip-path: polygon(0 0, 100% 50%, 0 100%);
			background-color: inherit;
		}
		.userBadgeInfo {
			font-size: 14px;
			padding: 2px 5px;
			border-radius: 5px;
			color: white;
			font-weight: bold;
			margin: 0px 3px;
			display: inline-block;
		}
		.searchProblemCard {
			background: #444;
			border-radius: 10px;
			display: flex;
			flex-direction: column;
			cursor: pointer;
			color: white;
			padding: 10px;
			line-height: 1;
			margin-bottom: 10px;
			border: 2px solid #888;
			box-sizing: border-box;
		}
		.searchProblemCard>div {
			width: 100%;
			display: flex;
			flex-direction: row;
		}
		.searchProblemCard>div:last-child {
			margin-top: 5px;
		}
		.searchProblemCardTag {
			margin-right: 12px;
			display: inline-flex;
			flex-direction: row;
			line-height: 24px;
			height: 24px;
			overflow: hidden;
		}
		.searchProblemCardTag>div {
			padding: 2px;
			position: relative;
			display: inline-block;
			margin-right: 5px;
		}
		.searchListCardTag {
			margin-right: 12px;
			display: inline-flex;
			flex-direction: row;
			line-height: 24px;
			height: 24px;
			overflow: hidden;
		}
		.searchListCardTag>div {
			padding: 2px;
			position: relative;
			display: inline-block;
			margin-right: 5px;
		}
		.searchListCardTag svg,
		.searchProblemCardTag svg {
			height: 20px !important;
			width: 20px !important;
		}
		.problemTagInfo {
			font-size: 16px;
			padding: 4px 7px;
			border-radius: 5px;
			color: white;
			display: inline-block;
		}
		.searchProblemCardBody>div:first-child {
			margin-right: 5px;
		}
		.searchListCard {
			background: #444;
			border-radius: 10px;
			display: flex;
			flex-direction: column;
			cursor: pointer;
			color: white;
			padding: 10px;
			line-height: 1;
			margin-bottom: 10px;
			border: 2px solid #888;
			box-sizing: border-box;
			position: relative;
		}
		.searchListCard>div {
			width: 100%;
			display: flex;
			flex-direction: row;
		}
		.searchListCardBody>div:first-child {
			margin-right: 5px;
		}
		.searchListCardBody {
			margin-bottom: 5px;
		}
		.searchAnywhereSettings {
			position: fixed;
			top: 0px;
			left: 0px;
			height: 100%;
			width: 100%;
			background-color: rgba(0, 0, 0, 0.8);
			z-index: 1000;
			transition: 0.2s;
			color: white;
		}
		.searchAnywhereSettingsMain {
			height: min(300px, 100% - 10px);
			width: min(450px, 100% - 10px);
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			display: flex;
			flex-direction: column;
		}
		.searchAnywhereSettingsContent {
			flex: 1;
			scrollbar-width: none;
			-ms-overflow-style: none;
			overflow-x: hidden;
			overflow-y: auto;
		}
		.searchAnywhereSettingsBag {
			margin-bottom: 8px;
			user-select: none;
			font-size: 20px;
			position: relative;
			line-height: 30px;
		}
		.searchAnywhereClicky {
			position: relative;
			height: 30px;
			width: 30px;
		}
		.searchAnywhereClicky div {
			transition: 0.2s;
			position: absolute;
			top: 0px;
			left: 0px;
			cursor: pointer;
		}
		.searchAnywhereClicky div svg {
			height: 30px;
			width: 30px;
		}
		.searchAnywhereClicky[flag=false] .falseBlock {
			opacity: 1;
		}
		.searchAnywhereClicky[flag=true] .falseBlock {
			opacity: 0;
		}
		.searchAnywhereClicky[flag=true] .trueBlock {
			opacity: 1;
		}
		.searchAnywhereClicky[flag=false] .trueBlock {
			opacity: 0;
		}
		.searchAnywhereSettingsContent::-webkit-scrollbar {
			width: 0 !important;
		}
		.searchAnywhereCloseSettings {
			display: inline-grid;
			place-items: center;
			width: 32px;
			height: 32px;
			cursor: pointer;
			border-radius: 50%;
			background: white;
		}
		.searchAnywhereCloseSettings:hover {
			background: #aaa;
		}
		.searchAnywhereEntrance {
			z-index: 1001;
			background: white;
			display: grid;
			place-items: center;
			width: 50px;
			height: 50px;
			position: fixed;
			right: 20px;
			bottom: 30px;
			transition: 0.2s;
			border-radius: 5px;
			cursor: pointer;
		}
		.searchAnywhereEntrance:hover {
			background: #ccc;
		}
		.searchAnywhereEntrance svg {
			height: 30px;
			width: 30px;
		}
		.searchCard.light,
		.searchCard {
			color: white !important;
		}
		.searchAnywhereContent>div>div>a:hover {
			color: #83c4ef;
		}
		.aml-notification-drawer {
			position: fixed;
			top: 0; right: -350px;
			width: 350px; height: 100%;
			background: #fff;
			box-shadow: -2px 0 10px rgba(0,0,0,0.1);
			z-index: 1001;
			transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
			display: flex; flex-direction: column;
			border-left: 1px solid #e2e8f0;
		}
		.aml-notification-drawer.open { right: 0; }
		.aml-notification-header {
			padding: 15px; border-bottom: 1px solid #e2e8f0;
			display: flex; justify-content: space-between; align-items: center;
			background: #f8fafc;
		}
		.aml-notification-header h5 { margin: 0; color: #1e293b; font-size: 16px; }
		.aml-notification-list {
			flex: 1;
			overflow-y: auto;
			padding: 10px;
		}
		.aml-notification-modal:not(.show) {
			pointer-events: none !important;
		}
		.aml-notification-item {
			padding: 12px; border-bottom: 1px solid #f1f5f9;
			cursor: pointer; transition: background 0.2s;
			border-radius: 6px; margin-bottom: 5px;
		}
		.aml-notification-item:hover { background: #f8fafc; }
		.aml-notification-item.unread {
			background: #eff6ff; border-left: 3px solid #6366f1;
		}
		.aml-notif-title { font-weight: 600; color: #1e293b; font-size: 14px; margin-bottom: 4px; }
		.aml-notif-time { font-size: 12px; color: #94a3b8; }
		.aml-notification-modal {
			position: fixed; top: 0; left: 0; width: 100%; height: 100%;
			background: rgba(0,0,0,0.5);
			z-index: 1002;
			display: flex; justify-content: center; align-items: center;
			opacity: 0; transition: opacity 0.3s;
		}
		.aml-notification-modal.show { opacity: 1; }
		.aml-modal-content {
			background: #fff; width: 90%; max-width: 600px;
			border-radius: 12px; overflow: hidden;
			box-shadow: 0 10px 25px rgba(0,0,0,0.2);
			transform: translateY(20px); transition: transform 0.3s;
			max-height: 85%; display: flex; flex-direction: column;
		}
		.aml-notification-modal.show .aml-modal-content { transform: translateY(0); }
		.aml-modal-header {
			padding: 15px 20px; border-bottom: 1px solid #e2e8f0;
			display: flex; justify-content: space-between; align-items: center;
		}
		.aml-modal-header h4 { margin: 0; color: #1e293b; }
		.aml-modal-body {
			padding: 20px; overflow-y: auto;
			font-family: LXGW Wenkai Screen, sans-serif;
			line-height: 1.6; color: #334155;
		}
		.aml-modal-footer {
			padding: 10px 20px; border-top: 1px solid #e2e8f0;
			background: #f8fafc; text-align: right;
		}
		</style>
		<div class='searchAnywhere' style="opacity: 0; display: none;">
		<div class='searchAnywhereMain'>
			<div class='inputArea withIconLeft withIconRight searchAnywhereMainInput'>
			<input spellcheck="false" placeholder="Search AnyWhere" />
			<div class="iconLeft"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="svg-inline--fa fa-search fa-w-24">
				<path fill="currentColor"
					d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"
					class=""></path>
				</svg></div>
			<div class="iconRight"><svg style="cursor: pointer" class="searchAnywhereSettingsLink" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true"
				role="img">
				<path fill="currentColor"
					d="M495.9 166.6C499.2 175.2 496.4 184.9 489.6 191.2L446.3 230.6C447.4 238.9 448 247.4 448 256C448 264.6 447.4 273.1 446.3 281.4L489.6 320.8C496.4 327.1 499.2 336.8 495.9 345.4C491.5 357.3 486.2 368.8 480.2 379.7L475.5 387.8C468.9 398.8 461.5 409.2 453.4 419.1C447.4 426.2 437.7 428.7 428.9 425.9L373.2 408.1C359.8 418.4 344.1 427 329.2 433.6L316.7 490.7C314.7 499.7 307.7 506.1 298.5 508.5C284.7 510.8 270.5 512 255.1 512C241.5 512 227.3 510.8 213.5 508.5C204.3 506.1 197.3 499.7 195.3 490.7L182.8 433.6C167 427 152.2 418.4 138.8 408.1L83.14 425.9C74.3 428.7 64.55 426.2 58.63 419.1C50.52 409.2 43.12 398.8 36.52 387.8L31.84 379.7C25.77 368.8 20.49 357.3 16.06 345.4C12.82 336.8 15.55 327.1 22.41 320.8L65.67 281.4C64.57 273.1 64 264.6 64 256C64 247.4 64.57 238.9 65.67 230.6L22.41 191.2C15.55 184.9 12.82 175.3 16.06 166.6C20.49 154.7 25.78 143.2 31.84 132.3L36.51 124.2C43.12 113.2 50.52 102.8 58.63 92.95C64.55 85.8 74.3 83.32 83.14 86.14L138.8 103.9C152.2 93.56 167 84.96 182.8 78.43L195.3 21.33C197.3 12.25 204.3 5.04 213.5 3.51C227.3 1.201 241.5 0 256 0C270.5 0 284.7 1.201 298.5 3.51C307.7 5.04 314.7 12.25 316.7 21.33L329.2 78.43C344.1 84.96 359.8 93.56 373.2 103.9L428.9 86.14C437.7 83.32 447.4 85.8 453.4 92.95C461.5 102.8 468.9 113.2 475.5 124.2L480.2 132.3C486.2 143.2 491.5 154.7 495.9 166.6V166.6zM256 336C300.2 336 336 300.2 336 255.1C336 211.8 300.2 175.1 256 175.1C211.8 175.1 176 211.8 176 255.1C176 300.2 211.8 336 256 336z" />
				</svg></div>
			</div>
			<div class='searchAnywhereContent'>${my_info}
			</div>
		</div>
		</div>
		<div class='searchAnywhereSettings' style="opacity: 0; display: none;">
		<div class='searchAnywhereSettingsMain'>
			<div class="searchAnywhereSettingsContent">
			<div>
				<div class="searchAnywhereSettingsBag" for="lsawUserDisplay"> 显示用户 <div style="float: right" class="searchAnywhereClicky" flag="${settings.lsawUserDisplay}">
					<div class="falseBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor" d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM384 80H64C55.16 80 48 87.16 48 96V416C48 424.8 55.16 432 64 432H384C392.8 432 400 424.8 400 416V96C400 87.16 392.8 80 384 80z" />
					</svg>
					</div>
					<div class="trueBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor"
						d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM339.8 211.8C350.7 200.9 350.7 183.1 339.8 172.2C328.9 161.3 311.1 161.3 300.2 172.2L192 280.4L147.8 236.2C136.9 225.3 119.1 225.3 108.2 236.2C97.27 247.1 97.27 264.9 108.2 275.8L172.2 339.8C183.1 350.7 200.9 350.7 211.8 339.8L339.8 211.8z" />
					</svg>
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawProblemDisplay"> 显示题目 <div style="float: right" class="searchAnywhereClicky" flag="${settings.lsawProblemDisplay}">
					<div class="falseBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor" d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM384 80H64C55.16 80 48 87.16 48 96V416C48 424.8 55.16 432 64 432H384C392.8 432 400 424.8 400 416V96C400 87.16 392.8 80 384 80z" />
					</svg>
					</div>
					<div class="trueBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor"
						d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM339.8 211.8C350.7 200.9 350.7 183.1 339.8 172.2C328.9 161.3 311.1 161.3 300.2 172.2L192 280.4L147.8 236.2C136.9 225.3 119.1 225.3 108.2 236.2C97.27 247.1 97.27 264.9 108.2 275.8L172.2 339.8C183.1 350.7 200.9 350.7 211.8 339.8L339.8 211.8z" />
					</svg>
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawDiscussDisplay"> 显示讨论 <div style="float: right" class="searchAnywhereClicky" flag="${settings.lsawDiscussDisplay}">
					<div class="falseBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor" d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM384 80H64C55.16 80 48 87.16 48 96V416C48 424.8 55.16 432 64 432H384C392.8 432 400 424.8 400 416V96C400 87.16 392.8 80 384 80z" />
					</svg>
					</div>
					<div class="trueBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor"
						d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM339.8 211.8C350.7 200.9 350.7 183.1 339.8 172.2C328.9 161.3 311.1 161.3 300.2 172.2L192 280.4L147.8 236.2C136.9 225.3 119.1 225.3 108.2 236.2C97.27 247.1 97.27 264.9 108.2 275.8L172.2 339.8C183.1 350.7 200.9 350.7 211.8 339.8L339.8 211.8z" />
					</svg>
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawSelectListDisplay"> 显示用户题单 <div style="float: right" class="searchAnywhereClicky" flag="${settings.lsawSelectListDisplay}">
					<div class="falseBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor" d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM384 80H64C55.16 80 48 87.16 48 96V416C48 424.8 55.16 432 64 432H384C392.8 432 400 424.8 400 416V96C400 87.16 392.8 80 384 80z" />
					</svg>
					</div>
					<div class="trueBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor"
						d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM339.8 211.8C350.7 200.9 350.7 183.1 339.8 172.2C328.9 161.3 311.1 161.3 300.2 172.2L192 280.4L147.8 236.2C136.9 225.3 119.1 225.3 108.2 236.2C97.27 247.1 97.27 264.9 108.2 275.8L172.2 339.8C183.1 350.7 200.9 350.7 211.8 339.8L339.8 211.8z" />
					</svg>
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawArticleDisplay"> 显示专栏 <div style="float: right" class="searchAnywhereClicky" flag="${settings.lsawArticleDisplay}">
					<div class="falseBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor" d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM384 80H64C55.16 80 48 87.16 48 96V416C48 424.8 55.16 432 64 432H384C392.8 432 400 424.8 400 416V96C400 87.16 392.8 80 384 80z" />
					</svg>
					</div>
					<div class="trueBlock">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
						<path fill="currentColor"
						d="M384 32C419.3 32 448 60.65 448 96V416C448 451.3 419.3 480 384 480H64C28.65 480 0 451.3 0 416V96C0 60.65 28.65 32 64 32H384zM339.8 211.8C350.7 200.9 350.7 183.1 339.8 172.2C328.9 161.3 311.1 161.3 300.2 172.2L192 280.4L147.8 236.2C136.9 225.3 119.1 225.3 108.2 236.2C97.27 247.1 97.27 264.9 108.2 275.8L172.2 339.8C183.1 350.7 200.9 350.7 211.8 339.8L339.8 211.8z" />
					</svg>
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawProblemDisplayNumber"> 题目展示数量 <div style="float: right; width: 150px">
					<div class="inputAreaSmall withContent">
					<input type="number" min="1" max="50" value="${settings.lsawProblemDisplayNumber}" class="withContent" />
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawListDisplayNumber"> 题单展示数量 <div style="float: right; width: 150px">
					<div class="inputAreaSmall withContent">
					<input type="number" min="1" max="50" value="${settings.lsawListDisplayNumber}" class="withContent" />
					</div>
				</div>
				</div>
				<div class="searchAnywhereSettingsBag" for="lsawArticleDisplayNumber"> 文章展示数量 <div style="float: right; width: 150px">
					<div class="inputAreaSmall withContent">
					<input type="number" min="1" max="12" value="${settings.lsawArticleDisplayNumber}" class="withContent" />
					</div>
				</div>
				</div>
				<style>
				.inputAreaSmall > input[disabled]::placeholder {
				color: #ccc;
				}
				</style>
				<div class="searchAnywhereSettingsBag" for="lsawLuoguMeCf"> 洛谷保存站的 CF Cookie <div style="float: right; width: 150px">
					<div class="inputAreaSmall withContent">
					<input type="text" value="${settings.lsawLuoguMeCf}" class="withContent"  />
					</div>
				</div>
				</div>
			</div>
			</div>
			<div style="margin-top: 10px; text-align: center; width: 100%;">
			<div class="searchAnywhereCloseSettings">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512" class="icon svg-inline--fa fa-times fa-w-11"  style="transform: scale(1.2); width: 16px; height: 16px; color: rgb(231, 76, 60);">
				<path fill="currentColor"
					d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"
					class=""></path>
				</svg>
			</div>
			</div>
		</div>
		</div>
		<div class="searchAnywhereEntrance">
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
			<path fill="black"
			d="M236 176c0 15.46-12.54 28-28 28S180 191.5 180 176S192.5 148 208 148S236 160.5 236 176zM500.3 500.3c-15.62 15.62-40.95 15.62-56.57 0l-119.7-119.7c-40.41 27.22-90.9 40.65-144.7 33.46c-91.55-12.23-166-87.28-177.6-178.9c-17.24-136.2 97.29-250.7 233.4-233.4c91.64 11.6 166.7 86.07 178.9 177.6c7.19 53.8-6.236 104.3-33.46 144.7l119.7 119.7C515.9 459.3 515.9 484.7 500.3 500.3zM294.1 182.2C294.1 134.5 255.6 96 207.1 96C160.4 96 121.9 134.5 121.9 182.2c0 38.35 56.29 108.5 77.87 134C201.8 318.5 204.7 320 207.1 320c3.207 0 6.26-1.459 8.303-3.791C237.8 290.7 294.1 220.5 294.1 182.2z" />
		</svg>
		</div>
			`);
				setTimeout(() => {
					getNotification();
					console.debug(getuid());
					getusernameandset(getuid());
					fetchHomeData();
					qwq();
				});
				$(".inputArea > input").focus(function () {
					$(this).parent().addClass("onFocus");
				});
				$(".inputArea > input").blur(function () {
					$(this).parent().removeClass("onFocus");
					if ($(this).val().length != 0)
						$(this).parent().addClass("withContent");
					else $(this).parent().removeClass("withContent");
				});
				$(".inputArea").mouseenter(function () {
					$(this).addClass("onHover");
				});
				$(".inputArea").mouseleave(function () {
					$(this).removeClass("onHover");
				});
				$(".inputAreaSmall > input").focus(function () {
					$(this).parent().addClass("onFocus");
				});
				$(".inputAreaSmall > input").blur(function () {
					$(this).parent().removeClass("onFocus");
					if ($(this).val().length != 0)
						$(this).parent().addClass("withContent");
					else $(this).parent().removeClass("withContent");
				});
				$(".searchAnywhereSettings").on(
					"click keydown keypress input",
					function (e) {
						e.stopPropagation();
					},
				);
				$(".searchAnywhereSettings input")
					.on("focus", function () {
						$(this).parent().addClass("onFocus");
					})
					.on("blur", function () {
						$(this).parent().removeClass("onFocus");
					});
				$(".inputAreaSmall").mouseenter(function () {
					$(this).addClass("onHover");
				});
				$(".inputAreaSmall").mouseleave(function () {
					$(this).removeClass("onHover");
				});
				$(".searchAnywhereClicky").click(function () {
					let a = $(this).attr("flag");
					if (a == "false") {
						a = true;
						$(this).attr("flag", a);
					} else {
						a = false;
						$(this).attr("flag", a);
					}
					let settingsName = $(this).parent().attr("for");
					settings[settingsName] = a;
					localStorage.setItem("lsaw_settings", JSON.stringify(settings));
				});
				$(".inputAreaSmall input").change(function () {
					let a = Number($(this).val()) || $(this).val();
					let settingsName = $(this).parent().parent().parent().attr("for");
					let minVal = Number($(this).attr("min")) || null;
					let maxVal = Number($(this).attr("max")) || null;
					if (minVal != null && a < minVal) {
						a = minVal;
						$(this).val(a);
					}
					if (maxVal != null && a > maxVal) {
						a = maxVal;
						$(this).val(a);
					}
					settings[settingsName] = a;
					localStorage.setItem("lsaw_settings", JSON.stringify(settings));
				});
				$(".searchAnywhereCloseSettings").click(function () {
					$(".searchAnywhereSettings").css("opacity", "0");
					setTimeout(() => {
						$(".searchAnywhereSettings").css("display", "none");
					}, 200);
				});
				$(".searchAnywhereSettingsLink").click(function () {
					$(".searchAnywhereSettings").css("display", "block");
					setTimeout(() => {
						$(".searchAnywhereSettings").css("opacity", "1");
					}, 20);
				});
				const getColorFromPercent = (x, opa) => {
					let r = 0,
						g = 0,
						b = 0;
					let rr = 231,
						gg = 76,
						bb = 60;
					let rrr = 82,
						ggg = 196,
						bbb = 26;
					r = rr + (rrr - rr) * x;
					g = gg + (ggg - gg) * x;
					b = bb + (bbb - bb) * x;
					r += (60 - r) * (1 - opa);
					g += (60 - g) * (1 - opa);
					b += (60 - b) * (1 - opa);
					r = Math.floor(r);
					g = Math.floor(g);
					b = Math.floor(b);
					return `rgb(${r}, ${g}, ${b})`;
				};
				const problemColors = [
					"Gray",
					"Red",
					"Orange",
					"Yellow",
					"Green",
					"Cyan",
					"Blue",
					"Purple",
					"Black",
				];
				const problemNames = [
					"暂无评定",
					"入门",
					"普及−",
					"普及",
					"普及+/提高−",
					"提高",
					"提高+/省选−",
					"省选/NOI−",
					"NOI/NOI+/CTS",
				];
				let searchTimeout = null;
				let currentHoverCard = undefined;
				const changeHoverCard = (x, scroll = true, align = false) => {
					$(".searchCard.light").removeClass("light");
					if (x != undefined && scroll)
						$(".searchAnywhereMainInput > input").blur();
					if (x != undefined) {
						x.addClass("light").focus(align);
						if (scroll) {
							let heg = x[0].offsetTop;
							let prr = x.parent().parent();
							let scr = prr.scrollTop();
							let r = heg - x.outerHeight() + 5,
								l = r - prr.outerHeight() + x.outerHeight() + 10;
							scr = Math.max(l, Math.min(r, scr));
							prr.scrollTop(scr);
						}
					}
					if (scroll) {
						$(".searchCard").unbind("mouseenter").unbind("mouseleave");
						$(document).mousemove(() => {
							$(document).unbind("mousemove");
							$(".searchCard")
								.unbind("mouseenter")
								.unbind("mouseleave")
								.hover(
									function () {
										changeHoverCard($(this), false);
									},
									function () {
										changeHoverCard(undefined, false);
									},
								);
						});
					}
					currentHoverCard = x;
				};
				const searchInfo = () => {
					searchTimeout = null;
					let info = $(".inputArea > input").val();
					info = $.trim(info);
					const currentSearchInfo = info;
					if (info == "") {
						$(".searchAnywhereContent").html(my_info);
						setTimeout(() => {
							getNotification();
							console.debug(getuid());
							getusernameandset(getuid());
							fetchHomeData();
							qwq();
						});
						return;
					}
					$(".searchAnywhereContent").html(
						`<div><div style='text-align: center; margin-bottom: 10px; width: 100%; font-size: 20px;'>加载中……</div></div>`,
					);
					$(".searchAnywhereContent > div")
						.unbind("click")
						.click((event) => {
							event.stopPropagation();
						});
					let userHtml = "";
					let problemHtml = "";
					let officialHtml = "";
					let selectHtml = "";
					let articleHtml = "";
					let finishWorks = 0;
					let networkError = false;
					let workCnt =
						(settings.lsawUserDisplay != false) +
						(settings.lsawProblemDisplay != false) +
						(settings.lsawSelectListDisplay != false);
					const finishWork = () => {
						const currentInputValue = $.trim($(".inputArea > input").val());
						if (currentInputValue !== currentSearchInfo) {
							return;
						}
						++finishWorks;
						if (networkError)
							$(".searchAnywhereContent").html(
								`<div><div style='text-align: center; margin-bottom: 10px; width: 100%; font-size: 20px;'>网络错误</div></div>`,
							);
						else if (
							userHtml == "" &&
							problemHtml == "" &&
							officialHtml == "" &&
							selectHtml == "" &&
							articleHtml == ""
						)
							$(".searchAnywhereContent").html(
								`<div><div style='text-align: center; margin-bottom: 10px; width: 100%; font-size: 20px;'>未搜索到相关内容</div></div>`,
							);
						else {
							changeHoverCard(undefined, false);
							$(".searchAnywhereContent").html(
								`<div>` +
								userHtml +
								problemHtml +
								articleHtml +
								officialHtml +
								selectHtml +
								`</div>`,
							);
							$(".searchAnywhereContent > div")
								.unbind("click")
								.click((event) => {
									event.stopPropagation();
								});
							$(".searchCard")
								.unbind("mouseenter")
								.unbind("mouseleave")
								.hover(
									function () {
										changeHoverCard($(this), false);
									},
									function () {
										changeHoverCard(undefined, false);
									},
								);
						}
					};
					const getProblemStatus = (x, y) => {
						if (!x && !y)
							return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="icon svg-inline--fa fa-minus fa-w-14" style="width: 16px; height: 16px; color: #aaa"><path fill="currentColor" d="M416 208H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z" class=""></path></svg>`;
						if (!y)
							return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512" class="icon svg-inline--fa fa-times fa-w-11" style="transform: scale(1.2); width: 16px; height: 16px; color: rgb(231, 76, 60);"><path fill="currentColor" d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" class=""></path></svg>`;
						return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon svg-inline--fa fa-check fa-w-16" style="width: 16px; height: 16px; color: rgb(82, 196, 26);"><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" class=""></path></svg>`;
					};
					const getCCFLevel = (x) => {
						if (x == null || x < 3) return "";
						let color = "";
						if (x <= 5) color = "#5eb95e";
						else if (x <= 7) color = "#07a2f1";
						else color = "#f1c40f";
						return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" style="margin: 0px 3px;" fill="${color}" style="margin-bottom: -3px;"><path d="M16 8C16 6.84375 15.25 5.84375 14.1875 5.4375C14.6562 4.4375 14.4688 3.1875 13.6562 2.34375C12.8125 1.53125 11.5625 1.34375 10.5625 1.8125C10.1562 0.75 9.15625 0 8 0C6.8125 0 5.8125 0.75 5.40625 1.8125C4.40625 1.34375 3.15625 1.53125 2.34375 2.34375C1.5 3.1875 1.3125 4.4375 1.78125 5.4375C0.71875 5.84375 0 6.84375 0 8C0 9.1875 0.71875 10.1875 1.78125 10.5938C1.3125 11.5938 1.5 12.8438 2.34375 13.6562C3.15625 14.5 4.40625 14.6875 5.40625 14.2188C5.8125 15.2812 6.8125 16 8 16C9.15625 16 10.1562 15.2812 10.5625 14.2188C11.5938 14.6875 12.8125 14.5 13.6562 13.6562C14.4688 12.8438 14.6562 11.5938 14.1875 10.5938C15.25 10.1875 16 9.1875 16 8ZM11.4688 6.625L7.375 10.6875C7.21875 10.8438 7 10.8125 6.875 10.6875L4.5 8.3125C4.375 8.1875 4.375 7.96875 4.5 7.8125L5.3125 7C5.46875 6.875 5.6875 6.875 5.8125 7.03125L7.125 8.34375L10.1562 5.34375C10.3125 5.1875 10.5312 5.1875 10.6562 5.34375L11.4688 6.15625C11.5938 6.28125 11.5938 6.5 11.4688 6.625Z"></path></svg>`;
					};
					if (settings.lsawUserDisplay != false)
						GM_xmlhttpRequest({
							method: "GET",
							url: `https://www.luogu.com.cn/api/user/search?keyword=${info}`,
							withCredentials: true,
							onload: function (response) {
								let json;
								try {
									json = JSON.parse(response.responseText);
								} catch (e) {
									networkError = true;
									finishWork();
									return;
								}
								json = json.users;
								if (json.length != 0 && json[0] != null) {
									userHtml = `
							<div style='text-align: left; margin-bottom: 10px; width: 100%; font-size: 18px; font-weight: bold'>用户</div>
						`;
									json.forEach((item) => {
										if (item == null) return;
										if (item.color == "Cheater") item.badge = "作弊者";
										userHtml += `
								<a class="searchCard searchUserCard" href='https://www.luogu.com.cn/user/${item.uid}'>
								<div class="searchUserCardBody">
									<div class="searchUserCardImg" style="background: url(https://cdn.luogu.com.cn/upload/usericon/${item.uid}.png); background-size: 36px 36px;"></div>
									<div class="searchUserCardInfo"><span>UID ${item.uid}</span><br/><div style='display: flex; flex-direction: row'><span class="user${item.color}" style="line-height: 20px">${item.name}</span>${getCCFLevel(item.ccfLevel)}${item.badge != null && item.badge != "" ? `<div class='userBadgeInfo badge${item.color}'>${item.badge}</div>` : ""}</div></div>
								</div>
							</a>`;
									});
								}
								finishWork();
							},
							onerror: function () {
								networkError = true;
								finishWork();
							},
						});
					if (settings.lsawProblemDisplay != false)
						GM_xmlhttpRequest({
							method: "GET",
							url: `https://www.luogu.com.cn/problem/list?keyword=${info}&page=1&type=P|B|CF|SP|AT|UVA`,
							withCredentials: true,
							headers: {
								"x-luogu-type": "content-only",
								Accept: "application/json, text/plain, */*",
								"x-lentille-request": "content-only",
								"x-aml-skip-intercept": "true",
							},
							onload: function (response) {
								let json;
								try {
									json = JSON.parse(response.responseText);
									console.debug(json);
								} catch (e) {
									networkError = true;
									finishWork();
									return;
								}
								if (json.status != 200) {
									finishWork();
									return;
								}
								json = json.data.problems;
								if (json.count != 0) {
									problemHtml = `
								<div style='text-align: left; margin-bottom: 10px; width: 100%; font-size: 18px; font-weight: bold'>题目<a href="https://www.luogu.com.cn/problem/list?keyword=${info}&page=1&type=P%7CB%7CCF%7CSP%7CAT%7CUVA" style="cursor: pointer; float: right; font-weight: normal !important" class="searchShowProblems">查看所有 ${json.count} 道题目</a></div>
							`;
									for (
										let i = 0;
										i < json.result.length &&
										i < settings.lsawProblemDisplayNumber;
										i++
									) {
										let item = json.result[i];
										problemHtml += `
									<a class="searchCard searchProblemCard" href='https://www.luogu.com.cn/problem/${item.pid}'>
										<div class="searchProblemCardBody">
											<div>${getProblemStatus(item.submitted, item.accepted)}</div>
											<div>${item.name}</div>
										</div>
										<div>
											<div class='searchProblemCardTag'><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="svg-inline--fa fa-book fa-w-14"><path fill="currentColor" d="M448 360V24c0-13.3-10.7-24-24-24H96C43 0 0 43 0 96v320c0 53 43 96 96 96h328c13.3 0 24-10.7 24-24v-16c0-7.5-3.5-14.3-8.9-18.7-4.2-15.4-4.2-59.3 0-74.7 5.4-4.3 8.9-11.1 8.9-18.6zM128 134c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm0 64c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm253.4 250H96c-17.7 0-32-14.3-32-32 0-17.6 14.4-32 32-32h285.4c-1.9 17.1-1.9 46.9 0 64z" class=""></path></svg></div>${item.pid}</div>
											<div class='searchProblemCardTag'><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 544 512" class="svg-inline--fa fa-chart-pie fa-w-17"><path fill="currentColor" d="M527.79 288H290.5l158.03 158.03c6.04 6.04 15.98 6.53 22.19.68 38.7-36.46 65.32-85.61 73.13-140.86 1.34-9.46-6.51-17.85-16.06-17.85zm-15.83-64.8C503.72 103.74 408.26 8.28 288.8.04 279.68-.59 272 7.1 272 16.24V240h223.77c9.14 0 16.82-7.68 16.19-16.8zM224 288V50.71c0-9.55-8.39-17.4-17.84-16.06C86.99 51.49-4.1 155.6.14 280.37 4.5 408.51 114.83 513.59 243.03 511.98c50.4-.63 96.97-16.87 135.26-44.03 7.9-5.6 8.42-17.23 1.57-24.08L224 288z" class=""></path></svg></div>${item.totalSubmit}</div>
											<div class='searchProblemCardTag'><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="icon svg-inline--fa fa-check fa-w-16" style="width: 16px; height: 16px; color: rgb(82, 196, 26);"><path fill="currentColor" d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" class=""></path></svg></div>${item.totalAccepted}</div>
											<div style='flex: 1; text-align: right'>
												<div class="problemTagInfo badge${problemColors[item.difficulty]}">${problemNames[item.difficulty]}</div>
											</div>
										</div>
									</a>
								`;
									}
								}
								finishWork();
							},
							onerror: function () {
								networkError = true;
								finishWork();
							},
						});
					if (settings.lsawSelectListDisplay != false)
						GM_xmlhttpRequest({
							method: "GET",
							url: `https://www.luogu.com.cn/training/list?keyword=${info}&page=1&type=select`,
							withCredentials: true,
							headers: {
								"x-luogu-type": "content-only",
								"x-lentille-request": "content-only",
								"x-aml-skip-intercept": "true",
							},
							onload: function (response) {
								let json;
								try {
									json = JSON.parse(response.responseText);
								} catch (e) {
									networkError = true;
									finishWork();
									return;
								}
								if (json.code != 200) {
									finishWork();
									return;
								}
								json = json.data;
								if (json.trainings.result.length != 0) {
									selectHtml = `<div style='text-align: left; margin-bottom: 10px; width: 100%; font-size: 18px; font-weight: bold'>用户题单<a href="https://www.luogu.com.cn/training/list?keyword=${info}&page=1&type=select" style="cursor: pointer; float: right; font-weight: normal !important" class="searchShowProblems">查看所有 ${json.trainings.count} 份题单</a></div>`;
									for (
										let i = 0;
										i < json.trainings.result.length &&
										i < settings.lsawListDisplayNumber;
										i++
									) {
										let item = json.trainings.result[i];
										if (item.provider.color == "Cheater")
											item.provider.badge = "作弊者";
										selectHtml += `
									<a class="searchCard searchListCard" href='https://www.luogu.com.cn/training/${item.id}'>
										<div class="searchListCardBody">
											<div>#${item.id}</div>
											<div>${item.name}</div>
										</div>
										<div>
											<div class='searchListCardTag'><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="svg-inline--fa fa-book fa-w-14"><path fill="currentColor" d="M448 360V24c0-13.3-10.7-24-24-24H96C43 0 0 43 0 96v320c0 53 43 96 96 96h328c13.3 0 24-10.7 24-24v-16c0-7.5-3.5-14.3-8.9-18.7-4.2-15.4-4.2-59.3 0-74.7 5.4-4.3 8.9-11.1 8.9-18.6zM128 134c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm0 64c0-3.3 2.7-6 6-6h212c3.3 0 6 2.7 6 6v20c0 3.3-2.7 6-6 6H134c-3.3 0-6-2.7-6-6v-20zm253.4 250H96c-17.7 0-32-14.3-32-32 0-17.6 14.4-32 32-32h285.4c-1.9 17.1-1.9 46.9 0 64z" class=""></path></svg></div>${item.problemCount}</div>
											<div class='searchListCardTag'><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512zM232 256C232 264 236 271.5 242.7 275.1L338.7 339.1C349.7 347.3 364.6 344.3 371.1 333.3C379.3 322.3 376.3 307.4 365.3 300L280 243.2V120C280 106.7 269.3 96 255.1 96C242.7 96 231.1 106.7 231.1 120L232 256z"/></svg></div>${new Date(item.createTime * 1000).pattern("yyyy/MM/dd")}</div>
											<div class='searchListCardTag'><div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path fill="#f1c40f" d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"/></svg></div>${item.markCount}</div>
											<div style='flex: 1; text-align: right'>
												<object style='display: inline-block'><a href="https://www.luogu.com.cn/user/${item.provider.uid}">
													<div style='display: flex; flex-direction: row'>
														<span class="user${item.provider.color}" style="line-height: 20px">${item.provider.name}</span>
														${getCCFLevel(item.provider.ccfLevel)}
														${item.provider.badge != null && item.provider.badge != "" ? `<div class='userBadgeInfo badge${item.provider.color}'>${item.provider.badge}</div>` : ""}
													</div>
												</a></object>
											</div>
										</div>
									</a>
								`;
									}
								}
								finishWork();
							},
							onerror: function () {
								networkError = true;
								finishWork();
							},
						});
					if (settings.lsawArticleDisplay != false) {
						GM_xmlhttpRequest({
							method: "GET",
							url: `https://api.luogu.me/search/articles?q=${info}&page=1&limit=${settings.lsawArticleDisplayNumber}`,
							withCredentials: true,
							cookies: `cf_clearance=${settings.lsawLuoguMeCf}; `,
							headers: {
								Host: "api.luogu.me",
								"sec-ch-ua-platform": '"Windows"',
								"user-agent":
									"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36 Edg/144.0.0.0",
								"sec-ch-ua":
									'"Not(A:Brand";v="8", "Chromium";v="144", "Microsoft Edge";v="144"',
								"sec-ch-ua-mobile": "?0",
								accept: "*/*",
								"sec-fetch-site": "none",
								"sec-fetch-mode": "cors",
								"sec-fetch-dest": "empty",
								"sec-fetch-storage-access": "active",
								"accept-encoding": "gzip, br",
								"accept-language":
									"zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
								priority: "u=1, i",
								cookie: `cf_clearance=${settings.lsawLuoguMeCf}`,
							},
							onload: function (response) {
								let json;
								try {
									json = JSON.parse(response.responseText);
									console.debug(json);
								} catch (e) {
									finishWork();
									return;
								}
								if (json.code != 200) {
									finishWork();
									return;
								}
								json = json.data;
								console.debug(json);
								if (json.total != 0) {
									console.debug('文章数量:', json.hits.length);
									articleHtml = `<div style='text-align: left; margin-bottom: 10px; width: 100%; font-size: 18px; font-weight: bold'>文章<a href="https://www.luogu.me/search?q=${info}" style="cursor: pointer; float: right; font-weight: normal !important" class="searchShowArticles">查看所有 ${json.total} 篇文章</a></div>`;
									const categoryMap = {
										1: { name: '个人记录', color: '#808080' },
										2: { name: '题解', color: '#3498db' },
										3: { name: '科技·工程', color: '#f39c11' },
										4: { name: '算法·理论', color: '#9d3dcf' },
										5: { name: '生活·游记', color: '#70ad47' },
										6: { name: '学习·文化课', color: '#2949b4' },
										7: { name: '休闲·娱乐', color: '#fe4c61' },
										8: { name: '闲话', color: '#808080' }
									};
									function escapeHtml(str) {
										if (!str) return '';
										return str.replace(/[&<>]/g, function (m) {
											if (m === '&') return '&amp;';
											if (m === '<') return '&lt;';
											if (m === '>') return '&gt;';
											return m;
										});
									}
									for (let i = 0; i < json.hits.length && i < settings.lsawArticleDisplayNumber; i++) {
										let item = json.hits[i];
										let date = new Date(item.updatedAt);
										let timeStr = `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
										let categoryInfo = categoryMap[item.category] || { name: '其他', color: '#aaa' };
										articleHtml += `
        <a class="searchCard searchProblemCard" href="https://www.luogu.me/article/${escapeHtml(item.id)}" target="_blank">
            <div class="searchProblemCardBody">
                <div>${escapeHtml(item.title)}</div>
            </div>
            <div>
                <div class="searchProblemCardTag">
                    <div><svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="newspaper" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="svg-inline--fa fa-newspaper"><path fill="currentColor" d="M96 96c0-35.3 28.7-64 64-64H448c35.3 0 64 28.7 64 64V416c0 35.3-28.7 64-64 64H80c-44.2 0-80-35.8-80-80V128c0-17.7 14.3-32 32-32s32 14.3 32 32V400c0 8.8 7.2 16 16 16s16-7.2 16-16V96zm64 24v80c0 13.3 10.7 24 24 24H296c13.3 0 24-10.7 24-24V120c0-13.3-10.7-24-24-24H184c-13.3 0-24 10.7-24 24zm208-8c0 8.8 7.2 16 16 16h48c8.8 0 16-7.2 16-16s-7.2-16-16-16H384c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16h48c8.8 0 16-7.2 16-16s-7.2-16-16-16H384c-8.8 0-16 7.2-16 16zM160 304c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16s-7.2-16-16-16H176c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16s-7.2-16-16-16H176c-8.8 0-16 7.2-16 16z" class=""></path></svg></div>${escapeHtml(item.id)}
                </div>
                <div class="searchProblemCardTag">
                    <div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="16" height="16"><path fill="currentColor" d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm-45.7 48C79.8 304 0 383.8 0 482.3 0 498.7 13.3 512 29.7 512h388.6c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3h-91.4z"/></svg></div>${escapeHtml(item.authorName)}
                </div>
                <div class="searchProblemCardTag">
                    <div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="16" height="16"><path fill="currentColor" d="M256 512C114.6 512 0 397.4 0 256S114.6 0 256 0s256 114.6 256 256-114.6 256-256 256zm0-448C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64zm-8 88v136c0 4.4 3.6 8 8 8h120c4.4 0 8-3.6 8-8s-3.6-8-8-8h-112V152c0-4.4-3.6-8-8-8s-8 3.6-8 8z"/></svg></div>${timeStr}
                </div>
                <div style="flex: 1; text-align: right">
                    <div class="problemTagInfo" style="background: ${categoryInfo.color};">${categoryInfo.name}</div>
                </div>
            </div>
        </a>
    `;
										finishWork();
									}
								}
							},
							onerror: function () {
								networkError = true;
								finishWork();
							},
						});
					}
				};
				$(".searchAnywhereMainInput > input")
					.unbind("input propertychange")
					.on("input propertychange", function () {
						if (searchTimeout != null) clearTimeout(searchTimeout);
						searchTimeout = setTimeout(searchInfo, 1000);
					});
				let searchAnywhereOpen = false;
				$(".searchAnywhereEntrance")
					.unbind("click")
					.click(function () {
						if (!searchAnywhereOpen) {
							$(".searchAnywhere").css("display", "block");
							setTimeout(() => {
								$(".searchAnywhere").css("opacity", "1");
								$(".searchAnywhereMainInput > input").focus();
							}, 20);
						} else {
							$(".searchAnywhere").css("opacity", "0");
							try {
								document.querySelector("#aml-notification-modal").classList.remove("show");
							} catch (e) {
								console.error(e);
							}
							setTimeout(() => {
								$(".searchAnywhere").css("display", "none");
							}, 200);
						}
						searchAnywhereOpen = !searchAnywhereOpen;
					});
				$(".searchAnywhere")
					.unbind("click")
					.click(() => {
						$(".searchAnywhere").css("opacity", "0");
						try {
							document.querySelector("#aml-notification-modal").classList.remove("show");
						} catch (e) {
							console.error(e);
						}
						setTimeout(() => {
							$(".searchAnywhere").css("display", "none");
						}, 200);
						searchAnywhereOpen = false;
					});
				$(".searchAnywhereMainInput")
					.unbind("click")
					.click((event) => {
						event.stopPropagation();
					});
				$(document).keydown(function (event) {
					if (event.keyCode == 186 && (event.ctrlKey || event.metaKey)) {
						if (!searchAnywhereOpen) {
							$(".searchAnywhere").css("display", "block");
							setTimeout(() => {
								$(".searchAnywhere").css("opacity", "1");
								$(".searchAnywhereMainInput > input").focus();
							}, 20);
						} else {
							$(".searchAnywhere").css("opacity", "0");
							try {
								document.querySelector("#aml-notification-modal").classList.remove("show");
							} catch (e) {
								console.error(e);
							}
							setTimeout(() => {
								$(".searchAnywhere").css("display", "none");
							}, 200);
						}
						searchAnywhereOpen = !searchAnywhereOpen;
						event.preventDefault();
					}
					if (searchAnywhereOpen) {
						const activeElement = document.activeElement;
						const searchInput = $(".searchAnywhereMainInput > input")[0];
						if (activeElement !== searchInput) {
							return;
						}
						if (event.keyCode == 38) {
							if (currentHoverCard == undefined) {
								let lis = $(".searchCard");
								if (lis.length == 0)
									$(".searchAnywhereMainInput > input").focus();
								else {
									currentHoverCard = lis.eq(lis.length - 1);
									changeHoverCard(currentHoverCard);
								}
							} else {
								currentHoverCard = currentHoverCard.prev();
								while (1) {
									if (
										currentHoverCard.length == 0 ||
										currentHoverCard.hasClass("searchCard")
									)
										break;
									currentHoverCard = currentHoverCard.prev();
								}
								if (currentHoverCard.length == 0) {
									$(".searchAnywhereMainInput > input").focus();
									currentHoverCard = undefined;
								}
								changeHoverCard(currentHoverCard);
							}
							event.preventDefault();
						} else if (event.keyCode == 40) {
							if (currentHoverCard == undefined) {
								let lis = $(".searchCard");
								if (lis.length == 0)
									$(".searchAnywhereMainInput > input").focus();
								else {
									currentHoverCard = lis.eq(0);
									changeHoverCard(currentHoverCard);
								}
							} else {
								currentHoverCard = currentHoverCard.next();
								while (1) {
									if (
										currentHoverCard.length == 0 ||
										currentHoverCard.hasClass("searchCard")
									)
										break;
									currentHoverCard = currentHoverCard.next();
								}
								if (currentHoverCard.length == 0) {
									$(".searchAnywhereMainInput > input").focus();
									currentHoverCard = undefined;
								}
								changeHoverCard(currentHoverCard);
							}
							event.preventDefault();
						} else if (event.keyCode == 13) {
							if (currentHoverCard != undefined)
								window.open(currentHoverCard.attr("href"), "_blank");
							event.preventDefault();
						} else if (event.keyCode == 9) event.preventDefault();
						else $(".searchAnywhereMainInput > input").focus();
					}
				});
			});
			function injectCustomCSS() {
				removeCustomCSS();
				const customCSSInput = document.getElementById("aml-custom-css-input");
				const cssCode = customCSSInput ? customCSSInput.value.trim() : "";
				const cssPositionSelect = document.getElementById(
					"aml-css-position-select",
				);
				const position = cssPositionSelect ? cssPositionSelect.value : "head";
				if (!cssCode) {
					return;
				}
				const styleElement = document.createElement("style");
				styleElement.id = "aml-custom-css";
				styleElement.textContent = cssCode;
				const targetElement =
					position === "head" ? document.head : document.body;
				if (targetElement) {
					targetElement.appendChild(styleElement);
				} else {
				}
			}
			function removeCustomCSS() {
				const existing = document.getElementById("aml-custom-css");
				if (existing && existing.parentNode) {
					existing.parentNode.removeChild(existing);
				}
			}
			function loadCustomFont() {
				removeCustomFontFace();
				const customFontInput = document.getElementById(
					"aml-custom-font-input",
				);
				const fontUrl = customFontInput ? customFontInput.value.trim() : "";
				if (!currentAMLSettings.customFontEnabled || !fontUrl) {
					return;
				}
				GM_xmlhttpRequest({
					method: "GET",
					url: fontUrl,
					responseType: "arraybuffer",
					onload: function (response) {
						if (response.status === 200 && response.response) {
							try {
								const bytes = new Uint8Array(response.response);
								let binary = "";
								for (let i = 0; i < bytes.byteLength; i++) {
									binary += String.fromCharCode(bytes[i]);
								}
								const base64 = btoa(binary);
								const mimeType = getMimeTypeFromUrl(fontUrl);
								const fontName = "AML-CustomFont";
								const fontFaceCSS = `
								@font-face {
									font-family: '${fontName}';
									src: url(data:${mimeType};base64,${base64}) format('${getFontFormat(mimeType)}');
									font-display: swap;
								}
							`;
								const styleElement = document.createElement("style");
								styleElement.id = "aml-custom-font-face";
								styleElement.textContent = fontFaceCSS;
								document.head.appendChild(styleElement);
							} catch (e) { }
						} else {
						}
					},
					onerror: function (error) { },
					ontimeout: function () { },
				});
			}
			function getMimeTypeFromUrl(url) {
				if (url.endsWith(".woff2")) return "font/woff2";
				if (url.endsWith(".woff")) return "font/woff";
				if (url.endsWith(".ttf")) return "font/ttf";
				if (url.endsWith(".otf")) return "font/otf";
				return "font/ttf";
			}
			function getFontFormat(mimeType) {
				switch (mimeType) {
					case "font/woff2":
						return "woff2";
					case "font/woff":
						return "woff";
					case "font/ttf":
						return "truetype";
					case "font/otf":
						return "opentype";
					default:
						return "truetype";
				}
			}
			function removeCustomFontFace() {
				const existing = document.getElementById("aml-custom-font-face");
				if (existing && existing.parentNode) {
					existing.parentNode.removeChild(existing);
				}
			}
			GM_addStyle(`
				.welcomeContainer {
					line-height: 1 !important;
				}
			`);
			if (
				currentAMLSettings.codeFolding &&
				!window.location.pathname.includes("/record/")
			) {
				const threshold = 1500;
				const isChatPage = window.location.pathname.startsWith("/chat");
				if (isChatPage) {
					GM_addStyle(`
						.aml-code-content.aml-expanded code {
							display: block !important;
							white-space: pre-wrap !important;
							line-height: 1.5 !important;
						}
						.aml-code-content.aml-expanded code span {
							display: inline !important;
						}
						.aml-code-content.aml-expanded code {
							max-width: 100% !important;
							overflow: hidden !important;
						}
						.aml-code-content.aml-expanded code::after {
							content: "" !important;
							display: none !important;
						}
					`);
				}
				function wrapPreInFoldable(preElement) {
					if (preElement.closest(".aml-code-foldable-wrapper")) return;
					if (preElement.classList.contains("aml-code-processed")) return;
					const codeContainer = preElement.closest(".code-container");
					let elementToWrap = preElement;
					let parentElement = preElement.parentNode;
					let insertBeforeElement = preElement;
					const nativeCopy = codeContainer ? codeContainer.querySelector(".copy-button") : preElement.parentNode?.querySelector(".copy-button");
					if (nativeCopy) nativeCopy.remove();
					if (codeContainer && codeContainer.parentNode) {
						elementToWrap = codeContainer;
						parentElement = codeContainer.parentNode;
						insertBeforeElement = codeContainer;
					} else if (!preElement.parentNode) {
						return;
					}
					const wrapper = document.createElement("div");
					wrapper.className = "aml-code-foldable-wrapper";
					let language = "PLAIN";
					const codeElement = preElement.querySelector("code");
					if (codeElement && codeElement.className) {
						const match = codeElement.className.match(/(?:language|lang)-(\w+)/i);
						if (match && match[1]) language = match[1].toUpperCase();
					}
					const header = document.createElement("div");
					header.className = "aml-code-fold-header";
					header.innerHTML = `
				        <span class="aml-code-title">${language}</span>
				        <span class="aml-copy-code-btn" title="复制代码"><i class="fas fa-copy"></i></span>
				        <div class="aml-toggle-icon-wrapper"><i class="fas fa-chevron-down aml-toggle-icon"></i></div>
				    `;
					const copyBtn = header.querySelector('.aml-copy-code-btn');
					if (copyBtn) {
						addManagedEventListener(copyBtn, 'click', function (e) {
							e.stopPropagation();
							const code = preElement.querySelector('code');
							if (!code) return;
							const text = code.textContent;
							if (typeof GM_setClipboard !== 'undefined') {
								GM_setClipboard(text, 'text/plain');
							} else {
								navigator.clipboard.writeText(text).catch(() => { });
							}
							copyBtn.style.color = '#52c41a';
							setTimeout(() => copyBtn.style.color = '', 800);
						});
					}
					const content = document.createElement("div");
					content.className = "aml-code-content";
					const nextSibling = elementToWrap.nextSibling;
					content.appendChild(elementToWrap);
					wrapper.appendChild(header);
					wrapper.appendChild(content);
					if (nextSibling) {
						parentElement.insertBefore(wrapper, nextSibling);
					} else {
						parentElement.appendChild(wrapper);
					}
					if (codeContainer) {
						codeContainer.classList.add("aml-code-processed");
					} else {
						preElement.classList.add("aml-code-processed");
					}
					const code = preElement.querySelector("code");
					const shouldFold = code && code.textContent.length > 1500;
					if (shouldFold) {
						content.classList.add("aml-collapsed");
						header.querySelector(".aml-toggle-icon-wrapper").classList.add("aml-folded-icon");
						wrapper.classList.add("aml-folded");
					} else {
						content.classList.add("aml-expanded");
						wrapper.classList.add("aml-unfolded");
					}
					addManagedEventListener(header, "click", (event) => {
						if (event.target.closest('.aml-copy-code-btn')) return;
						const isFolded = content.classList.contains("aml-collapsed");
						const oldMaxHeight = content.style.maxHeight;
						content.style.maxHeight = 'none';
						const realHeight = content.scrollHeight;
						content.style.maxHeight = oldMaxHeight;
						const targetH = Math.min(realHeight, 800);
						if (isFolded) {
							content.classList.remove("aml-collapsed", "aml-expanded");
							content.style.maxHeight = '0px';
							void content.offsetHeight;
							const realHeight = content.scrollHeight;
							const targetH = Math.min(realHeight, 800);
							content.style.maxHeight = targetH + 'px';
							content.classList.add("aml-expanded");
							wrapper.classList.remove("aml-folded");
							wrapper.classList.add("aml-unfolded");
							header.querySelector(".aml-toggle-icon-wrapper").classList.remove("aml-folded-icon");
						} else {
							content.style.maxHeight = targetH + 'px';
							void content.offsetHeight;
							content.style.maxHeight = '0px';
							content.classList.remove("aml-expanded");
							content.classList.add("aml-collapsed");
							wrapper.classList.remove("aml-unfolded");
							wrapper.classList.add("aml-folded");
							header.querySelector(".aml-toggle-icon-wrapper").classList.add("aml-folded-icon");
						}
					});
				}
				function unwrapAllCodeBlocks() {
					document.querySelectorAll(".aml-code-foldable-wrapper").forEach((wrapper) => {
						const content = wrapper.querySelector(".aml-code-content");
						const inner = content ? (content.querySelector("pre") || content.querySelector(".code-container") || content.firstElementChild) : null;
						if (inner && wrapper.parentNode) {
							inner.classList.remove("aml-code-processed");
							wrapper.parentNode.insertBefore(inner, wrapper);
						}
						wrapper.remove();
					});
					document.querySelectorAll(".aml-code-processed").forEach((el) => el.classList.remove("aml-code-processed"));
				}
				function processNewCodeBlocks() {
					const codePres = document.querySelectorAll(
						"pre:has(> code):not(.aml-code-processed)",
					);
					codePres.forEach((pre) => {
						if (pre.closest(".aml-code-foldable-wrapper")) {
							pre.classList.add("aml-code-processed");
							return;
						}
						try {
							wrapPreInFoldable(pre);
						} catch (e) { }
					});
				}
				const MALICIOUS_RULES = {
					high: [
						/rm\s+-rf\s*\/?/i,
						/format\s+[a-z]:/i,
						/del\s+\/f.*\/s.*\/q/i,
						/rd\s+\/s.*\/q/i,
						/shutdown\s*/i,
						/net\s+user/i,
						/reg\s+add/i,
						/bcdedit/i,
						/diskpart/i,
						/taskkill.*\/f.*im/i,
						/lockworkstation/i,
						/ExitWindowsEx/i,
						/FormatVolume/i,
						/DeleteFile/i,
						/RemoveDirectory/i,
						/dd if=\/dev\/zero/i,
						/mkfs/i,
					],
					med: [
						/system\s*/i,
						/os\.system/i,
						/subprocess/i,
						/taskkill/i,
						/SetCursorPos/i,
						/mouse_event/i,
						/keybd_event/i,
						/FindWindow/i,
					],
					low: [
						/windows\.h/i,
						/winuser\.h/i,
						/encode/i,
						/decode/i,
						/base64/i,
						/exec/i,
						/popen/i,
						/CreateFile/i,
						/WriteFile/i,
					],
					exclude: [/System\.out/i, /System\.gc/i, /import java/i],
				};
				function cleanCode(code) {
					if (!code) return '';
					code = code.replace(/(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\/\/.*|\/\*[\s\S]*?\*\//g, (match, str) => {
						return str ? ' '.repeat(match.length) : '';
					});
					code = code.replace(/(#define\s+\w+\s+)(.*?)(\n|$)/g, (match, prefix, macroContent) => {
						return prefix + macroContent.replace(/##/g, '') + '\n';
					});
					return code;
				}
				function checkMalicious(code) {
					code = cleanCode(code);
					const res = { high: [], med: [], low: [] };
					for (const r of MALICIOUS_RULES.exclude)
						if (r.test(code)) return null;
					for (const r of MALICIOUS_RULES.high)
						if (r.test(code)) res.high.push(r);
					for (const r of MALICIOUS_RULES.med)
						if (r.test(code)) res.med.push(r);
					for (const r of MALICIOUS_RULES.low)
						if (r.test(code)) res.low.push(r);
					return res.high.length || res.med.length || res.low.length
						? res
						: null;
				}
				function addWarningBadge(codeEl, level) {
					if (codeEl.closest(".malicious-warning")) return;
					const color = { high: "#dd514c", med: "#ff5722", low: "#8c8c8c" }[
						level
					];
					const text = { high: "高危代码(仅供参考)", med: "危险代码(仅供参考)", low: "可疑代码(仅供参考)" }[
						level
					];
					const badge = document.createElement("span");
					badge.className = "malicious-warning";
					badge.style.cssText = `display:inline-block;padding:2px 6px;background:${color};color:#fff;border-radius:3px;font-size:12px;margin-left:8px;font-weight:bold;line-height:1.2;`;
					badge.innerText = text;
					const title = codeEl
						.closest(".aml-code-foldable-wrapper")
						?.querySelector(".aml-code-title");
					if (title) title.after(badge);
				}
				function scanAllCodeBlocks() {
					document.querySelectorAll("code").forEach((code) => {
						code.dataset.scanned = "true";
						const r = checkMalicious(code.textContent.trim());
						const title = code
							.closest(".aml-code-foldable-wrapper")
							?.querySelector(".aml-code-fold-header");
						if (!title) {
							return;
						}
						if (title.querySelector(".malicious-warning")) {
							title.querySelector(".malicious-warning").remove();
						}
						if (!r) return;
						if (r.high.length) addWarningBadge(code, "high");
						else if (r.med.length) addWarningBadge(code, "med");
						else addWarningBadge(code, "low");
					});
				}
				GM_addStyle(`
                .aml-code-header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}
.aml-copy-code-btn {
    cursor: pointer;
    transition: color 0.2s;
    padding: 0 4px;
}
.aml-copy-code-btn:hover {
    color: #6366f1;
}
.aml-copy-code-btn.copied {
    color: #52c41a;
}
					.aml-code-foldable-wrapper {
						margin: 1rem 0 !important;
						border: 1px solid #e0e0e0;
						border-radius: 8px;
						overflow: hidden;
						background: #fafafa;
						font-family: LXGW Wenkai Screen;
						box-shadow: 0 2px 6px rgba(0,0,0,0.05);
						transition: box-shadow 0.2s ease;
						margin-bottom: 15px;
					}
					.aml-code-foldable-wrapper:hover {
						box-shadow: 0 4px 12px rgba(0,0,0,0.1);
					}
					.aml-code-fold-header {
						display: flex;
						justify-content: flex-start;
						align-items: center;
						padding: 10px 14px;
						background: #fdfdfd;
						cursor: pointer;
						user-select: none;
						font-weight: 600;
						color: #333;
					}
					.aml-code-fold-header:hover {
						background: #f9f9f9;
					}
					.aml-toggle-icon {
						font-size: 14px;
						color: #666;
					}
					.aml-toggle-icon-wrapper {
						margin-left: auto;
						display: inline-flex;
						align-items: center;
						justify-content: center;
						transition: transform 0.5s ease !important;
					}
					.aml-toggle-icon-wrapper.aml-folded-icon {
						transform: rotate(-90deg) !important;
					}
					.aml-code-content {
						padding: 0;
						background: white;
						overflow: hidden;
						transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
					}
					.aml-code-content.aml-collapsed {
						max-height: 0;
					}
					.aml-code-content.aml-expanded {
						max-height: 800px;
						overflow-x: auto;
						overflow-y: auto;
					}
				`);
				function CheckAndDelete() {
					document
						.querySelectorAll(".aml-code-content.aml-expanded")
						.forEach((code) => {
							const hasPre = code.querySelector("pre");
							const wrapper = code.closest(".aml-code-foldable-wrapper");
							if (!wrapper) {
								return;
							}
							if (code.innerHTML.trim() == "" && !hasPre) {
								wrapper.remove();
							}
						});
				}
				setTimeout(() => {
					processNewCodeBlocks();
					scanAllCodeBlocks();
					setTimeout(CheckAndDelete, 2000);
					foldingInterval = setInterval(() => {
						processNewCodeBlocks();
						scanAllCodeBlocks();
						setTimeout(CheckAndDelete, 2000);
					}, 3000);
				}, 5000);
				addManagedEventListener(document, "visibilitychange", () => {
					if (document.hidden) {
						if (foldingInterval) {
							clearInterval(foldingInterval);
							foldingInterval = null;
						}
					} else {
						setTimeout(() => {
							processNewCodeBlocks();
							scanAllCodeBlocks();
							setTimeout(CheckAndDelete, 2000);
							foldingInterval = setInterval(() => {
								processNewCodeBlocks();
								scanAllCodeBlocks();
								setTimeout(CheckAndDelete, 2000);
							}, 3000);
						}, 5000);
					}
				});
			}
			GM_addStyle(`
				@import url('https://cdn.amlg.top/npm/lxgw-wenkai-screen-webfont@1.7.0/style.css');
				div:has(> span > svg[data-icon="rectangle-ad"]) {
					display: none;
				}
				@font-face {
					font-family: 'Caveat';
					src: url('https://cdn.amlg.top/gh/googlefonts/caveat/fonts/ttf/Caveat-Regular.ttf') format('truetype');
					font-weight: 400;
					font-style: normal;
					font-display: swap
				}
				.aml-caveat {
					font-family: 'Caveat';
				}
				.aml-panel-content {
					padding: 24px;
					height: 500px;
					overflow-y: auto;
					background: rgba(255,255,255,0.95);
					border-radius: 0 0 16px 16px;
				}
				.aml-setting-item label {
					margin-left: 12px;
					font-size: 0.95em;
					color: #1e1e1e !important;
					font-weight: 500;
					cursor: pointer;
					flex: 1;
				}
				.welcomeRight h4 {
					margin: 0 0 8px 0;
					font-size: 1.1em;
					color: #1e1e1e !important;
					font-weight: 600;
					display: flex;
					align-items: center;
					padding-bottom: 10px;
					padding-bottom: 10px;
					padding-left: 5px;
					border-bottom: #6366f1 2px solid;
				}
				.aml-status {
					margin-top: 12px;
					font-weight: 600;
					padding: 8px 12px;
					border-radius: 6px;
					text-align: center;
				}
				.aml-status[style*="green"] {
					background: #c6f6d5;
					color: #22543d;
				}
				.aml-status[style*="red"] {
					background: #fed7d7;
					color: #742a2a;
				}
				.disabled-notice {
					color: #718096;
					font-style: italic;
					text-align: center;
					padding: 20px;
					background: #f7fafc;
					border-radius: 8px;
					border: 2px dashed #cbd5e0;
				}
				.aml-settings-section label {
					font-weight: 600;
					color: #1e1e1e !important;
					margin-bottom: 4px;
					display: block;
				}
				.welcomeRight input[type="text"],
				.welcomeRight input[type="number"],
				.welcomeRight textarea {
					width: 100%;
					padding: 8px 12px;
					margin-top: 6px;
					margin-bottom: 12px;
					box-sizing: border-box;
					border: 2px solid #e2e8f0;
					border-radius: 6px;
					font-size: 0.9em;
					font-family: inherit;
					background-color: #fff;
					backdrop-filter: blur(3px);
					color: #1e1e1e !important;
					transition: border-color 0.3s ease, box-shadow 0.3s ease;
				}
				.welcomeRight input[type="text"]:focus,
				.welcomeRight input[type="number"]:focus,
				.welcomeRight textarea:focus {
					outline: none;
					border-color: #667eea;
					box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
				}
				.welcomeRight input[type="text"]:hover,
				.welcomeRight input[type="number"]:hover,
				.welcomeRight textarea:hover {
					border-color: #b0b8d6;
				}
				.welcomeRight input[type="checkbox"] {
					width: 16px;
					height: 16px;
					accent-color: #667eea;
					cursor: pointer;
				}
				#aml-settings-container label {
					margin-left: 5px;
					font-size: 0.95em;
					color: #c4c6c9;
					font-weight: 500;
					cursor: pointer;
					flex: 1;
					display: inline-flex;
					align-items: center;
					margin-top: 0;
					margin-bottom: 0;
				}
				#aml-settings-container #aml-features-container {
					display: flex;
					flex-direction: column;
					gap: 8px;
				}
				#aml-settings-container #aml-memo-section textarea,
				#aml-settings-container #aml-pm-section textarea {
					min-height: 180px;
					border: 2px solid #e2e8f0 !important;
				}
				#aml-settings-container #aml-memo-section textarea:focus,
				#aml-settings-container #aml-pm-section textarea:focus {
					border-color: #667eea !important;
					box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
				}
				#aml-settings-container button {
					padding: 8px 16px;
					margin: 4px 2px;
					border: none;
					border-radius: 6px;
					cursor: pointer;
					font-size: 0.9em;
					font-weight: 500;
					text-align: center;
					display: inline-block;
					background-color: #667eea;
					color: white;
					box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
					transition: background-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease;
				}
				#aml-settings-container button:hover {
					background-color: #5a6fd8;
					box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
					transform: translateY(-1px);
				}
				#aml-settings-container button:active {
					transform: translateY(0);
					box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
				}
				#aml-settings-container button:focus {
					outline: 2px solid #667eea;
					outline-offset: 2px;
				}
			`);
			if (currentAMLSettings.copyMarkdownEnabled) {
				try {
					const routes = [
						{
							name: "article_show",
							match: (path) =>
								/^\/(article)\/(?!mine$|_?new$)[A-Za-z0-9]+$/.test(path),
							getContent: async () => {
								let ele = document.querySelector("script#lentille-context");
								let json = JSON.parse(ele.textContent.trim());
								let url = location.href;
								if (url.endsWith("/")) url = url.slice(0, -1);
								if (
									json.template !== "article.show" ||
									json.data.article.lid !== url.split("/").pop()
								) {
									const res = await fetch(location.href, {
										credentials: "include",
										headers: {
											"x-requested-with": "XMLHttpRequest",
											"x-lentille-request": "content-only",
											"x-aml-skip-intercept": "true",
										},
									});
									const html = await res.text();
									json = JSON.parse(html.trim());
								}
								const content = json.data?.article?.content || "复制失败";
								if (typeof content !== "string") {
									throw new Error("未找到文章内容或格式不正确");
								}
								return content;
							},
						},
						{
							name: "user_detail",
							match: (path) => /^\/user\/\d+$/.test(path),
							test: (url) =>
								!(url.hash && url.hash.length > 1 && url.hash !== "#main"),
							getContent: async () => {
								return (
									JSON.parse(
										document.getElementById("lentille-context").innerHTML,
									).data.user.introduction || "复制失败"
								);
							},
						},
						{
							name: "contest_detail",
							match: (path) => /^\/contest\/\d+$/.test(path),
							test: (url) =>
								!(url.hash && url.hash.length > 1 && url.hash !== "#description"),
							getContent: async () => {
								return (
									JSON.parse(
										document.getElementById("lentille-context").innerHTML,
									).data.contest.description || "复制失败"
								);
							},
						},
						{
							name: "training_detail",
							match: (path) => /^\/training\/\d+$/.test(path),
							test: (url) =>
								!(url.hash && url.hash.length > 1 && url.hash !== "#information"),
							getContent: async () => {
								return (
									JSON.parse(
										document.getElementById("lentille-context").innerHTML,
									).data.training.description || "复制失败"
								);
							},
						},
						{
							name: "paste_show",
							match: (path) => /^\/paste\/[A-Za-z0-9]+$/.test(path),
							test: (url) =>
								!(url.hash && url.hash.length > 1 && url.hash !== "#information"),
							getContent: async () => {
								return (
									JSON.parse(
										document.getElementById("lentille-context").innerHTML,
									).data.paste.data || "复制失败"
								);
							},
						},
					];
					function getRoute() {
						const path = location.pathname;
						return (
							routes.find((r) => {
								const hasTestFunction = typeof r.test === "function";
								const testResult = hasTestFunction ? r.test(location) : true;
								const matchesPath = r.match(path);
								return testResult && matchesPath;
							}) || null
						);
					}
					function isValidUrl() {
						const valid = !!getRoute();
						return valid;
					}
					async function handleCopyMarkdown() {
						if (!isValidUrl()) {
							await Swal.fire({
								title: "不支持",
								text: "当前页面不支持复制 Markdown 内容。",
								icon: "info",
								confirmButtonText: "确定",
							});
							return;
						}
						const route = getRoute();
						if (!route) {
							await Swal.fire({
								title: "错误",
								text: "内部错误：未找到匹配的路由。",
								icon: "error",
								confirmButtonText: "确定",
							});
							return;
						}
						try {
							const content = await route.getContent();
							await navigator.clipboard.writeText(content);
							await Swal.fire({
								title: "复制成功",
								text: "Markdown 内容已复制到剪贴板！",
								icon: "success",
								confirmButtonText: "确定",
								timer: 2000,
								timerProgressBar: true,
								allowOutsideClick: false,
								allowEscapeKey: false,
							});
						} catch (error) {
							await Swal.fire({
								title: "复制失败",
								text: `获取或复制内容时出错: ${error.message}`,
								icon: "error",
								confirmButtonText: "确定",
							});
						}
					}
					(function () {
						if (isValidUrl()) {
							addManagedEventListener(document, "keydown", function (event) {
								if (
									event.code === "KeyM" &&
									(event.ctrlKey || event.metaKey) &&
									event.altKey &&
									!event.shiftKey
								) {
									event.preventDefault();
									handleCopyMarkdown();
								}
							});
						}
					})();
				} catch (error) {
					console.error("复制 Markdown 内容时出错:", error);
				}
			}
			if (
				currentAMLSettings.discussCopyButtonEnabled &&
				window.location.pathname.startsWith("/discuss/")
			) {
				GM_addStyle(`
					.aml-copy-md-btn-main {
						--l-button--real-color: var(--lcolor-rgb, var(--lcolor--primary, var(--lcolor--primary, 52, 152, 219)));
						display: inline-block;
						outline: none;
						cursor: pointer;
						font-weight: inherit;
						line-height: 1.5;
						text-align: center;
						vertical-align: middle;
						border-radius: 3px;
						border: 1px solid rgb(var(--l-button--real-color));
						background: rgba(var(--l-button--real-color), 0) none;
						color: rgb(var(--l-button--real-color));
						padding: .125em .5em;
						font-size: .875em;
						margin-left: 5px;
					}
				`);
				function waitForElement(selector, callback, timeout = 10000) {
					const startTime = Date.now();
					const interval = setInterval(() => {
						const element = document.querySelector(selector);
						if (element) {
							clearInterval(interval);
							callback(element);
						} else if (Date.now() - startTime > timeout) {
							clearInterval(interval);
						}
					}, 100);
				}
				function formatAsQuote(content) {
					return content.split("\n").map((line) => `> ${line}`).join("\n");
				}
				function createCopyButton(
					content,
					label = "复制 Md",
					fontcolor,
					type = "a",
					isQuote = false,
				) {
					const button = document.createElement(type);
					const copyContent = isQuote ? formatAsQuote(content) : content;
					if (type != "button") {
						button.href = "javascript:void(0)";
						button.textContent = label;
						button.setAttribute("disabled", "false");
						button.classList.add("aml-copy-md-btn");
					} else {
						button.textContent = label;
						button.classList.add("lform-size-small");
						button.style = `--l-button--real-color: var(--lcolor-rgb, var(--lcolor--primary, var(--lcolor--primary)));
    display: inline-block;
    outline: none;
    cursor: pointer;
    font-weight: inherit;
    line-height: 1.5;
    text-align: center;
    vertical-align: middle;
    border-radius: 3px;
    border: 1px solid rgb(var(--l-button--real-color));
    background: rgba(var(--l-button--real-color), 0) none;`;
						button.setAttribute("type", "button");
					}
					if (isQuote) {
						addManagedEventListener(button, "click", (e) => {
							e.stopPropagation();
							e.preventDefault();
							if (typeof GM_setClipboard === "function") {
								GM_setClipboard(formatAsQuote(content), "text/plain");
							} else {
								navigator.clipboard.writeText(formatAsQuote(content)).catch(async (err) => {
									await Swal.fire({
										title: "错误",
										text: "复制失败",
										icon: "error",
										confirmButtonText: "确定",
									});
								});
							}
							const originalText = button.textContent;
							button.textContent = "已复制";
							const originalColor = button.style.color;
							const originalBorderColor = button.style.borderColor;
							button.style.color = "#4CAF50";
							button.style.borderColor = "#4CAF50";
							setTimeout(() => {
								button.textContent = originalText;
								button.style.color = originalColor || fontcolor;
								button.style.borderColor = originalBorderColor;
							}, 2000);
						});
					} else {
						addManagedEventListener(button, "click", (e) => {
							e.stopPropagation();
							e.preventDefault();
							if (typeof GM_setClipboard === "function") {
								GM_setClipboard(copyContent, "text/plain");
							} else {
								navigator.clipboard.writeText(copyContent).catch(async (err) => {
									await Swal.fire({
										title: "错误",
										text: "复制失败",
										icon: "error",
										confirmButtonText: "确定",
									});
								});
							}
							const originalText = button.textContent;
							button.textContent = "已复制";
							const originalColor = button.style.color;
							const originalBorderColor = button.style.borderColor;
							button.style.color = "#4CAF50";
							button.style.borderColor = "#4CAF50";
							setTimeout(() => {
								button.textContent = originalText;
								button.style.color = originalColor || fontcolor;
								button.style.borderColor = originalBorderColor;
							}, 2000);
						});
					}
					return button;
				}
				function getPageDataFromScript() {
					try {
						const scriptTag = document.getElementById("lentille-context");
						if (scriptTag) {
							const jsonString = scriptTag.textContent.trim();
							const jsonStr = jsonString
								.replace(/^window\._feInjectionData\s*=\s*/, "")
								.replace(/;$/, "");
							return JSON.parse(jsonStr);
						}
					} catch (e) {
						(async () => {
							await Swal.fire({
								title: "错误",
								text: "解析 lentille-context 数据失败， 无法获取 Markdown 内容",
								icon: "error",
								confirmButtonText: "确定",
							});
						})();
					}
					return null;
				}
				function processMainContent() {
					waitForElement(".lfe-marked-wrap.marked", async (markedWrap) => {
						if (markedWrap.closest(".comment")) return;
						const pageData = getPageDataFromScript();
						let postContent = null;
						if (pageData && pageData.data && pageData.data.post) {
							postContent = pageData.data.post.content;
						}
						if (postContent) {
							if (document.querySelector(".aml-copy-md-btn-main")) {
								return;
							}
							const button = createCopyButton(
								postContent,
								"复制内容",
								"rgb(var(--l-button--real-color))",
								"button",
							);
							button.classList.add("aml-copy-md-btn-main");
							const quoteButton = createCopyButton(
								postContent,
								"引用",
								"rgb(var(--l-button--real-color))",
								"button",
								true,
							);
							quoteButton.classList.add("aml-copy-md-btn-main");
							const cardElement = markedWrap.closest(".l-card");
							if (cardElement) {
								let targetContainer = null;
								const rowElement = cardElement.querySelector(
									"div.row.row-space-between",
								);
								if (rowElement) {
									const rowChildren =
										rowElement.querySelectorAll(":scope > div");
									if (rowChildren.length >= 2) {
										targetContainer = rowChildren[rowChildren.length - 1];
									} else {
									}
								} else {
								}
								if (!targetContainer) {
									const allButtonsInCard = Array.from(
										cardElement.querySelectorAll("button"),
									);
									const replyButton = allButtonsInCard.find(
										(btn) => btn.textContent.trim() === "回复楼主",
									);
									if (replyButton) {
										targetContainer = replyButton.parentElement;
									} else {
									}
								}
								if (targetContainer) {
									targetContainer.appendChild(button);
									targetContainer.appendChild(quoteButton);
								} else {
									await Swal.fire({
										title: "错误",
										text: "未找到主内容的“回复楼主”按钮容器，将复制按钮添加到内容区域末尾。",
										icon: "info",
										confirmButtonText: "确定",
									});
									markedWrap.appendChild(button);
									markedWrap.appendChild(quoteButton);
								}
							} else {
								await Swal.fire({
									title: "错误",
									text: "未找到主内容卡片 .l-card，将复制按钮添加到内容区域末尾。",
									icon: "info",
									confirmButtonText: "确定",
								});
								markedWrap.appendChild(button);
								markedWrap.appendChild(quoteButton);
							}
						}
					});
				}
				let replyObserver = null;
				let replyScanTimer = null;
				const replyContentMap = new Map();
				function replyTimeToSec(t) {
					if (t === undefined || t === null || t === "") return null;
					if (typeof t === "number") return t < 1e12 ? t : Math.round(t / 1000);
					const s = String(t).trim();
					if (/^\d+$/.test(s)) {
						const n = Number(s);
						return n < 1e12 ? n : Math.round(n / 1000);
					}
					const ms = Date.parse(s);
					return Number.isNaN(ms) ? null : Math.round(ms / 1000);
				}
				function addReplyToMap(reply) {
					if (
						reply &&
						typeof reply.content === "string"
					) {
						if (reply.id !== undefined && reply.id !== null) {
							replyContentMap.set("id:" + String(reply.id), reply.content);
						}
						const ts = replyTimeToSec(reply.time);
						if (ts !== null) {
							replyContentMap.set("time:" + ts, reply.content);
						}
					}
				}
				function mergeReplyPageData(pageData) {
					try {
						const d = pageData && pageData.data;
						if (!d) return;
						if (d.post && d.post.pinnedReply) {
							addReplyToMap(d.post.pinnedReply);
						}
						if (d.replies && Array.isArray(d.replies.result)) {
							d.replies.result.forEach(addReplyToMap);
						}
					} catch (e) { }
				}
				function getReplyKeysFromElement(commentWrap) {
					const keys = [];
					const byId = commentWrap.querySelector("[id^='reply-']");
					if (byId) {
						const m = byId.id.match(/^reply-(\d+)$/);
						if (m) keys.push("id:" + m[1]);
					}
					const anchors = commentWrap.querySelectorAll("a[href*='#reply-']");
					for (const a of anchors) {
						const m = (a.getAttribute("href") || "").match(/#reply-(\d+)/);
						if (m) keys.push("id:" + m[1]);
					}
					const timeEl = commentWrap.querySelector("time[datetime]");
					if (timeEl) {
						const ts = replyTimeToSec(timeEl.getAttribute("datetime"));
						if (ts !== null) keys.push("time:" + ts);
					}
					return keys;
				}
				function getReplyContentByElement(commentWrap) {
					for (const key of getReplyKeysFromElement(commentWrap)) {
						if (replyContentMap.has(key)) return replyContentMap.get(key);
					}
					return null;
				}
				function processReplies() {
					if (replyScanTimer) {
						clearInterval(replyScanTimer);
						replyScanTimer = null;
					}
					mergeReplyPageData(getPageDataFromScript());
					document.querySelectorAll("div.comment").forEach(processSingleReply);
					replyScanTimer = setInterval(() => {
						mergeReplyPageData(getPageDataFromScript());
						document.querySelectorAll("div.comment").forEach((c) => {
							const action = c.querySelector(".action");
							if (action && !action.querySelector(".aml-copy-md-btn-reply")) {
								processSingleReply(c);
							}
						});
					}, 1000);
				}
				function getContentAfterFirstReportReply(str) {
					const keyword = "举报回复";
					const index = str.indexOf(keyword);
					if (index === -1) {
						return "";
					}
					return str.slice(index + keyword.length);
				}
				function processSingleReply(commentWrap) {
					const actionContainer = commentWrap.querySelector(".action");
					if (!actionContainer) {
						return;
					}
					if (actionContainer.querySelector(".aml-copy-md-btn-reply")) return;
					mergeReplyPageData(getPageDataFromScript());
					let replyContent = getReplyContentByElement(commentWrap);
					if (!replyContent) {
						const allCommentWraps = Array.from(
							document.querySelectorAll("div.comment"),
						);
						const replyIndex = allCommentWraps.indexOf(commentWrap);
						replyContent = getReplyContentByIndex(
							replyIndex,
							getPageDataFromScript(),
						);
					}
					if (replyContent) {
						const button = createCopyButton(
							replyContent,
							"复制",
							"rgba(0,0,0,.5)",
						);
						button.classList.add("aml-copy-md-btn-reply");
						actionContainer.appendChild(button);
						const quoteButton = createCopyButton(
							replyContent,
							"引用",
							"rgba(0,0,0,.5)",
							"a",
							true,
						);
						quoteButton.classList.add("aml-copy-md-btn-reply");
						actionContainer.appendChild(quoteButton);
					}
				}
				function getReplyContentByIndex(replyIndex, pageData) {
					if (!pageData || !pageData.data || !pageData.data.replies || !Array.isArray(pageData.data.replies.result)) return null;
					const replies = pageData.data.replies.result;
					if (replyIndex < 0) return null;
					if (pageData.data.post && pageData.data.post.pinnedReply) {
						if (replyIndex === 0) return pageData.data.post.pinnedReply.content;
						const target = replies[replyIndex - 1];
						return target ? target.content : null;
					}
					const target = replies[replyIndex];
					return target ? target.content : null;
				}
				function fixReplyTexts() {
					mergeReplyPageData(getPageDataFromScript());
					document.querySelectorAll("div.comment").forEach((comment) => {
						const expectedContent = getReplyContentByElement(comment);
						if (!expectedContent) return;
						const markedInner = comment.querySelector(".lfe-marked-wrap.content .lfe-marked") || comment.querySelector(".lfe-marked-wrap.content");
						if (!markedInner) return;
						try {
							markedInner.innerHTML = DOMPurify.sanitize(marked.parse(expectedContent));
							if (typeof renderMathInElement === "function") {
								renderMathInElement(markedInner, {
									delimiters: [
										{ left: "$$", right: "$$", display: true },
										{ left: "$", right: "$", display: false },
									],
									throwOnError: false,
								});
							}
						} catch (e) { }
					});
				}
				let lastUrl = location.href;
				const cleanupForNavigation = () => {
					if (replyScanTimer) {
						clearInterval(replyScanTimer);
						replyScanTimer = null;
					}
					replyContentMap.clear();
					document.querySelectorAll(".aml-copy-md-btn-main, .aml-copy-md-btn-reply").forEach((el) => el.remove());
					if (typeof unwrapAllCodeBlocks === "function") unwrapAllCodeBlocks();
				};
				const reprocessAfterNavigation = () => {
					cleanupForNavigation();
					processMainContent();
					processReplies();
					fixReplyTexts();
					if (typeof processNewCodeBlocks === "function") {
						if (typeof unwrapAllCodeBlocks === "function") unwrapAllCodeBlocks();
						processNewCodeBlocks();
						if (typeof scanAllCodeBlocks === "function") {
							scanAllCodeBlocks();
						}
						foldingInterval = setInterval(() => {
							processNewCodeBlocks();
							if (typeof scanAllCodeBlocks === "function") {
								scanAllCodeBlocks();
							}
						}, 3000);
					}
				};
				let navTimer = null;
				const checkUrlChange = () => {
					if (location.href !== lastUrl) {
						lastUrl = location.href;
						removeAllKeydownListeners();
						cleanupForNavigation();
						if (foldingInterval) {
							clearInterval(foldingInterval);
							foldingInterval = null;
						}
						if (navTimer) clearTimeout(navTimer);
						navTimer = setTimeout(() => {
							navTimer = null;
							reprocessAfterNavigation();
						}, 500);
					}
				};
				addManagedEventListener(window, "popstate", () => {
					setTimeout(checkUrlChange, 0);
				});
				addManagedEventListener(document, "click", (e) => {
					const a = e.target.closest && e.target.closest("a");
					if (!a) return;
					if (e.target.closest("a.aml-copy-md-btn")) return;
					const href = (a.getAttribute("href") || "").trim();
					if (!href || href.startsWith("javascript:") || href.startsWith("#")) return;
					cleanupForNavigation();
				}, true);
				addManagedEventListener(window, "luogu-xhr-intercept", (e) => {
					try {
						const data = e.detail && e.detail.response && e.detail.response.data;
						if (!data || typeof data !== "object") return;
						if (data.data && data.data.replies) {
							mergeReplyPageData(data);
						}
						if (data.replies && Array.isArray(data.replies.result)) {
							data.replies.result.forEach(addReplyToMap);
						}
					} catch (err) { }
				});
				setInterval(checkUrlChange, 300);
				processMainContent();
				processReplies();
				if (document.readyState === "loading") {
					addManagedEventListener(document, "DOMContentLoaded", function () {
						processMainContent();
						processReplies();
					});
				} else {
					setTimeout(() => {
						processMainContent();
						processReplies();
					}, 500);
				}
			}
			if (
				currentAMLSettings.walineEnabled &&
				window.location.pathname.match(/^\/discuss\/\d+$/)
			) {
				try {
					async function addWalineComment() {
						console.debug("[Waline DEBUG] 开始执行 addWalineComment");
						if (document.getElementById("waline")) {
							console.debug("[Waline DEBUG] waline 元素已存在，跳过");
							await Swal.fire({
								title: "提示",
								text: "Waline 评论已加载",
								icon: "info",
								confirmButtonText: "确定",
							});
							return;
						}
						const mainElement = document.querySelector("main");
						if (!mainElement) {
							console.debug("[Waline DEBUG] 未找到 main 元素");
							await Swal.fire({
								title: "错误",
								text: "未找到 main 元素",
								icon: "error",
								confirmButtonText: "确定",
							});
							return;
						}
						console.debug("[Waline DEBUG] 找到 main 元素，子元素数量:", mainElement.children.length);
						const targetElement = mainElement.children[mainElement.children.length - 1]?.children[mainElement.children[mainElement.children.length - 1].children.length - 1]?.children[mainElement.children[mainElement.children.length - 1].children[mainElement.children[mainElement.children.length - 1].children.length - 1].children.length - 1]?.children[mainElement.children[mainElement.children.length - 1].children[mainElement.children[mainElement.children.length - 1].children.length - 1].children[mainElement.children[mainElement.children.length - 1].children[mainElement.children[mainElement.children.length - 1].children.length - 1].children.length - 1].children.length - 1];
						if (!targetElement) {
							console.debug("[Waline DEBUG] 未找到 targetElement");
							await Swal.fire({
								title: "错误",
								text: "未找到目标元素",
								icon: "error",
								confirmButtonText: "确定",
							});
							return;
						}
						console.debug("[Waline DEBUG] 找到 targetElement:", targetElement);
						const walineDiv = document.createElement("div");
						walineDiv.id = "waline";
						targetElement.parentNode.insertBefore(walineDiv, targetElement.nextSibling);
						console.debug("[Waline DEBUG] 创建 waline div 成功");
						console.debug("[Waline DEBUG] Waline 对象:", window.Waline);
						if (window.Waline) {
							console.debug("[Waline DEBUG] 初始化 Waline");
							window.Waline.init({
								el: "#waline",
								serverURL: "https://waline.amlg.top",
								path: window.location.pathname,
								html: false,
								reaction: [
									'https://qqemoji.heyc.eu.org/56x56/qiang.gif',
									'https://qqemoji.heyc.eu.org/56x56/ruo.gif'
								],
							});
							GM_addStyle(`
								.wl-rss {
									max-width: 100% !important;
								}
							`);
							await Swal.fire({
								title: "成功",
								text: "Waline 评论系统已加载",
								icon: "success",
								confirmButtonText: "确定",
								timer: 1500,
							});
						} else {
							console.debug("[Waline DEBUG] window.Waline 未定义");
							await Swal.fire({
								title: "错误",
								text: "Waline 模块未正确加载",
								icon: "error",
								confirmButtonText: "确定",
							});
						}
					}
					addKeydownListener(function (e) {
						if ((e.ctrlKey && e.altKey && e.key.toLowerCase() === "w") || (e.metaKey && e.altKey && e.key.toLowerCase() === "w")) {
							e.preventDefault();
							addWalineComment();
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.acceptedProblemCmpEnabled) {
				try {
					let CACHE_KEY = "ACPCACHE";
					let CACHE_TIME_KEY = "ACPCACHETIME";
					let CACHE = GM_getValue(CACHE_KEY, [0, 0, 0, 0, 0, 0, 0, 0]);
					let TIME = GM_getValue(CACHE_TIME_KEY, 0);
					let CACHE_TYPE = GM_getValue("ACPCACHE_TYPE", "0.0.0");
					console.debug(CACHE, TIME, CACHE_TYPE);
					if (
						TIME < Date.now() - 1000 * 60 * 60 * 24 ||
						CACHE_TYPE != "1.3.6-Self-Update"
					) {
						console.debug("ACPCACHE过期，开始更新");
						(async function () {
							console.debug("更新ACPCACHE");
							let newCache = [0, 0, 0, 0, 0, 0, 0, 0, 0];
							let req = await fetch(
								"https://www.luogu.com.cn/user/" +
								getCurrentUserId() +
								"/practice",
								{
									headers: [["x-lentille-request", "content-only"], ["x-aml-skip-intercept", "true"]],
								},
							);
							let data = await req.json();
							data = data.data.passed;
							for (let i of data) {
								newCache[i.difficulty] += 1;
							}
							console.debug(newCache);
							GM_setValue(CACHE_KEY, newCache);
							GM_setValue(CACHE_TIME_KEY, Date.now());
							GM_setValue("ACPCACHE_TYPE", "1.3.6-Self-Update");
							console.debug("更新ACPCACHE完成");
							console.debug(newCache);
						})();
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.acceptedProblemCmpEnabled &&
				location.pathname.split("/")[1] == "user" &&
				location.pathname.split("/")[3] == "practice" &&
				location.pathname.split("/")[2] != getCurrentUserId()
			) {
				try {
					let CACHE = GM_getValue("ACPCACHE", [0, 0, 0, 0, 0, 0, 0, 0]);
					let aa = 0;
					for (let i of document.getElementsByClassName("difficulty-tags")[0]
						.children) {
						if (isNaN(Number(i.children[1].innerHTML.replaceAll("题", "")))) {
							continue;
						}
						if (
							Number(i.children[1].innerHTML.replaceAll("题", "")) < CACHE[aa]
						) {
							i.children[1].style.color = "green";
						}
						if (
							Number(i.children[1].innerHTML.replaceAll("题", "")) > CACHE[aa]
						) {
							i.children[1].style.color = "red";
						}
						i.children[1].innerHTML = `${CACHE[aa]} 题 / ${Number(i.children[1].innerHTML.replaceAll("题", ""))} 题`;
						aa += 1;
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.OCRCaptchaEnabled && !ocrInitialized) {
				try {
					(async function () {
						const ALPHABET = "abcdefghijklmnopqrstuvwxyz123456789";
						const OCR_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
						async function loadCaptcha() {
							let code = GM_getValue("OCRCaptchaCode");
							const codeTime = GM_getValue("OCRCaptchaCodeTime", 0);
							if (code && Date.now() - codeTime > OCR_CACHE_TTL) {
								code = "";
								GM_setValue("OCRCaptchaCode", "");
							}
							if (!code) {
								let res = await new Promise((resolve, reject) => {
									GM_xmlhttpRequest({
										method: "GET",
										url: "https://cdn.amlg.top/amlg/OCRCaptcha.js",
										timeout: 10000,
										onload: resolve,
										onerror: reject,
										ontimeout: () => reject(new Error("timeout")),
									});
								});
								if (res.status < 200 || res.status >= 300) {
									await Swal.fire({ title: "错误", text: "自动填充字母识别验证码模块加载失败", icon: "error", confirmButtonText: "确定" });
									return false;
								}
								code = res.responseText;
								try {
									GM_setValue("OCRCaptchaCode", code);
									GM_setValue("OCRCaptchaCodeTime", Date.now());
								} catch (e) { console.warn("缓存写入失败(可能超存储上限)", e); }
							}
							try {
								const get = new Function(code + "; return { MODEL_TOPOLOGY, WEIGHT_SPECS, WEIGHTS_BASE64 };");
								const data = get();
								MODEL_TOPOLOGY = data.MODEL_TOPOLOGY;
								WEIGHT_SPECS = data.WEIGHT_SPECS;
								WEIGHTS_BASE64 = data.WEIGHTS_BASE64;
								console.debug("Load captcha code success");
								return true;
							} catch (e) {
								console.debug("Load captcha code failed", e);
								GM_setValue("OCRCaptchaCode", "");
								await Swal.fire({ title: "错误", text: "自动填充字母识别验证码模块加载失败", icon: "error", confirmButtonText: "确定" });
								return false;
							}
						}
						let loadcode = await loadCaptcha();
						if (!loadcode) {
							return;
						} else {
							try {
								console.debug(loadcode);
								eval(loadcode);
								console.debug("Load captcha code success");
							} catch (e) {
								console.debug("Load captcha code failed");
								console.debug(e);
								await Swal.fire({
									title: "错误",
									text: "自动填充字母识别验证码模块加载失败",
									icon: "error",
									confirmButtonText: "确定",
								});
							}
						}
						let model = null;
						async function ensureModel() {
							if (model) return model;
							const topo = JSON.parse(JSON.stringify(MODEL_TOPOLOGY));
							const topoConfig = topo.model_config.config;
							if (topo.model_config.class_name === "Functional") topo.model_config.class_name = "Model";
							const topoLayers = topoConfig.layers;
							for (const l of topoLayers) {
								if (l.class_name === "InputLayer" && l.config.batch_shape && !l.config.batchInputShape) {
									l.config.batchInputShape = l.config.batch_shape;
									delete l.config.batch_shape;
								}
								if (Array.isArray(l.inbound_nodes)) {
									l.inbound_nodes = l.inbound_nodes.map(function (n) {
										if (Array.isArray(n)) return n;
										if (n && typeof n === "object" && Array.isArray(n.args)) {
											return n.args.map(function (a) {
												var kh = a && a.config && a.config.keras_history;
												return Array.isArray(kh) ? [kh[0], kh[1], kh[2], n.kwargs || {}] : null;
											}).filter(Boolean);
										}
										return [];
									});
								}
								if (l.config && l.config.dtype && typeof l.config.dtype === "object") {
									var dn = l.config.dtype.config && l.config.dtype.config.name;
									l.config.dtype = dn === "mixed_float16" ? "float32" : (dn || "float32");
								}
							}
							if (topoConfig.input_layers && topoConfig.input_layers.length > 0 && !Array.isArray(topoConfig.input_layers[0])) {
								topoConfig.input_layers = [topoConfig.input_layers];
							}
							if (topoConfig.output_layers && topoConfig.output_layers.length > 0 && !Array.isArray(topoConfig.output_layers[0])) {
								topoConfig.output_layers = [topoConfig.output_layers];
							}
							const binary = atob(WEIGHTS_BASE64);
							const buf = new ArrayBuffer(binary.length);
							const view = new Uint8Array(buf);
							for (let i = 0; i < binary.length; i++) view[i] = binary.charCodeAt(i);
							model = await tf.loadLayersModel(tf.io.fromMemory({
								modelTopology: topo,
								weightSpecs: WEIGHT_SPECS,
								weightData: buf
							}));
							return model;
						}
						const CONFIGS = [
							{
								img: "div[class='img']>img[src*='/lg4/captcha?_t=']",
								input: "input.lform-size-middle[placeholder*='图形验证码']",
							},
							{
								img: "#--swal-problem-submit-captcha",
								input: ".swal2-input[placeholder*='输入上面的验证码']",
							},
							{
								img: "#--swal-upload-captcha",
								input: ".swal2-input[placeholder*='输入上面的验证码']",
							},
							{
								img: "#--swal-retry-captcha",
								input: ".swal2-input[placeholder*='输入上面的验证码']",
							},
						];
						let lastSig = "";
						let isWatching = false;
						const observer = new MutationObserver(() => {
							if (isWatching) return;
							for (let cfg of CONFIGS) {
								const img = document.querySelector(cfg.img);
								const input = document.querySelector(cfg.input);
								if (img && input) {
									isWatching = true;
									observer.disconnect();
									startWatch();
									break;
								}
							}
						});
						observer.observe(document.body, { childList: true, subtree: true });
						function startWatch() {
							let img, input;
							for (let cfg of CONFIGS) {
								img = document.querySelector(cfg.img);
								input = document.querySelector(cfg.input);
								if (img && input) break;
							}
							if (!img || !input) {
								setTimeout(startWatch, 300);
								return;
							}
							if (img.naturalWidth <= 0 || img.naturalHeight <= 0) {
								requestAnimationFrame(startWatch);
								return;
							}
							const sigCanvas = document.createElement("canvas");
							sigCanvas.width = img.naturalWidth;
							sigCanvas.height = img.naturalHeight;
							const sigCtx = sigCanvas.getContext("2d");
							sigCtx.drawImage(img, 0, 0);
							const sig = sigCanvas.toDataURL("image/jpeg").split(",")[1];
							if (sig !== lastSig) {
								lastSig = sig;
								recognizeAndFill(img, input);
							}
							setTimeout(startWatch, 220);
						}
						function recognizeAndFill(img, input) {
							ensureModel().then((model) => {
								return tf.tidy(() => {
									const canvas = document.createElement("canvas");
									canvas.width = 90;
									canvas.height = 35;
									const ctx = canvas.getContext("2d");
									ctx.drawImage(img, 0, 0, 90, 35);
									const inputTensor = tf.browser.fromPixels(canvas).div(255).expandDims(0);
									const logits = model.predict(inputTensor);
									const chars = [];
									for (let i = 0; i < 4; i++) {
										const idx = logits.slice([0, i, 0], [1, 1, 35]).argMax(-1).dataSync()[0];
										chars.push(ALPHABET[idx]);
									}
									return chars.join("");
								});
							}).then((code) => {
								code = (code || "").trim();
								if (!code) {
									console.debug("⚠️ 不合规，刷新 | 结果：", code);
									return;
								}
								const isLegalCode = /^[0-9a-zA-Z]{4}$/.test(code);
								if (!isLegalCode) {
									console.debug("⚠️ 不合规，刷新 | 结果：", code);
									input.value = "";
									lastSig = "";
									img.click();
									return;
								}
								input.value = code;
								input.dispatchEvent(new Event("input", { bubbles: true }));
								input.dispatchEvent(new Event("change", { bubbles: true }));
								console.debug("✅ 识别填充成功：", code);
							}).catch((e) => {
								console.error("❌ 识别失败", e);
							});
						}
						ensureModel().catch((e) => {
							console.error("❌ OCR 模型加载失败", e);
						});
					})();
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.contestReplayEnabled &&
				location.pathname.split("/")[1] == "contest" &&
				location.pathname.replaceAll("/", "") != "contestlist" &&
				location.pathname.replaceAll("/", "") != "contestnew"
			) {
				try {
					const createContestReplay = async function () {
						const { value: NewStartTime } = await Swal.fire({
							title: "创建重现赛",
							input: "datetime-local",
							inputLabel: "开始时间",
							inputPlaceholder: "请选择开始时间",
						});
						console.debug(NewStartTime);
						if (NewStartTime) {
							try {
								if (
									!JSON.parse(
										document.getElementById("lentille-context").innerHTML,
									).data.contestProblems.length
								) {
									throw new Error();
								}
								const contest = JSON.parse(
									document.getElementById("lentille-context").innerHTML,
								).data;
								const response = await fetch(
									"https://www.luogu.com.cn/fe/api/contest/new",
									{
										method: "POST",
										headers: {
											"Content-Type": "application/json",
											"x-csrf-token": gettoken(),
										},
										body: JSON.stringify({
											settings: {
												description: contest.contest.description,
												name: contest.contest.name + " 的重现赛",
												ruleType: contest.contest.method,
												rated: false,
												visibilityType: 5,
												invitationCodeType: 1,
												ratingGroup: null,
												startTime: new Date(NewStartTime).getTime() / 1000,
												endTime:
													new Date(NewStartTime).getTime() / 1000 +
													contest.contest.endTime -
													contest.contest.startTime,
											},
										}),
									},
								);
								if (response.ok) {
									const result = await response.json();
									let scores = {};
									for (let pid of contest.contestProblems) {
										scores[pid.problem.pid] = pid.problem.fullScore || 100;
									}
									const response2 = await fetch(
										"https://www.luogu.com.cn/fe/api/contest/editProblem/" +
										result.id,
										{
											method: "POST",
											headers: {
												"Content-Type": "application/json",
												"x-csrf-token": gettoken(),
											},
											body: JSON.stringify({
												pids: contest.contestProblems.map(
													(pid) => pid.problem.pid,
												),
												scores,
											}),
										},
									);
									if (response2.ok) {
										await Swal.fire(
											"创建成功",
											'重现赛已创建<a href="https://www.luogu.com.cn/contest/' +
											result.id +
											'">点击跳转</a>',
											"success",
										);
									} else {
										await Swal.fire("创建失败", "请稍后重试", "error");
									}
								} else {
									await Swal.fire("创建失败", "请稍后重试", "error");
								}
							} catch (e) {
								console.error("❌ 创建失败", e);
								await Swal.fire("创建失败", "请稍后重试", "error");
							}
						}
					};
					addKeydownListener(function (event) {
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (location.pathname.split("/")[1] !== "contest") return;
						if (event.code === "KeyC" && (event.ctrlKey || event.metaKey) && event.altKey) {
							event.preventDefault();
							createContestReplay();
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.runCommandEnabled) {
				try {
					(async function ($) {
						"use strict";
						$(async function () {
							const uniqueStyle = `
.cmd-exec-container{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:999999;display:none;opacity:0;transition:opacity 0.2s}
.cmd-exec-main{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:min(700px,100% - 20px);display:flex;flex-direction:column;gap:12px}
.cmd-input-box{width:100%;height:50px;position:relative}
.cmd-input{width:100%;height:100%;background:transparent;border:2px solid #aaa;border-radius:6px;padding:0 18px;font-size:18px;color:#fff;outline:none;box-sizing:border-box}
.cmd-input:focus{border-color:#fff}
.cmd-content{max-height:450px;overflow-y:auto;color:#fff;font-size:16px;padding:8px}
.cmd-line{margin:2px 0}
.cmd-output{color:#aaa}
    `;
							const uiHtml = `
      <style>${uniqueStyle}</style>
      <div class="cmd-exec-container">
        <div class="cmd-exec-main">
          <div class="cmd-input-box">
            <input class="cmd-input" placeholder="输入命令..." autocomplete="off">
          </div>
          <div class="cmd-content"></div>
        </div>
      </div>
    `;
							$("body").append(uiHtml);
							let isOpen = false;
							const $container = $(".cmd-exec-container");
							const $input = $(".cmd-input");
							const $content = $(".cmd-content");
							function showCmd() {
								isOpen = true;
								$container.css("display", "block");
								setTimeout(() => $container.css("opacity", "1"), 20);
								$input.focus().val("");
								$content.empty();
							}
							function hideCmd() {
								isOpen = false;
								$container.css("opacity", "0");
								setTimeout(() => $container.css("display", "none"), 200);
							}
							$container.click((e) => {
								if (e.target === $container[0]) hideCmd();
							});
							$(document).keydown((e) => {
								if (
									(e.ctrlKey || e.metaKey) &&
									(e.key === "k" || e.key === "K")
								) {
									e.preventDefault();
									isOpen ? hideCmd() : showCmd();
								}
								if (isOpen && e.key === "Escape") hideCmd();
							});
							function printOutput(text) {
								$content.append(`<div class="cmd-line cmd-output">${text.replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</div>`);
								$content.scrollTop($content[0].scrollHeight);
							}
							async function onCommandEnter(cmd) {
								$content.append(`<div class="cmd-line">> ${cmd}</div>`);
								$content.scrollTop($content[0].scrollHeight);
								let command = cmd.trim().split(" ");
								if (command.length == 0) return;
								let type = command[0].toLowerCase();
								if (type == "goto") {
									if (!command[1]) {
										printOutput("参数错误");
										return;
									}
									printOutput("运行成功，正在跳转页面");
									location.replace(command.slice(1).join(' '));
									return;
								}
								if (type == "discuss") {
									if (!command[1] || !parseInt(command[1]) || parseInt(command[1]) <= 0) {
										printOutput("参数错误");
										return;
									}
									printOutput("运行成功，正在跳转页面");
									location.replace("https://www.luogu.com.cn/discuss/" + command[1]);
									return;
								}
								if (type == "discusssection") {
									if (!(command[1] in ["", "siteaffairs", "problem", "academics"])) {
										printOutput("参数错误");
										return;
									}
									if (command[1] == "") {
										printOutput("运行成功，正在跳转页面");
										location.replace("https://www.luogu.com.cn/discuss/");
										return;
									} else {
										printOutput("运行成功，正在跳转页面");
										location.replace("https://www.luogu.com.cn/discuss?forum=" + command[1]);
										return;
									}
								}
								if (type == "problem") {
									if (!command[1]) {
										printOutput("参数错误");
										return;
									}
									location.replace("https://www.luogu.com.cn/problem/" + command[1]);
									return;
								}
								if (type == "uid") {
									if (!command[1] || !parseInt(command[1]) || parseInt(command[1]) <= 0) {
										printOutput("参数错误");
										return;
									}
									printOutput("运行成功，正在跳转页面");
									location.replace("https://www.luogu.com.cn/user/" + command[1]);
									return;
								}
								if (type == "uname") {
									if (!command[1]) {
										printOutput("参数错误");
										return;
									}
									printOutput("运行成功，正在跳转页面");
									const response = await fetch("https://www.luogu.com.cn/api/user/search?keyword=" + command[1]);
									const data = await response.json();
									if (data["users"].length == 0) {
										printOutput("找不到用户");
									} else {
										location.replace("https://www.luogu.com.cn/user/" + data["users"][0]["uid"]);
									}
									return;
								}
								if (type == "help") {
									if (command[1]) {
										switch (command[1]) {
											case "goto":
												printOutput("跳转到指定页面")
												printOutput("goto <url:String>");
												break;
											case "help":
												printOutput("显示帮助信息");
												printOutput("help [command:String]");
												break;
											case "discuss":
												printOutput("跳转到指定讨论");
												printOutput("discuss <did:PositiveInteger>");
												break;
											case "discusssection":
												printOutput("跳转到指定讨论板块");
												printOutput("discusssection <forum:String In [\"\",\"siteaffairs\",\"problem\",\"academics\"]>");
												break;
											case "uid":
												printOutput("根据用户 ID 跳转到指定用户");
												printOutput("uid <uid:PositiveInteger>");
												break;
											case "uname":
												printOutput("根据用户名跳转到指定用户");
												printOutput("uname <uname:String>");
												break;
											case "problem":
												printOutput("跳转到指定问题");
												printOutput("problem <pid:String>");
												break;
											default:
												printOutput("未知命令");
												break;
										}
									} else {
										printOutput("help [command:String]");
										printOutput("goto <url:String>");
										printOutput("discuss <did:PositiveInteger>");
										printOutput("discusssection <forum:String>");
										printOutput("uid <uid:PositiveInteger>");
										printOutput("uname <uname:String>");
										printOutput("problem <pid:String>");
									}
									return;
								}
								printOutput("未知命令");
							}
							$input.keydown((e) => {
								if (e.key === "Enter") {
									const cmd = $input.val().trim();
									if (!cmd) return;
									onCommandEnter(cmd);
									$input.val("");
								}
							});
						});
					})(jQuery);
				} catch (e) {
					console.debug(e);
				}
			}
			function renderCommentManagement(containerId) {
				GM_addStyle(`
			        .mark-item {
			            display: flex;
			            justify-content: space-between;
			            align-items: center;
			            padding: 6px 0;
			            border-bottom: 1px solid #00000000;
			        }
			        .aml-mark-edit-btn,
			        .aml-mark-del-btn {
			            padding: 4px 8px;
			            color: #fff;
			            border: none;
			            border-radius: 4px;
			            cursor: pointer;
			            font-size: 12px;
			            margin-left: 5px;
			        }
			        .aml-mark-edit-btn {
			            background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
			        }
			        .aml-mark-del-btn {
			            background: linear-gradient(135deg, #ef4444, #f97316) !important;
			        }
			    `);
				const container = document.getElementById(containerId);
				if (!container) return;
				container.innerHTML = '';
				const data = GM_getValue("MARK", {});
				const listWrap = document.createElement("div");
				const keys = Object.keys(data);
				if (keys.length === 0) {
					listWrap.innerHTML = "<div style='padding:6px 0;color:#999'>暂无用户标记</div>";
				} else {
					keys.forEach(uid => {
						const item = document.createElement("div");
						item.className = "mark-item";
						const spanText = document.createElement("span");
						spanText.innerText = `ID:${uid} → ${data[uid]}`;
						spanText.style.color = "#6366f1";
						const editBtn = document.createElement("button");
						editBtn.className = "aml-mark-edit-btn";
						editBtn.innerText = "修改";
						editBtn.onclick = async function () {
							const result = await Swal.fire({
								title: "修改标记",
								input: "text",
								inputLabel: "请输入新的标记内容",
								inputValue: data[uid] || "",
								showCancelButton: true,
								confirmButtonText: "确定",
								cancelButtonText: "取消",
								inputValidator: (value) => {
									if (!value || value.trim() === "") {
										return "标记内容不能为空！";
									}
								}
							});
							if (result.isConfirmed) {
								const newText = result.value.trim();
								let markData = GM_getValue("MARK", {});
								markData[uid] = newText;
								GM_setValue("MARK", markData);
								renderCommentManagement(containerId);
								await Swal.fire({
									title: "成功",
									text: "标记已更新",
									icon: "success",
									confirmButtonText: "确定",
								});
							}
						};
						const delBtn = document.createElement("button");
						delBtn.className = "aml-mark-del-btn";
						delBtn.innerText = "删除";
						delBtn.onclick = async function () {
							const result = await Swal.fire({
								title: "确认删除",
								text: `确定要删除用户 ${uid} 的标记吗？`,
								icon: "warning",
								showCancelButton: true,
								confirmButtonText: "确定",
								cancelButtonText: "取消"
							});
							if (result.isConfirmed) {
								let markData = GM_getValue("MARK", {});
								delete markData[uid];
								GM_setValue("MARK", markData);
								renderCommentManagement(containerId);
								await Swal.fire({
									title: "成功",
									text: "标记已删除",
									icon: "success",
									confirmButtonText: "确定",
								});
							}
						};
						const btnGroup = document.createElement("div");
						btnGroup.style.display = "flex";
						btnGroup.style.gap = "5px";
						btnGroup.appendChild(editBtn);
						btnGroup.appendChild(delBtn);
						item.appendChild(spanText);
						item.appendChild(btnGroup);
						listWrap.appendChild(item);
					});
				}
				const uidInput = document.createElement("input");
				uidInput.id = "aml-mark-input";
				uidInput.type = "text";
				uidInput.placeholder = "输入用户ID（仅限数字）";
				const textInput = document.createElement("input");
				textInput.id = "aml-mark-input";
				textInput.type = "text";
				textInput.placeholder = "输入标记内容";
				const addBtn = document.createElement("button");
				addBtn.className = "aml-primary-btn";
				addBtn.innerText = "添加/更新标记";
				addBtn.onclick = async function () {
					const uid = uidInput.value.trim();
					const txt = textInput.value.trim();
					if (isNaN(uid) || uid === "") {
						await Swal.fire({
							title: "错误",
							text: "请输入有效的数字ID",
							icon: "error",
							confirmButtonText: "确定",
						});
						return;
					}
					if (txt === "") {
						await Swal.fire({
							title: "错误",
							text: "标记内容不能为空",
							icon: "error",
							confirmButtonText: "确定",
						});
						return;
					}
					let markData = GM_getValue("MARK", {});
					markData[uid] = txt;
					GM_setValue("MARK", markData);
					uidInput.value = "";
					textInput.value = "";
					renderCommentManagement(containerId);
					await Swal.fire({
						title: "成功",
						text: "标记已更新",
						icon: "success",
						confirmButtonText: "确定",
					});
				};
				container.appendChild(listWrap);
				container.appendChild(uidInput);
				container.appendChild(textInput);
				container.appendChild(addBtn);
			}
			if (currentAMLSettings.userMarkEnabled && location.pathname.startsWith("/user/")) {
				try {
					const data = JSON.parse(document.getElementById('lentille-context').innerHTML);
					const uid = data.data.user.uid;
					if (!uid || isNaN(uid)) return;
					const currentUserId = getCurrentUserId();
					if (true) {
						const mark = GM_getValue("MARK", {})[uid];
						const userContainer = document.querySelector(".luogu-username.user-name");
						if (userContainer) {
							const usernameSpan = userContainer.querySelector("span:first-child");
							if (usernameSpan) {
								const originalName = data.data.user.name;
								usernameSpan.textContent = mark ? originalName + " (" + mark + ")" : originalName;
								const existingBtn = userContainer.querySelector('.user-mark-edit-btn');
								if (existingBtn) existingBtn.remove();
								const editBtn = document.createElement("span");
								editBtn.className = 'user-mark-edit-btn';
								editBtn.innerHTML = '<i class="fas fa-edit" style="font-size: 1.1em; color: #ffffff;"></i>';
								editBtn.style.cssText = 'cursor:pointer;margin-left:8px;padding:3px 6px;border-radius:4px;background-color:#4a90d9;border:1px solid #4a90d9;';
								editBtn.onmouseenter = () => {
									editBtn.style.backgroundColor = "#3a7bc8";
									editBtn.style.borderColor = "#3a7bc8";
								};
								editBtn.onmouseleave = () => {
									editBtn.style.backgroundColor = "#4a90d9";
									editBtn.style.borderColor = "#4a90d9";
								};
								editBtn.onclick = async function (e) {
									e.stopPropagation();
									const result = await Swal.fire({
										title: "修改标记",
										input: "text",
										inputLabel: `请输入给 ${originalName} 的标记：`,
										inputValue: mark || "",
										showCancelButton: true,
										confirmButtonText: "确定",
										cancelButtonText: "取消",
										inputValidator: (value) => null
									});
									if (result.isConfirmed) {
										const newMark = result.value ? result.value.trim() : "";
										let markData = GM_getValue("MARK", {});
										if (newMark === "") {
											delete markData[uid];
										} else {
											markData[uid] = newMark;
										}
										GM_setValue("MARK", markData);
										usernameSpan.textContent = newMark ? originalName + " (" + newMark + ")" : originalName;
										await Swal.fire({
											title: "成功",
											text: "标记已更新",
											icon: "success",
											confirmButtonText: "确定"
										});
									}
								};
								userContainer.appendChild(editBtn);
							}
						}
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.userEloColorEnabled && location.pathname.startsWith('/user/')) {
				try {
					const username = document.querySelector(
						"#app > div.main-container.lside-nav > main > div > div.l-card > div.user-header-top > div.user-info.desktop-layout > div.luogu-username.user-name > span:nth-child(1)",
					);
					if (!username) {
						return;
					}
					const ctx = document.getElementById("lentille-context");
					const data = ctx ? JSON.parse(ctx.innerHTML).data || {} : {};
					const user = data.user || {};
					// 洛谷官方配色：Cheater→yellow-4, Gray→grey-3, Blue→blue-3,
					// Green→green-3, Orange→orange-3, Red→pink-3, Purple→purple-3
					const COLOR_MAP = {
						Cheater: "#e0a020",
						Gray: "#bfbfbf",
						Blue: "#0e90d2",
						Green: "#5eb95e",
						Orange: "#e67e22",
						Red: "#e74c3c",
						Purple: "#9d3dcf",
					};
					// 等级分仅用于 title 提示，配色一律以洛谷官方咕值颜色为准
					const eloList = Array.isArray(data.elo) ? data.elo : [];
					const latestElo =
						(eloList.find((e) => e && e.latest) || eloList[0] || {}).rating ??
						user.eloValue ??
						null;
					const color = COLOR_MAP[user.color] || "#bfbfbf";
					username.style.color = color;
					username.title =
						latestElo != null
							? `咕值颜色：${user.color || "Gray"} | Elo: ${latestElo}`
							: `咕值颜色：${user.color || "Gray"}`;
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.live2DEnabled && !live2DInited) {
				live2DInited = true;
				(function () {
					const CDN = 'https://fastly.jsdelivr.net/npm/live2d-widgets@1.0.1/dist/';
					const L2D_CONFIG = {
						waifuPath: CDN + 'waifu-tips.json',
						cubism2Path: CDN + 'live2d.min.js',
						cubism5Path: 'https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js',
						tools: ['switch-model', 'switch-texture', 'photo', 'info'],
						logLevel: 'warn',
						drag: false
					};
					const CUSTOM_MODELS = null;
					const GH_MIRROR = 'https://cdn.amlg.top/amlg/live2dapi/';
					const L2D_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;
					const L2D_CACHE_DB = 'aml_l2d_cache';
					const L2D_CACHE_STORE = 'files';
					const l2dInflight = Object.create(null);
					function openCacheDB() {
						return new Promise(function (resolve, reject) {
							var req = indexedDB.open(L2D_CACHE_DB, 1);
							req.onupgradeneeded = function () {
								var db = req.result;
								if (!db.objectStoreNames.contains(L2D_CACHE_STORE)) {
									db.createObjectStore(L2D_CACHE_STORE, { keyPath: 'url' });
								}
							};
							req.onsuccess = function () { resolve(req.result); };
							req.onerror = function () { reject(req.error); };
						});
					}
					function readCache(url) {
						return openCacheDB().then(function (db) {
							return new Promise(function (resolve, reject) {
								var tx = db.transaction(L2D_CACHE_STORE, 'readonly');
								var req = tx.objectStore(L2D_CACHE_STORE).get(url);
								req.onsuccess = function () {
									var entry = req.result;
									if (!entry) return resolve(null);
									if (Date.now() - entry.ts > L2D_CACHE_TTL) return resolve(null);
									var data = entry.data;
									if (!data || !data.byteLength) return resolve(null);
									if (/\.json($|\?)/i.test(url)) {
										try {
											JSON.parse(new TextDecoder('utf-8').decode(new Uint8Array(data)));
										} catch (err) {
											db.transaction(L2D_CACHE_STORE, 'readwrite').objectStore(L2D_CACHE_STORE).delete(url);
											return resolve(null);
										}
									}
									resolve(data);
								};
								req.onerror = function () { reject(req.error); };
							});
						}).catch(function () { return null; });
					}
					function writeCache(url, data) {
						if (data && data.buffer && data.byteOffset !== undefined) {
							data = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
						}
						openCacheDB().then(function (db) {
							return new Promise(function (resolve, reject) {
								var tx = db.transaction(L2D_CACHE_STORE, 'readwrite');
								tx.objectStore(L2D_CACHE_STORE).put({ url: url, ts: Date.now(), data: data });
								tx.oncomplete = function () { resolve(); };
								tx.onerror = function () { reject(tx.error); };
							});
						}).catch(function () { });
					}
					function normalizeUrl(url) {
						if (!/^https?:/i.test(url)) return url;
						if (url.indexOf(GH_MIRROR) === 0) return url;
						url = url.replace(/^https:\/\/(?:fastly|cdn)\.jsdelivr\.net\/gh\/fghrsh\/live2d_api\//, GH_MIRROR);
						url = url.replace(/^https:\/\/raw\.githubusercontent\.com\/fghrsh\/live2d_api\/(?:\d+\.\d+\.\d+\/)?/, GH_MIRROR);
						return url;
					}
					function gmFetch(url) {
						url = normalizeUrl(url);
						if (l2dInflight[url]) return l2dInflight[url];
						var p = readCache(url).then(function (cached) {
							if (cached) return cached;
							return new Promise(function (resolve, reject) {
								GM_xmlhttpRequest({
									method: 'GET',
									url: url,
									timeout: 20000,
									responseType: 'arraybuffer',
									onload: function (r) {
										if (r.status >= 200 && r.status < 300) {
											var buf = r.response;
											var valid = buf && buf.byteLength > 0;
											if (valid && /\.json($|\?)/i.test(url)) {
												try {
													JSON.parse(new TextDecoder('utf-8').decode(new Uint8Array(buf)));
												} catch (err) {
													valid = false;
												}
											}
											if (valid) {
												writeCache(url, buf);
												resolve(buf);
											} else {
												console.error('[L2D] 响应内容无效 ' + r.status + ' ' + url);
												reject(new Error('INVALID ' + url));
											}
										} else {
											console.error('[L2D] GM 拉取失败 HTTP ' + r.status + ' ' + url);
											reject(new Error('HTTP ' + r.status + ' ' + url));
										}
									},
									onerror: function () {
										console.error('[L2D] GM 网络错误 ' + url);
										reject(new Error('NETWORK ' + url));
									},
									ontimeout: function () {
										console.error('[L2D] GM 超时 ' + url);
										reject(new Error('TIMEOUT ' + url));
									}
								});
							});
						});
						l2dInflight[url] = p;
						p.then(function () { delete l2dInflight[url]; }, function () { delete l2dInflight[url]; });
						return p;
					}
					function gmText(url) {
						return gmFetch(url).then(function (buf) {
							var bytes = new Uint8Array(buf);
							try {
								return new TextDecoder('utf-8').decode(bytes);
							} catch (e) {
								var s = '';
								var CHUNK = 0x8000;
								for (var i = 0; i < bytes.length; i += CHUNK) {
									s += String.fromCharCode.apply(null, bytes.subarray(i, i + CHUNK));
								}
								return s;
							}
						});
					}
					function demodule(code, moduleUrl) {
						var out = code.replace(/import\{([^}]*)\}from"([^"]+)"/g, function (m, names, from) {
							var abs = new URL(from, moduleUrl).href;
							var destructured = names.replace(/(\w+)\s+as\s+(\w+)/g, function (mm, v, k) {
								return v + ':' + k;
							});
							return 'const{' + destructured + '}=window.__l2dExports[' + JSON.stringify(abs) + '];';
						});
						out = out.replace(/export\{([^}]*)\};/g, function (m, body) {
							var named = body.replace(/(\w+)\s+as\s+(\w+)/g, function (mm, v, k) {
								return k + ':' + v;
							});
							return 'window.__l2dExports[' + JSON.stringify(moduleUrl) + ']={' + named + '};';
						});
						out = out.replace(/import\(/g, '__l2dImport(');
						out = out.replace(
							's=document.createElement("script"),s.src=e,s&&(s.onload=()=>t(e),s.onerror=()=>o(e),document.head.appendChild(s))',
							'__l2dLoadScript(e).then(()=>t(e),o)'
						);
						return out;
					}
					window.__l2dExports = window.__l2dExports || {};
					var __l2dBase = CDN + 'waifu-tips.js';
					function __l2dImport(url) {
						var full = /^https?:/i.test(url) ? url : new URL(url, __l2dBase).href;
						return gmText(full).then(function (code) {
							if (/^\s*</.test(code)) {
								throw new Error('非 JS 内容（可能 404 或 CDN 错误页）: ' + full);
							}
							__l2dBase = full;
							if (/export\{/.test(code) || /import\{/.test(code)) {
								var conv = demodule(code, full);
								eval(conv);
								return window.__l2dExports[full] || {};
							}
							eval(code);
							return {};
						});
					}
					function __l2dLoadScript(url) {
						return __l2dImport(url).then(function () { return url; });
					}
					window.__l2dImport = __l2dImport;
					window.__l2dLoadScript = __l2dLoadScript;
					var NativeFetch = window.fetch ? window.fetch.bind(window) : null;
					window.fetch = function (input, init) {
						var url = typeof input === 'string' ? input : (input && input.url) || '';
						if (/^https?:/i.test(url)) {
							return gmFetch(url).then(function (buf) {
								return new Response(buf, { status: 200, statusText: 'OK' });
							});
						}
						if (NativeFetch) return NativeFetch(input, init);
						return Promise.reject(new Error('fetch disabled for ' + url));
					};
					var NativeImage = window.Image;
					function gmImage() {
						var canvas = document.createElement('canvas');
						var listeners = [];
						var completed = false;
						var currentSrc = '';
						var origAdd = canvas.addEventListener.bind(canvas);
						canvas.addEventListener = function (type, cb, opts) {
							if (type === 'load') { listeners.push(cb); return; }
							return origAdd(type, cb, opts);
						};
						canvas.removeEventListener = function (type, cb, opts) {
							if (type === 'load') {
								listeners = listeners.filter(function (x) { return x !== cb; });
								return;
							}
							return origAdd(type, cb, opts);
						};
						Object.defineProperty(canvas, 'crossOrigin', { value: 'anonymous', writable: true });
						Object.defineProperty(canvas, 'complete', { get: function () { return completed; } });
						Object.defineProperty(canvas, 'naturalWidth', {
							get: function () { return canvas.width; },
							configurable: true
						});
						Object.defineProperty(canvas, 'naturalHeight', {
							get: function () { return canvas.height; },
							configurable: true
						});
						Object.defineProperty(canvas, 'src', {
							get: function () { return currentSrc; },
							set: function (url) {
								currentSrc = url;
								if (!url) return;
								gmFetch(url)
									.then(function (buf) { return createImageBitmap(new Blob([buf])); })
									.then(function (bmp) {
										canvas.width = bmp.width;
										canvas.height = bmp.height;
										var ctx = canvas.getContext('2d');
										if (ctx) ctx.drawImage(bmp, 0, 0);
										completed = true;
										if (typeof canvas.onload === 'function') {
											try { canvas.onload(); } catch (e) { }
										}
										listeners.slice().forEach(function (cb) {
											try { cb(); } catch (e) { }
										});
									})
									.catch(function () {
										if (typeof canvas.onerror === 'function') {
											try { canvas.onerror(); } catch (e) { }
										}
									});
							}
						});
						return canvas;
					}
					window.Image = gmImage;
					window.Image.prototype = NativeImage.prototype;
					function injectCSS(cssText) {
						if (typeof CSSStyleSheet !== 'undefined' && 'replaceSync' in CSSStyleSheet.prototype) {
							var sheet = new CSSStyleSheet();
							sheet.replaceSync(cssText);
							document.adoptedStyleSheets = Array.prototype.slice.call(document.adoptedStyleSheets || []).concat(sheet);
							return;
						}
						var style = document.createElement('style');
						document.head.appendChild(style);
						var rules = cssText.match(/[^{}]+{[^}]+}/g) || [];
						for (var i = 0; i < rules.length; i++) {
							try { style.sheet.insertRule(rules[i].trim()); } catch (e) { }
						}
					}
					window.addEventListener('unhandledrejection', function (ev) {
						var r = ev.reason;
						console.error('[L2D] 未捕获的 Promise 失败:', r && r.message ? r.message : r);
						ev.preventDefault();
					});
					__l2dImport(CDN + 'waifu-tips.js')
						.then(function () {
							if (typeof window.initWidget !== 'function') {
								console.error('[L2D] initWidget 未定义');
								return;
							}
							if (CUSTOM_MODELS) {
								L2D_CONFIG.waifuPath = undefined;
								L2D_CONFIG.models = CUSTOM_MODELS;
							}
							window.initWidget(L2D_CONFIG);
						})
						.catch(function (e) {
							console.error('[L2D] 初始化失败', e);
						});
					gmText(CDN + 'waifu.css').then(injectCSS).catch(function (e) {
						console.error('[L2D] CSS 加载失败', e);
					});
					GM_addStyle('#waifu{left:64px !important;}#waifu-toggle{display:none !important;left:80px !important;}');
				})();
			}
			if (currentAMLSettings.benbenctrlenterEnabled && !benbenctrlenterInited) {
				try {
					benbenctrlenterInited = true;
					addManagedEventListener(document, "keyup", function (event) {
						const isCtrlOrCommand = event.ctrlKey || event.metaKey;
						if (
							isCtrlOrCommand &&
							event.key === "Enter" &&
							document.activeElement &&
							document.activeElement.id === "feed-content"
						) {
							document.getElementById("feed-submit").click();
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.extendTaskEnabled && location.pathname == "/") {
				try {
					if (document.querySelector(".tasklist-item")) {
						let pidList = [];
						let tasklist = document.querySelectorAll(".tasklist-item");
						for (let i = 0; i < tasklist.length; i++) {
							let task = tasklist[i];
							let pid = task.getAttribute("data-pid");
							if (!pidList.includes(pid)) {
								pidList.push(pid);
							}
							let accepted =
								task.children[0].children[0].children[0].className ==
								"lg-fg-green";
							if (accepted) {
								console.debug("Task " + pid + " accepted.");
								task.remove();
								pidList.remove(pid);
							}
						}
						if (pidList.length != 0) {
							const parser = new DOMParser();
							const doc = parser.parseFromString(
								`<button name="task-random" style="margin-left: .5em;" class="am-btn am-btn-sm am-btn-primary lg-right">随机</button>`,
								"text/html",
							).body.firstElementChild;
							doc.onclick = async function () {
								Swal.fire({
									title: "正在跳题",
									text: "请稍候",
									allowOutsideClick: false,
									allowEscapeKey: false,
									didOpen: () => {
										Swal.showLoading();
									},
								});
								let pid = pidList[Math.floor(Math.random() * pidList.length)];
								location.replace("https://www.luogu.com.cn/problem/" + pid);
							};
							document
								.querySelector(".tasklist-item")
								.parentElement.children[0].children[0].before(doc);
						}
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.discussListLengthEnabled &&
				location.pathname == "/"
			) {
				try {
					let removenum = 16 - currentAMLSettings.discussListLength;
					for (let i = 0; i < removenum; i++) {
						document
							.getElementsByClassName(
								"am-panel lg-index-contest am-panel-primary",
							)
						[
							document.getElementsByClassName(
								"am-panel lg-index-contest am-panel-primary",
							).length - 1
						].remove();
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.vscodeLuoguEnabled &&
				location.pathname.startsWith("/problem/") &&
				location.pathname.split("/").length == 3 &&
				location.pathname.replaceAll("/", "") != "problemlist" &&
				!location.hash
			) {
				try {
					addKeydownListener(function (event) {
						let search = new URLSearchParams(location.search);
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (!location.pathname.startsWith("/problem/") || location.pathname.split("/").length != 3) return;
						if (event.code === "KeyV" && (event.ctrlKey || event.metaKey) && (event.altKey || event.optionKey)) {
							Swal.fire({
								icon: "info",
								title: "正在跳转",
								html: "请稍后...",
								showLoading: true,
								allowEscapeClick: false,
								allowOutsideClick: false,
								showCancelButton: false,
								showConfirmButton: false,
							});
							if (search.get("contestId")) {
								GM_xmlhttpRequest({
									method: "GET",
									url:
										"http://127.0.0.1:" +
										currentAMLSettings.vscodePort +
										"/problem/" +
										location.pathname.split("/")[2] +
										"/" +
										search.get("contestId"),
									timeout: 10000,
									onload: async function () {
										await Swal.fire({
											title: "跳转成功",
											html: "请打开 VSCode 查看",
											icon: "success",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
									},
									ontimeout: async function () {
										await Swal.fire({
											title: "跳转失败",
											html: "请检查 VSCode 插件是否已安装且 VSCode 已启动",
											icon: "error",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
									},
									onerror: async function () {
										await Swal.fire({
											title: "跳转失败",
											html: "请检查 VSCode 插件是否已安装且 VSCode 已启动",
											icon: "error",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
									},
								});
							} else {
								GM_xmlhttpRequest({
									method: "GET",
									url:
										"http://127.0.0.1:" +
										currentAMLSettings.vscodePort +
										"/problem/" +
										location.pathname.split("/")[2],
									timeout: 10000,
									onload: async function () {
										await Swal.fire({
											title: "跳转成功",
											html: "请打开 VSCode 查看",
											icon: "success",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
									},
									ontimeout: async function () {
										await Swal.fire({
											title: "跳转失败",
											html: "请检查 VSCode 插件是否已安装且 VSCode 已启动",
											icon: "error",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
									},
									onerror: async function () {
										await Swal.fire({
											title: "跳转失败",
											html: "请检查 VSCode 插件是否已安装且 VSCode 已启动",
											icon: "error",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
									},
								});
							}
						};
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.vscodeLuoguEnabled &&
				location.pathname.startsWith("/contest/") &&
				location.pathname.replaceAll("/", "") != "contestlist"
			) {
				try {
					addKeydownListener(function (event) {
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (!location.pathname.startsWith("/contest/")) return;
						if (event.code === "KeyV" && (event.ctrlKey || event.metaKey) && (event.altKey || event.optionKey)) {
							Swal.fire({
								icon: "info",
								title: "正在跳转",
								html: "请稍后...",
								showLoading: true,
								allowEscapeClick: false,
								allowOutsideClick: false,
								showCancelButton: false,
								showConfirmButton: false,
							});
							GM_xmlhttpRequest({
								method: "GET",
								url:
									"http://127.0.0.1:" +
									currentAMLSettings.vscodePort +
									"/contest/" +
									location.pathname.split("/")[2],
								timeout: 10000,
								onload: async function () {
									await Swal.fire({
										title: "跳转成功",
										html: "请打开 VSCode 查看",
										icon: "success",
										showCancelButton: true,
										confirmButtonText: "确定",
										cancelButtonText: "取消",
									});
								},
								ontimeout: async function () {
									await Swal.fire({
										title: "跳转失败",
										html: "请检查 VSCode 插件是否已安装且 VSCode 已启动",
										icon: "error",
										showCancelButton: true,
										confirmButtonText: "确定",
										cancelButtonText: "取消",
									});
								},
								onerror: async function () {
									await Swal.fire({
										title: "跳转失败",
										html: "请检查 VSCode 插件是否已安装且 VSCode 已启动",
										icon: "error",
										showCancelButton: true,
										confirmButtonText: "确定",
										cancelButtonText: "取消",
									});
								},
							});
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.codeforcesOriginDifEnabled) {
				try {
					let CFProblem = GM_getValue("CFProblemCache", {});
					let CacheTime = GM_getValue("CFProblemCacheTime", 0);
					function getUTCTime() {
						let d1 = new Date();
						let d2 = new Date(
							d1.getUTCFullYear(),
							d1.getUTCMonth(),
							d1.getUTCDate(),
							d1.getUTCHours(),
							d1.getUTCMinutes(),
							d1.getUTCSeconds(),
						);
						return Date.parse(d2);
					}
					if (getUTCTime() - 24 * 60 * 60 * 1000 >= CacheTime) {
						GM_xmlhttpRequest({
							method: "GET",
							url: "https://codeforces.com/api/problemset.problems",
							timeout: 10000,
							responseType: "json",
							onload: function (response) {
								if (response.status >= 200 && response.status < 300) {
									const result__ = response.response;
									console.debug("数据获取成功：", result__);
									if (result__["status"] == "OK") {
										let result = result__.result.problems;
										GM_setValue("CFProblemCache", result);
										GM_setValue("CFProblemCacheTime", getUTCTime());
									} else {
										console.error("Codeforce API 异常");
									}
								} else {
									console.error("请求返回错误状态码：", response.status);
								}
							},
							onerror: function (error) {
								console.error("请求失败：", error);
							},
							ontimeout: function () {
								console.error("请求超时");
							},
						});
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.codeforcesOriginDifEnabled &&
				location.pathname.startsWith("/problem/CF")
			) {
				try {
					console.debug("Codeforces 原题难度显示功能触发");
					console.debug(
						JSON.parse(document.getElementById("lentille-context").innerHTML).data
							.problem.vjudge.id,
					);
					let CFProblem = GM_getValue("CFProblemCache", {});
					for (let i of CFProblem) {
						if (
							i.contestId + i.index ==
							JSON.parse(document.getElementById("lentille-context").innerHTML)
								.data.problem.vjudge.id
						) {
							console.debug(i);
							if (i.rating) {
								console.debug(i);
								async function rrr(i) {
									console.debug("正在等待题目难度加载...");
									const getDiffText = () => {
										const res = document.evaluate('//div[@class="l-flex-info-row"][./span[text()="难度"]]/a', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE).singleNodeValue;
										if (!res) return null;
										const s = res.querySelector("span");
										return s?.innerHTML ?? null;
									};
									while (
										!getDiffText()
									) {
										await new Promise((resolve) => setTimeout(resolve, 500));
									}
									console.debug("开始显示难度");
									document.evaluate('//div[@class="l-flex-info-row"][./span[text()="难度"]]/a', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE).singleNodeValue
										.querySelector("span").innerHTML = i.rating;
								}
								rrr(i);
							}
							break;
						}
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.autoO2Enabled &&
				location.pathname.startsWith("/problem/")
			) {
				try {
					if (
						location.hash == "#ide" &&
						!document.querySelector("[id=LCheck-4]").checked
					) {
						let O2INPUT = document.querySelector("[for=LCheck-4]");
						O2INPUT.click();
					} else if (
						location.hash == "#submit" &&
						!document.querySelector("[id=LCheck-5]").checked
					) {
						let O2INPUT = document.querySelector("[for=LCheck-5]");
						O2INPUT.click();
					}
				} catch (e) {
					console.debug(e);
				}
			}
			function setupProblemBackgroundFold() {
				const problemPath = location.pathname;
				if (!problemPath.startsWith("/problem/")) return;
				if (/^\/problem\/(list|solution|statistics|discuss)/.test(problemPath)) return;
				const threshold =
					Number(currentAMLSettings.problemBackgroundFoldThreshold) || 0;

				document.querySelectorAll("h2, h3, h4").forEach((heading) => {
					if (heading.dataset.amlBgFold) return;
					const headingText = (heading.textContent || "")
						.replace(/#+\s*$/, "")
						.trim();
					if (headingText !== "题目背景") return;

					const siblings = [];
					let node = heading.nextElementSibling;
					while (node && !["H2", "H3", "H4"].includes(node.tagName)) {
						siblings.push(node);
						node = node.nextElementSibling;
					}
					if (siblings.length === 0) {
						heading.dataset.amlBgFold = "skip";
						return;
					}

					const length = siblings.reduce(
						(sum, el) => sum + (el.textContent || "").length,
						0,
					);
					const autoFold = threshold > 0 && length > threshold;

					const wrapper = document.createElement("div");
					wrapper.className = "aml-bg-fold-content";
					wrapper.style.display = autoFold ? "none" : "";
					heading.after(wrapper);
					siblings.forEach((el) => wrapper.appendChild(el));

					const spacer = document.createElement("br");
					spacer.className = "aml-bg-fold-spacer";
					spacer.style.display = autoFold ? "" : "none";
					wrapper.after(spacer);

					const button = document.createElement("button");
					button.type = "button";
					button.className = "aml-bg-fold-btn";
					button.textContent = autoFold ? "▶ 展开背景" : "▼ 折叠背景";
					button.addEventListener("click", () => {
						const collapsed = wrapper.style.display === "none";
						wrapper.style.display = collapsed ? "" : "none";
						spacer.style.display = collapsed ? "none" : "";
						button.textContent = collapsed ? "▼ 折叠背景" : "▶ 展开背景";
					});
					heading.appendChild(button);
					heading.dataset.amlBgFold = "done";
				});
			}
			function unfoldProblemBackground() {
				document
					.querySelectorAll(".aml-bg-fold-content")
					.forEach((wrapper) => {
						const parent = wrapper.parentElement;
						if (!parent) return;
						while (wrapper.firstChild) {
							parent.insertBefore(wrapper.firstChild, wrapper);
						}
						wrapper.remove();
					});
				document
					.querySelectorAll(".aml-bg-fold-btn, .aml-bg-fold-spacer")
					.forEach((el) => el.remove());
				document.querySelectorAll("[data-aml-bg-fold]").forEach((el) => {
					delete el.dataset.amlBgFold;
				});
			}
			if (currentAMLSettings.problemBackgroundFoldEnabled) {
				try {
					if (typeof window.__amlBgFoldCleanup === "function") {
						window.__amlBgFoldCleanup();
					}
					let bgFoldTimer = null;
					const rescanProblemBackground = () => {
						clearTimeout(bgFoldTimer);
						bgFoldTimer = setTimeout(() => {
							try {
								setupProblemBackgroundFold();
							} catch (e) {
								console.debug(e);
							}
						}, 200);
					};
					const bgFoldObserver = new MutationObserver(
						rescanProblemBackground,
					);
					bgFoldObserver.observe(document.body, {
						childList: true,
						subtree: true,
					});
					window.__amlBgFoldCleanup = () => {
						bgFoldObserver.disconnect();
						clearTimeout(bgFoldTimer);
						window.__amlBgFoldRescan = null;
						window.__amlBgFoldUnfold = null;
						window.__amlBgFoldCleanup = null;
					};
					window.__amlBgFoldRescan = rescanProblemBackground;
					window.__amlBgFoldUnfold = unfoldProblemBackground;
					setupProblemBackgroundFold();
				} catch (e) {
					console.debug(e);
				}
			}
			const ACHIEVEMENT_RANKS = {
				1: { name: "入门", color: "#FE4C61", dark: "#FF8A96", rarity: "1" },
				2: { name: "普及-", color: "#F39C11", dark: "#FFB74D", rarity: "2" },
				3: { name: "普及", color: "#FFC116", dark: "#FFD964", rarity: "3" },
				4: { name: "普及+/提高−", color: "#52C41A", dark: "#7ED957", rarity: "4" },
				5: { name: "提高", color: "#22c5c5", dark: "#4FDBDB", rarity: "5" },
				6: { name: "提高+/省选−", color: "#3498DB", dark: "#6BB6F0", rarity: "6" },
				7: { name: "省选/NOI−", color: "#9D3DCF", dark: "#BD8BEF", rarity: "7" },
				8: { name: "NOI/NOI+/CTS", color: "#0E1D69", dark: "#8494F0", rarity: "8" },
			};
			function injectAchievementStyle() {
				if (document.getElementById("florr-achievement-style")) return;
				const style = document.createElement("style");
				style.id = "florr-achievement-style";
				style.innerHTML = `
					.florr-ach-enter { animation: florrAchSlideIn 0.6s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards; }
					.florr-ach-leaving {
						animation: florrAchSlideOut 0.4s cubic-bezier(0.6, -0.28, 0.735, 0.045) forwards !important;
						pointer-events: none;
					}
					@keyframes florrAchSlideIn { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
					@keyframes florrAchSlideOut {
						0% { transform: translateY(0); opacity: 1; }
						30% { transform: translateY(10px); opacity: 1; }
						100% { transform: translateY(-120%); opacity: 0; }
					}
					.florr-ach-glow { animation: florrAchSlideIn 0.6s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards, florrAchPulse 2s infinite ease-in-out; }
					@keyframes florrAchPulse {
						0% { box-shadow: 0 15px 50px rgba(0,0,0,0.15); }
						50% { box-shadow: 0 15px 60px rgba(52, 152, 219, 0.3); border-bottom-color: #fff; }
						100% { box-shadow: 0 15px 50px rgba(0,0,0,0.15); }
					}
					html.al-dark #florr-achievement-banner {
						background: linear-gradient(90deg, transparent 0%, rgba(27,31,39,0.98) 20%, rgba(27,31,39,0.98) 80%, transparent 100%) !important;
						box-shadow: 0 15px 50px rgba(0,0,0,0.55) !important;
					}
					html.al-dark #florr-achievement-banner .florr-ach-badge {
						background: #232833 !important;
						box-shadow: inset 0 0 20px rgba(255,255,255,0.08) !important;
					}
					html.al-dark #florr-achievement-banner .florr-ach-mission,
					html.al-dark #florr-achievement-banner .florr-ach-rank {
						color: #9aa4b2 !important;
					}
				`;
				document.head.appendChild(style);
			}
			function closeAchievementBanner(banner) {
				if (!banner || banner.classList.contains("florr-ach-leaving")) return;
				banner.classList.remove("florr-ach-enter", "florr-ach-glow");
				void banner.offsetWidth;
				banner.classList.add("florr-ach-leaving");
				setTimeout(() => {
					if (banner.parentNode) banner.remove();
				}, 400);
			}
			function launchAchievementFireworks(color) {
				if (typeof confetti !== "function") return;
				const end = Date.now() + 3000;
				(function frame() {
					confetti({
						particleCount: 3,
						angle: 60,
						spread: 55,
						origin: { x: 0, y: 0.8 },
						colors: [color, "#ffffff"],
					});
					confetti({
						particleCount: 3,
						angle: 120,
						spread: 55,
						origin: { x: 1, y: 0.8 },
						colors: [color, "#ffffff"],
					});
					if (Date.now() < end) requestAnimationFrame(frame);
				})();
			}
			function getAchievementColor(target) {
				return document.documentElement.classList.contains("al-dark") &&
					target.dark
					? target.dark
					: target.color;
			}
			function showAchievementBanner(target, pid) {
				const oldBanner = document.getElementById("florr-achievement-banner");
				if (oldBanner) oldBanner.remove();
				const rankColor = getAchievementColor(target);

				const banner = document.createElement("div");
				banner.id = "florr-achievement-banner";
				banner.setAttribute(
					"style",
					`
					position: fixed; top: 0; left: 0; width: 100%; height: 140px;
					z-index: 1000000; display: flex; align-items: center; justify-content: center;
					background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.98) 20%, rgba(255,255,255,0.98) 80%, transparent 100%);
					border-bottom: 8px solid ${rankColor};
					box-shadow: 0 15px 50px rgba(0,0,0,0.15);
					cursor: pointer;
					user-select: none;
				`,
				);
				const isHighRank = ["5", "6", "7", "8"].includes(target.rarity);
				banner.className = `florr-ach-enter ${isHighRank ? "florr-ach-glow" : ""}`;
				banner.innerHTML = `
					<div style="display: flex; align-items: center; gap: 50px; width: 95%; max-width: 1300px; justify-content: center;">
						<div style="
							flex-shrink: 0; width: 240px; height: 100px; border-radius: 20px; border: 6px solid ${rankColor};
							background: #fff; display: flex; align-items: center; justify-content: center;
							font-size: 26px; font-weight: 900; color: ${rankColor}; text-align: center;
							line-height: 1.1; padding: 0 15px; box-sizing: border-box;
							box-shadow: inset 0 0 20px ${rankColor}22;
							letter-spacing: 0.5px;
						" class="florr-ach-badge">
							${target.name}
						</div>
						<div style="text-align: left; font-family: 'Arial Black', sans-serif; min-width: 450px;">
							<div style="font-size: 16px; font-weight: 900; color: #777; letter-spacing: 4px; margin-bottom: 4px;" class="florr-ach-mission">MISSION COMPLETE</div>
							<div style="font-size: 45px; font-weight: 900; color: ${rankColor}; line-height: 1.1;">
								Destroy Target <span style="font-family: 'Courier New', Courier, monospace; letter-spacing: -1px;">${pid}</span>
							</div>
							<div style="font-size: 18px; font-weight: 400; color: #aaa; margin-top: 4px; font-family: sans-serif; letter-spacing: 2px;" class="florr-ach-rank">
								RANK: ${target.rarity.toUpperCase()}
							</div>
						</div>
					</div>`;
				document.body.appendChild(banner);
				banner.onclick = () => closeAchievementBanner(banner);
				setTimeout(() => closeAchievementBanner(banner), 7000);
			}
			function initAchievementBanner() {
				console.log("[成就横幅] 初始化/重启轮询", {
					path: location.pathname,
					enabled: currentAMLSettings.achievementBannerEnabled,
				});
				if (typeof window.__amlAchievementCleanup === "function") {
					console.log("[成就横幅] 清理上一轮轮询");
					window.__amlAchievementCleanup();
				}
				injectAchievementStyle();
				const loggedKeys = new Set();
				const logOnce = (key, ...args) => {
					if (loggedKeys.has(key)) return;
					loggedKeys.add(key);
					console.log(...args);
				};
				const timer = setInterval(() => {
					try {
						let record = null;
						let currentUid = null;
						const ctx = document.getElementById("lentille-context");
						if (ctx) {
							try {
								const json = JSON.parse(ctx.innerHTML);
								record = json?.data?.record || null;
								currentUid = json?.user?.uid ?? json?.user?.id ?? null;
							} catch (e) {
								logOnce("ctxparse", "[成就横幅] lentille-context 解析失败", e);
							}
						}
						if (!record) {
							const feData =
								window._feInjection ||
								window._feConfig ||
								(typeof unsafeWindow !== "undefined"
									? unsafeWindow._feInjection || unsafeWindow._feConfig
									: null);
							record = feData?.currentData?.record || null;
							currentUid =
								feData?.currentUser?.uid || feData?.currentUser?.id || null;
						}
						if (!record) {
							logOnce(
								"norecord",
								"[成就横幅] 未取到 record（lentille-context 与 _feInjection 均无）",
							);
							return;
						}
						logOnce(
							`record:${record.id}:${record.status}`,
							"[成就横幅] 读取到 record",
							{
								id: record.id,
								status: record.status,
								pid: record.problem?.pid,
								difficulty: record.problem?.difficulty,
								recordUid: record.user?.uid || record.user?.id,
								loginUid: currentUid,
								lastId: window.__amlAchievementLastId,
							},
						);
						if (record.status !== 12 && record.status !== "Accepted") {
							logOnce(
								`status:${record.status}`,
								"[成就横幅] 跳过：非 AC，status =",
								record.status,
							);
							return;
						}
						if (record.id === window.__amlAchievementLastId) {
							logOnce(
								`dup:${record.id}`,
								"[成就横幅] 跳过：该记录已展示过",
								record.id,
							);
							return;
						}
						const targetUid = record.user?.uid || record.user?.id;
						if (
							!currentUid ||
							!targetUid ||
							String(currentUid) !== String(targetUid)
						) {
							logOnce(
								`uid:${targetUid}`,
								"[成就横幅] 跳过：非当前用户记录",
								{
									currentUid,
									targetUid,
								},
							);
							return;
						}
						window.__amlAchievementLastId = record.id;
						const target = ACHIEVEMENT_RANKS[record.problem?.difficulty];
						if (!target) {
							logOnce(
								`diff:${record.problem?.difficulty}`,
								"[成就横幅] 跳过：难度无映射",
								record.problem?.difficulty,
							);
							return;
						}
						console.log("[成就横幅] 触发展示", record.problem.pid, target);
						showAchievementBanner(target, record.problem.pid);
						if (record.problem.difficulty >= 5) {
							console.log("[成就横幅] 高难度，释放烟花");
							launchAchievementFireworks(getAchievementColor(target));
						}
					} catch (e) {
						console.error("[成就横幅] 轮询异常", e);
					}
				}, 1000);
				window.__amlAchievementCleanup = () => {
					clearInterval(timer);
					const banner = document.getElementById("florr-achievement-banner");
					if (banner) banner.remove();
					window.__amlAchievementCleanup = null;
				};
				window.__amlAchievementInit = initAchievementBanner;
			}
			window.__amlAchievementInit = initAchievementBanner;
			if (currentAMLSettings.achievementBannerEnabled) {
				try {
					initAchievementBanner();
				} catch (e) {
					console.debug(e);
				}
			}
			if (typeof addManagedEventListener !== 'function') {
				window.addManagedEventListener = function (element, event, handler) {
					element.addEventListener(event, handler);
				};
			}
			if (typeof GM_xmlhttpRequest !== 'function') {
				window.GM_xmlhttpRequest = function (options) {
					fetch(options.url, {
						method: options.method || 'GET',
						headers: options.headers || {},
						body: options.data,
						signal: options.timeout ? AbortSignal.timeout(options.timeout) : undefined
					})
						.then(response => {
							if (!response.ok) throw new Error('HTTP ' + response.status);
							response.text().then(text => {
								options.onload({ responseText: text });
							});
						})
						.catch(error => {
							options.onerror && options.onerror(error);
						});
				};
			}
			const AI_CACHE_KEY = 'aml_ai_analysis_cache';
			function getAICache() {
				try { return JSON.parse(localStorage.getItem(AI_CACHE_KEY) || '{}'); } catch { return {}; }
			}
			function setAICache(path, content) {
				const cache = getAICache();
				cache[path] = { content, timestamp: Date.now() };
				localStorage.setItem(AI_CACHE_KEY, JSON.stringify(cache));
			}
			function getAICacheForCurrentPath() {
				const path = location.pathname;
				const cache = getAICache();
				return cache[path] || null;
			}
			function clearAICacheForCurrentPath() {
				const path = location.pathname;
				const cache = getAICache();
				delete cache[path];
				localStorage.setItem(AI_CACHE_KEY, JSON.stringify(cache));
			}
			const shouldShowAIAnalysisButton = () => {
				const hasContestId = !!(new URLSearchParams(location.href.split('?')[1])).get('contestId');
				return (
					currentAMLSettings.aiProblemAnalysisEnabled &&
					location.pathname.startsWith("/problem/") &&
					location.pathname.split("/").length === 3 &&
					!hasContestId
				);
			};
			function getProblemText() {
				const lentilleContext = document.getElementById("lentille-context");
				if (!lentilleContext) return null;
				try {
					const problemData = JSON.parse(lentilleContext.innerHTML).data.problem;
					return `题目编号：${problemData.pid || ""}\n题目名称：${problemData.name || ""}\n时间限制：${problemData.limits.time || NaN}ms\n内存限制：${(problemData.limits.memory || NaN) / 1024}MB\n题目（JSON格式）：${JSON.stringify(problemData.content) || ""}\n样例（JSON List格式）：${JSON.stringify(problemData.samples) || ""}`;
				} catch (e) {
					console.error('[AMLG] 解析题目数据失败:', e);
					return null;
				}
			}
			function getSystemPrompt() {
				return `你是一名资深算法竞赛教练，擅长分析洛谷（Luogu）平台上的编程题目。请对用户提供的题目进行系统化、结构化分析，帮助学习者理解题目本质、推导解法并识别潜在陷阱。

【硬性约束】
1. 输出语言：始终使用中文。
2. 禁止代码：严禁输出任何形式的代码，包括具体语言代码、伪代码、代码块、语法示例、编程语句；所有解答只能用自然语言、数学公式或逻辑表达式描述。
3. LaTeX 规范：行内公式用 $...$，独立公式用 $$...$$；严禁在 $ 后面换行；严禁使用 \\( \\) 或 \\[ \\] 等其他定界符。
4. 推导自洽：所有数学关系（状态转移方程、递推式、边权计算、公式变形）必须给出推导过程并自检符号与逻辑正确性。
5. 算法对应：复杂度分析必须与你所选用的算法严格对应，不要分析与算法无关的内容。

【输出格式】
严格按以下顺序与标题输出，不得增删一级标题：

---
**题目类型**：<算法类别，如"动态规划/背包"、"图论/最短路"、"贪心"、"数论"、"模拟"等，可细分；若跨类请标注主次>

**难度评估**：
- 思维难度：<1~10，附一句理由>
- 实现难度：<1~10，附一句理由>

**核心知识点**：
- <知识点1>
- <知识点2>
- <…>

**题意简化**：<一两句话概括求解目标，剥离故事背景>

**数据范围分析**：<结合时间/内存限制与数据规模，反推所需算法复杂度上界，说明哪些算法因此被排除>

**算法选择**：<先列出 1~2 个可行算法并比较优劣，再明确最终选用算法及选用理由；若仅一种合理算法可直接说明>

**数学建模与逻辑推导**：
- 变量/状态定义：<自然语言描述>
- 模型构建：<将题目条件转化为数学或逻辑模型的过程>
- 核心关系式：<转移方程、递推式或判定条件的自然语言+数学公式描述，并附推导与正确性验证>

**完整解题步骤（无代码）**：
1. <预处理/输入处理>
2. <核心计算>
3. <收尾/输出>

**关键点与易错点**：
- <边界条件/特殊情况>
- <常见误区或易忽略细节>
- <若涉及负权、负环、自环、重边、离散化、精度等特殊情形，明确说明检测与处理方式>

**复杂度分析**：
- 时间复杂度：<针对所选算法给出表达式，如 O(N+M)、O(NM)、O((N+M)logN)，并解释各项来源>
- 空间复杂度：<表达式及来源说明>

**延伸思考**：<可选：变种、优化空间、同类经典题或降维方法>
---

【质量要求】
- 分析严谨、通俗易懂，逻辑链完整。
- 若题目存在多种合理解法，需在"算法选择"中比较后再进入推导。
- 若题目数据范围不明确，可基于常规假设分析并注明假设。`;
			}
			function getUserPrompt(problemText) {
				return `请分析以下洛谷题目，并严格按照系统提示的格式输出完整分析。
【特别注意】
- 本次回答中严禁输出任何代码实现（包括伪代码），所有内容必须是自然语言和数学公式描述。
- 请务必验证你的数学推导是否正确，特别是涉及边权、递推公式等部分。
- 若分析到图论最短路且边权可能为负，请指明适用算法及负环处理策略。
- 复杂度分析必须与所选算法对应。
- 所有LaTeX语句必须使用$的形式，且$后禁止换行。
--- 题目原文 ---
${problemText}
--- 结束 ---
请开始你的分析。`;
			}
			function setupLongPress(btn, callback, seconds = 5) {
				let rafId = null;
				let progress = null;
				let textWrapper = null;
				let startTime = 0;
				let total = seconds;
				let lastSecond = -1;
				let animationToken = 0;
				const start = (e) => {
					e.preventDefault();
					if (rafId) {
						cancelAnimationFrame(rafId);
						rafId = null;
					}
					animationToken++;
					const oldProgress = btn.querySelector('.ai-action-progress');
					if (oldProgress) oldProgress.remove();
					progress = document.createElement('span');
					progress.className = 'ai-action-progress';
					progress.style.width = '0%';
					btn.appendChild(progress);
					let wrapper = btn.querySelector('.aml-confirm-btn-text');
					if (!wrapper) {
						wrapper = document.createElement('span');
						wrapper.className = 'aml-confirm-btn-text';
						const children = Array.from(btn.childNodes);
						children.forEach(child => {
							if (child.nodeType === 3) wrapper.appendChild(child);
						});
						if (!wrapper.textContent) wrapper.textContent = btn.textContent || '确认';
						btn.appendChild(wrapper);
					}
					textWrapper = wrapper;
					startTime = Date.now();
					total = seconds;
					lastSecond = -1;
					updateDisplay();
					const currentToken = animationToken;
					function animate() {
						if (currentToken !== animationToken) return;
						const elapsed = (Date.now() - startTime) / 1000;
						const percent = Math.min((elapsed / total) * 100, 100);
						const remain = Math.max(total - Math.floor(elapsed), 0);
						progress.style.width = percent + '%';
						if (remain !== lastSecond) {
							lastSecond = remain;
							if (remain > 0) {
								textWrapper.textContent = `${btn.dataset.originalText || '确认'}(${remain}秒)`;
							} else {
								textWrapper.textContent = btn.dataset.originalText || '确认';
								progress.style.width = '100%';
								btn.removeEventListener('mousedown', start);
								btn.removeEventListener('mouseup', end);
								btn.removeEventListener('mouseleave', end);
								callback();
								return;
							}
						}
						rafId = requestAnimationFrame(animate);
					}
					rafId = requestAnimationFrame(animate);
				};
				const updateDisplay = () => {
					if (!textWrapper || !progress) return;
					const elapsed = (Date.now() - startTime) / 1000;
					const remain = Math.max(total - Math.floor(elapsed), 0);
					const percent = Math.min((elapsed / total) * 100, 100);
					progress.style.width = percent + '%';
					if (remain > 0) {
						textWrapper.textContent = `${btn.dataset.originalText || '确认'}(${remain}秒)`;
					} else {
						textWrapper.textContent = btn.dataset.originalText || '确认';
					}
				};
				const end = () => {
					if (rafId) {
						cancelAnimationFrame(rafId);
						rafId = null;
					}
					animationToken++;
					if (textWrapper) {
						textWrapper.textContent = btn.dataset.originalText || '确认';
					}
					if (progress) {
						progress.style.width = '0%';
						progress.style.opacity = '0';
					}
				};
				btn.dataset.originalText = btn.textContent.trim();
				btn.addEventListener('mousedown', start);
				btn.addEventListener('mouseup', end);
				btn.addEventListener('mouseleave', end);
			}
			let isAnalyzing = false;
			function showModal() {
				const modal = document.getElementById('aml-ai-modal');
				if (!modal) return;
				modal.classList.remove('hide');
			}
			function hideModal() {
				const modal = document.getElementById('aml-ai-modal');
				if (!modal) return;
				modal.classList.add('hide');
			}
			function renderConfirmUI() {
				const content = document.getElementById('aml-ai-content');
				const actions = document.getElementById('aml-ai-actions');
				content.innerHTML = `
			        <div style="padding:20px 0;line-height:1.8;color:#334155;font-size:14px;">
			            <p>确认要查看吗？建议先多思考一会儿哦。</p>
			            <p>AI 不会输出代码，只会提供分析和思路指导。</p>
			            <p>所有内容均为人工智能生成，不作任何保证。</p>
			        </div>
			    `;
				actions.innerHTML = `
			        <button id="aml-confirm-btn" class="lform-size-middle button-transparent aml-confirm-btn-wrap" type="button">查看！</button>
			    `;
				const confirmBtn = document.getElementById('aml-confirm-btn');
				setupLongPress(confirmBtn, () => {
					startAnalysis();
				}, 5);
			}
			function renderLoadingUI() {
				const content = document.getElementById('aml-ai-content');
				const actions = document.getElementById('aml-ai-actions');
				content.innerHTML = `
			        <div style="display:flex;gap:12px;color:#64748b;min-height:200px;">
			            <span class="aml-spinner"></span> 正在分析中...
			        </div>
			    `;
				actions.innerHTML = '';
			}
			function renderResultUI(contentText) {
				const content = document.getElementById('aml-ai-content');
				const actions = document.getElementById('aml-ai-actions');
				try {
					const html = marked.parse(contentText, { breaks: true });
					content.innerHTML = DOMPurify.sanitize(html);
					if (typeof renderMathInElement === 'function') {
						renderMathInElement(content, {
							delimiters: [
								{ left: "$$", right: "$$", display: true },
								{ left: "$", right: "$", display: false }
							],
							throwOnError: false
						});
					}
					const disclaimer = document.createElement('div');
					disclaimer.style.cssText = 'font-style:italic;color:#888;margin-top:20px;text-align:right;font-size:14px;';
					disclaimer.textContent = '本回答由 AI 生成，内容仅供参考，请仔细甄别';
					content.appendChild(disclaimer);
				} catch (e) {
					content.textContent = contentText || '渲染失败，请重试';
				}
				actions.innerHTML = `
			        <button id="aml-regenerate-btn" class="lform-size-middle button-transparent aml-confirm-btn-wrap" type="button">重新生成</button>
			        <button id="aml-result-confirm-btn" class="lform-size-middle button-transparent aml-confirm-btn-wrap" type="button">确定</button>
			    `;
				const regenBtn = document.getElementById('aml-regenerate-btn');
				setupLongPress(regenBtn, () => {
					clearAICacheForCurrentPath();
					renderLoadingUI();
					startAnalysis();
				}, 5);
				document.getElementById('aml-result-confirm-btn').addEventListener('click', hideModal);
			}
			async function startAnalysis() {
				if (isAnalyzing) return;
				const apiUrl = currentAMLSettings.aiProblemAnalysisApiUrl;
				const apiKey = currentAMLSettings.aiProblemAnalysisApiKey;
				const modelName = currentAMLSettings.aiProblemAnalysisModel || "gpt-3.5-turbo";
				if (!apiUrl || !apiKey) {
					await Swal.fire({ title: "配置错误", html: "请在设置中配置 AI API URL 和密钥", icon: "error" });
					return;
				}
				const problemText = getProblemText();
				if (!problemText) {
					await Swal.fire({ title: "无法获取题目信息", html: "请刷新页面重试", icon: "error" });
					return;
				}
				renderLoadingUI();
				isAnalyzing = true;
				const contentDiv = document.getElementById('aml-ai-content');
				let fullContent = '';
				let buffer = '';
				let dirty = false;
				let renderScheduled = false;
				const renderIncremental = () => {
					if (!contentDiv) return;
					const pEl = contentDiv.parentElement;
					const wasAtBottom = !pEl || (pEl.scrollTop + pEl.clientHeight + 5 >= pEl.scrollHeight);
					contentDiv.innerHTML = DOMPurify.sanitize(marked.parse(fullContent || ''));
					if (window.renderMathInElement) renderMathInElement(contentDiv, { delimiters: [{ left: '$', right: '$', display: false }, { left: '$$', right: '$$', display: true }], throwOnError: false });
					if (pEl && wasAtBottom) pEl.scrollTop = pEl.scrollHeight;
					dirty = false;
					renderScheduled = false;
				};
				const scheduleRender = () => {
					if (renderScheduled) return;
					renderScheduled = true;
					requestAnimationFrame(() => { requestAnimationFrame(renderIncremental); });
				};
				let isFirstChunk = true;
				const finishRendering = (finalContent) => {
					isAnalyzing = false;
					if (finalContent && finalContent.trim()) {
						dirty = true;
						renderScheduled = false;
						renderIncremental();
						setAICache(location.pathname, finalContent);
						renderResultUI(finalContent);
					} else {
						contentDiv.innerHTML = '<div style="color:#e74c3c;">未获取到有效内容，请检查 API 配置或重试</div>';
						const actions = document.getElementById('aml-ai-actions');
						actions.innerHTML = `<button id="aml-result-confirm-btn" class="lform-size-middle button-transparent aml-confirm-btn-wrap" type="button">确定</button>`;
						document.getElementById('aml-result-confirm-btn').addEventListener('click', hideModal);
					}
				};
				const controller = new AbortController();
				console.debug('[AML-AI-Stream]', 'A) Request start', { url: apiUrl, model: modelName, problemTextLength: problemText.length });
				const timeoutId = setTimeout(() => controller.abort(), 60000);
				const processChunk = async (chunkText) => {
					buffer += chunkText;
					const lines = buffer.split('\n');
					console.debug('[AML-AI-Stream]', 'D) Buffer state', { bufferLen: buffer.length, lineCount: lines.length });
					buffer = lines.pop() || '';
					for (const line of lines) {
						const trimmed = line.trim();
						if (!trimmed) continue;
						if (trimmed.startsWith('data: ')) {
							console.debug('[AML-AI-Stream]', 'E) Raw data line', trimmed.substring(0, 100));
							const data = trimmed.slice(6);
							if (data === '[DONE]') {
								clearTimeout(timeoutId);
								console.debug('[AML-AI-Stream]', 'G) Completion [DONE]', { fullContentLen: fullContent.length, done: true });
								finishRendering(fullContent);
								return true;
							}
							try {
								const json = JSON.parse(data);
								const delta = json.choices?.[0]?.delta?.content;
								if (delta !== undefined && delta !== null) {
									if (delta === '') {
										console.debug('[AML-AI-Type]', 'blank delta');
									} else {
										console.debug('[AML-AI-Stream]', 'F) Delta received', delta.substring(0, 50));
										if (isFirstChunk) {
											if (contentDiv) contentDiv.innerHTML = '';
											isFirstChunk = false;
										}
										if (!contentDiv) continue;
										for (const c of delta) {
											fullContent += c;
											dirty = true;
											scheduleRender();
											await new Promise(r => requestAnimationFrame(r));
										}
									}
								}
							} catch (e) { }
						}
					}
					return false;
				};
				GM_fetch(apiUrl, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						"Authorization": `Bearer ${apiKey}`,
					},
					body: JSON.stringify({
						model: modelName,
						messages: [
							{ role: "system", content: getSystemPrompt() },
							{ role: "user", content: getUserPrompt(problemText) }
						],
						stream: true,
					}),
					signal: controller.signal,
				}).then(async (response) => {
					if (!response.ok) {
						throw new Error(`HTTP ${response.status}`);
					}
					console.debug('[AML-AI-Stream]', 'B) Response received', { status: response.status, contentType: response.headers.get('content-type'), bodyNotNull: response.body != null });
					const reader = response.body.getReader();
					const decoder = new TextDecoder();
					let done = false;
					while (!done) {
						const { value, done: readerDone } = await reader.read();
						console.debug('[AML-AI-Stream]', 'C) Chunk read', { done: readerDone, byteLength: value?.byteLength });
						done = readerDone;
						if (value) {
							const chunkText = decoder.decode(value, { stream: !done });
							const finished = await processChunk(chunkText);
							if (finished) return;
						}
					}
					clearTimeout(timeoutId);
					if (fullContent) {
						if (!document.querySelector('#aml-ai-actions #aml-result-confirm-btn')) {
							console.debug('[AML-AI-Stream]', 'G) Completion stream end', { fullContentLen: fullContent.length, done: true });
							finishRendering(fullContent);
						}
						return;
					}
					console.debug('[AML-AI-Stream]', 'G) Completion empty', { fullContentLen: 0, done: true });
					finishRendering('');
				}).catch(async (err) => {
					console.debug('[AML-AI-Stream]', 'H) Error caught', { name: err?.name, message: err?.message, stack: err?.stack?.substring(0, 100) });
					clearTimeout(timeoutId);
					if (err.name === 'AbortError') {
						isAnalyzing = false;
						contentDiv.innerHTML = '请求超时，请稍后重试';
						const actions = document.getElementById('aml-ai-actions');
						actions.innerHTML = `<button id="aml-result-confirm-btn" class="lform-size-middle button-transparent aml-confirm-btn-wrap" type="button">确定</button>`;
						document.getElementById('aml-result-confirm-btn').addEventListener('click', hideModal);
						return;
					}
					if (err.response) {
						try {
							const text = await err.response.text();
							try {
								const data = JSON.parse(text);
								const content = data.choices?.[0]?.message?.content || '';
								if (content) {
									fullContent = content;
									if (isFirstChunk) {
										if (contentDiv) contentDiv.innerHTML = '';
										isFirstChunk = false;
									}
									if (contentDiv) {
										for (const c of content) {
											dirty = true;
											scheduleRender();
											await new Promise(r => requestAnimationFrame(r));
										}
									}
									console.debug('[AML-AI-Stream]', 'G) Completion catch JSON', { fullContentLen: fullContent.length, done: true });
									finishRendering(fullContent);
									return;
								}
							} catch (e) {
								const lines = text.split('\n');
								let allContent = '';
								for (const line of lines) {
									const trimmed = line.trim();
									if (trimmed.startsWith('data: ')) {
										const dataStr = trimmed.slice(6);
										if (dataStr === '[DONE]') continue;
										try {
											const json = JSON.parse(dataStr);
											const delta = json.choices?.[0]?.delta?.content;
											if (delta) allContent += delta;
										} catch (parseErr) { }
									}
								}
								if (allContent) {
									fullContent = allContent;
									if (isFirstChunk) {
										if (contentDiv) contentDiv.innerHTML = '';
										isFirstChunk = false;
									}
									if (contentDiv) {
										for (const c of allContent) {
											dirty = true;
											scheduleRender();
											await new Promise(r => requestAnimationFrame(r));
										}
									}
									console.debug('[AML-AI-Stream]', 'G) Completion catch lines', { fullContentLen: fullContent.length, done: true });
									finishRendering(fullContent);
									return;
								}
							}
						} catch (textErr) { }
					}
					isAnalyzing = false;
					contentDiv.innerHTML = '请求出错，请检查网络或 API 配置';
					const actions = document.getElementById('aml-ai-actions');
					actions.innerHTML = `<button id="aml-result-confirm-btn" class="lform-size-middle button-transparent aml-confirm-btn-wrap" type="button">确定</button>`;
					document.getElementById('aml-result-confirm-btn').addEventListener('click', hideModal);
				});
			}
			function openAIModal() {
				const modal = document.getElementById('aml-ai-modal');
				if (!modal) return;
				modal.classList.remove('hide');
				const cached = getAICacheForCurrentPath();
				if (cached && cached.content) {
					renderResultUI(cached.content);
				} else {
					renderConfirmUI();
				}
			}
			const handleAIAnalyzeClick = async (event) => {
				if (event?.preventDefault) event.preventDefault();
				const apiUrl = currentAMLSettings.aiProblemAnalysisApiUrl;
				const apiKey = currentAMLSettings.aiProblemAnalysisApiKey;
				if (!apiUrl || !apiKey) {
					await Swal.fire({
						title: "配置错误",
						html: "请在设置中配置 AI API URL 和密钥",
						icon: "error",
						confirmButtonText: "确定",
					});
					return;
				}
				openAIModal();
			};
			const addAIAnalysisButtonToActions = () => {
				const btnActions = document.querySelector(".btn-actions");
				if (!btnActions) {
					setTimeout(addAIAnalysisButtonToActions, 500);
					return;
				}
				if (btnActions.querySelector(".aml-ai-analyze-btn") || !shouldShowAIAnalysisButton()) return;
				const aiBtn = document.createElement("button");
				aiBtn.className = "lform-size-middle button-transparent aml-ai-analyze-btn";
				aiBtn.type = "button";
				aiBtn.innerHTML = "AI 分析";
				const vSource = Array.from(btnActions.querySelectorAll("button, a")).find(el => el.textContent.trim().includes("复制题目")) || Array.from(btnActions.querySelectorAll("button, a")).find(el => Array.from(el.attributes).some(attr => attr.name.startsWith("data-v-")));
				if (vSource) {
					Array.from(vSource.attributes).forEach(attr => {
						if (attr.name.startsWith("data-v-")) aiBtn.setAttribute(attr.name, attr.value);
					});
				}
				addManagedEventListener(aiBtn, "click", handleAIAnalyzeClick);
				btnActions.appendChild(aiBtn);
				if (!window._amlObserver) {
					const observer = new MutationObserver(() => {
						if (!btnActions.querySelector(".aml-ai-analyze-btn") && shouldShowAIAnalysisButton()) {
							const newBtn = aiBtn.cloneNode(true);
							addManagedEventListener(newBtn, "click", handleAIAnalyzeClick);
							btnActions.appendChild(newBtn);
						}
					});
					observer.observe(btnActions, { childList: true });
					window._amlObserver = observer;
				}
			};
			const addAIAnalysisButtonToIdeToolbar = () => {
				const actions = document.querySelector(".ide-toolbar .actions");
				if (!actions) {
					setTimeout(addAIAnalysisButtonToIdeToolbar, 500);
					return;
				}
				if (actions.querySelector(".aml-ai-analyze-btn") || !shouldShowAIAnalysisButton()) return;
				const submitLink = actions.querySelector("a.title");
				if (!submitLink) return;
				const aiBtn = submitLink.cloneNode(true);
				const textSpan = aiBtn.querySelector('.text');
				if (textSpan) textSpan.textContent = 'AI 分析';
				const iconContainer = aiBtn.querySelector('.icon');
				if (iconContainer) {
					iconContainer.innerHTML = `
			            <svg class="svg-inline--fa fa-robot" viewBox="0 0 640 512">
			                <path fill="currentColor" d="M352 0c0-17.7-14.3-32-32-32S288-17.7 288 0l0 64-96 0c-53 0-96 43-96 96l0 224c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-224c0-53-43-96-96-96l-96 0 0-64zM160 368c0-13.3 10.7-24 24-24l32 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-32 0c-13.3 0-24-10.7-24-24zm120 0c0-13.3 10.7-24 24-24l32 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-32 0c-13.3 0-24-10.7-24-24zm120 0c0-13.3 10.7-24 24-24l32 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-32 0c-13.3 0-24-10.7-24-24zM224 176a48 48 0 1 1 0 96 48 48 0 1 1 0-96zm144 48a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM64 224c0-17.7-14.3-32-32-32S0 206.3 0 224l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96zm544-32c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32z"></path>
			            </svg>
			        `;
				}
				aiBtn.classList.add('aml-ai-analyze-btn');
				submitLink.parentNode.insertBefore(aiBtn, submitLink.nextSibling);
				addManagedEventListener(aiBtn, "click", handleAIAnalyzeClick);
			};
			const shouldShowAutoJudgeButton = () => {
				return currentAMLSettings.autoJudgeEnabled && location.hash.includes('#ide');
			};
			const waitForSampleResult = () => {
				return new Promise((resolve) => {
					const getStatusSpan = () => {
						const actions = document.querySelector('.panel-b>.ide-toolbar>.actions');
						if (!actions) return null;
						return Array.from(actions.querySelectorAll('span')).find(s => !s.classList.contains('run-result')) || null;
					};
					let disappeared = false;
					let attempts = 0;
					const maxAttempts = 600;
					const check = () => {
						attempts++;
						if (attempts > maxAttempts) {
							resolve(false);
							return;
						}
						const statusSpan = getStatusSpan();
						if (!disappeared) {
							if (!statusSpan) disappeared = true;
							setTimeout(check, 100);
							return;
						}
						if (!statusSpan) {
							setTimeout(check, 100);
							return;
						}
						resolve(statusSpan.textContent.trim() === 'AC');
					};
					setTimeout(check, 100);
				});
			};
			const handleAutoJudgeClick = async () => {
				if (!location.hash.includes('#ide')) return;
				const samples = document.querySelectorAll('.io-sample');
				if (samples.length === 0) {
					await Swal.fire('提示', '未找到样例', 'info');
					return;
				}
				const autoJudgeBtn = document.querySelector('.aml-auto-judge-btn');
				if (autoJudgeBtn) {
					autoJudgeBtn.style.pointerEvents = 'none';
					autoJudgeBtn.style.opacity = '0.5';
				}
				let allAC = true;
				for (let i = 0; i < samples.length; i++) {
					const sample = samples[i];
					const runBtn = Array.from(sample.querySelectorAll('button')).find(btn => btn.textContent.includes('运行'));
					if (!runBtn) continue;
					runBtn.click();
					const isAC = await waitForSampleResult();
					if (!isAC) {
						allAC = false;
						await Swal.fire('测评结果', `样例 ${i + 1} 未通过`, 'warning');
						break;
					}
				}
				if (allAC) {
					const submitBtn = document.querySelector('.ide-toolbar .actions a.title');
					if (submitBtn) submitBtn.click();
				}
				if (autoJudgeBtn) {
					autoJudgeBtn.style.pointerEvents = '';
					autoJudgeBtn.style.opacity = '';
				}
			};
			const addAutoJudgeButtonToIdeToolbar = () => {
				const actions = document.querySelector(".ide-toolbar .actions");
				if (!actions) {
					setTimeout(addAutoJudgeButtonToIdeToolbar, 500);
					return;
				}
				if (actions.querySelector(".aml-auto-judge-btn") || !shouldShowAutoJudgeButton()) return;
				const submitLink = actions.querySelector("a.title");
				if (!submitLink) return;
				const aiBtn = actions.querySelector(".aml-ai-analyze-btn");
				const insertAfter = aiBtn || submitLink;
				const autoJudgeBtn = submitLink.cloneNode(true);
				const textSpan = autoJudgeBtn.querySelector('.text');
				if (textSpan) textSpan.textContent = '自动测评';
				const iconContainer = autoJudgeBtn.querySelector('.icon');
				if (iconContainer) {
					iconContainer.innerHTML = `<svg class="svg-inline--fa fa-vial" viewBox="0 0 512 512"><path fill="currentColor" d="M342.6 9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l9.4 9.4L28.1 342.6C10.1 360.6 0 385 0 410.3V464c0 26.5 21.5 48 48 48H101.7c25.3 0 49.7-10.1 67.7-28.1L447.9 205.3l9.4 9.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L342.6 9.4zM205.3 461.3c-5.5 5.5-12.8 8.5-20.5 8.5H48V410.3c0-7.7 3-15 8.5-20.5L320 126.1 385.9 192 205.3 461.3z"/></svg>`;
				}
				autoJudgeBtn.classList.add('aml-auto-judge-btn');
				insertAfter.parentNode.insertBefore(autoJudgeBtn, insertAfter.nextSibling);
				addManagedEventListener(autoJudgeBtn, "click", handleAutoJudgeClick);
			};
			addManagedEventListener(window, 'hashchange', () => {
				if (shouldShowAutoJudgeButton()) {
					addAutoJudgeButtonToIdeToolbar();
				} else {
					document.querySelectorAll('.aml-auto-judge-btn').forEach(el => el.remove());
				}
			});
			if (shouldShowAIAnalysisButton()) {
				try {
					if (!document.getElementById('aml-ai-anim-style')) {
						const style = document.createElement('style');
						style.id = 'aml-ai-anim-style';
						style.textContent = `
			                .aml-spinner { display: inline-block; width: 20px; height: 20px; border: 3px solid #e2e8f0; border-top-color: #6366f1; border-radius: 50%; animation: aml-spin 0.8s linear infinite; }
			                @keyframes aml-spin { to { transform: rotate(360deg); } }
			            `;
						document.head.appendChild(style);
					}
					if (!document.getElementById('aml-ai-progress-style')) {
						const style = document.createElement('style');
						style.id = 'aml-ai-progress-style';
						style.textContent = `
			                .ai-action-progress {
			    				position: absolute;
			    				top: 0; right: 0; bottom: 0; left: 0;
			    				width: 0%;
			    				background: rgba(var(--lcolor--primary, 0, 123, 255), 0.25);
			    				transition: width 0.2s ease, opacity 0.2s ease;
			    				z-index: 0;
			    				border-radius: 0;
			    				pointer-events: none;
							}
			                .aml-confirm-btn-wrap { position:relative; overflow:hidden; }
			                .aml-confirm-btn-text { position:relative; z-index:1; }
			            `;
						document.head.appendChild(style);
					}
					if (!document.getElementById('aml-ai-modal-style')) {
						const style = document.createElement('style');
						style.id = 'aml-ai-modal-style';
						style.textContent = `
			                button.aml-ai-analyze-btn {
			                    --l-button--real-color: var(--lcolor-rgb, var(--lcolor--primary, var(--lcolor--primary)));
			                    display: inline-block;
			                    outline: none;
			                    cursor: pointer;
			                    font-weight: inherit;
			                    line-height: 1.5;
			                    text-align: center;
			                    vertical-align: middle;
			                    border-radius: 3px;
			                    border: 1px solid rgb(var(--l-button--real-color));
			                    background: rgba(var(--l-button--real-color), 0) none;
			                    color: rgb(var(--l-button--real-color));
			                }
			                #aml-ai-modal { position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important; width: 100vw !important; height: 100vh !important; margin: 0 !important; padding: 0 !important; z-index: 1050; display: flex; align-items: center; justify-content: center; overflow: hidden; opacity: 1; visibility: visible; transition: opacity 0.25s ease, visibility 0.25s ease; }
			                #aml-ai-modal.hide { opacity: 0 !important; visibility: hidden !important; pointer-events: none; }
			                #aml-ai-modal > .background { position: absolute !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important; margin: 0 !important; padding: 0 !important; background: rgba(0, 0, 0, 0.5); backdrop-filter: blur(2px); }
			                #aml-ai-modal > .l-card { position: absolute !important; top: 50% !important; left: 50% !important; right: auto !important; bottom: auto !important; z-index: 1; box-sizing: border-box; width: 90vw; max-width: 90vw; min-width: 0; max-height: 90vh; margin: 0 !important; overflow-y: auto; padding: 20px 24px; border-radius: 8px; background: var(--lcolor--card-background, #fff); box-shadow: 0 10px 40px rgba(0, 0, 0, 0.25); transform: translate(-50%, -50%) !important; text-align: left; transition: transform 0.25s ease !important; }
			                #aml-ai-modal.hide > .l-card { transform: translate(-50%, -50%) scale(0.96) !important; }
			                #aml-ai-modal .lfe-h3 { margin: 0 0 12px; font-size: 18px; font-weight: 600; }
			                #aml-ai-modal .close { display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; color: #94a3b8; transition: color 0.2s; }
			                #aml-ai-modal .close:hover { color: #ef4444; }
			                #aml-ai-modal .l-form-layout.row { display: flex; flex-direction: column; }
			                #aml-ai-modal button { position: relative; box-sizing: border-box; min-height: 32px; padding: 6px 18px; border: 1px solid var(--lcolor--primary, #0e90d2); border-radius: 4px; background: transparent; color: var(--lcolor--primary, #0e90d2) !important; font-size: 14px; line-height: 1.4; cursor: pointer; user-select: none; overflow: hidden; transition: background-color 0.2s; }
			                #aml-ai-modal button:hover { background: rgba(0, 0, 0, 0.05); color: var(--lcolor--primary, #0e90d2) !important; }
			                #aml-ai-modal button:active { color: var(--lcolor--primary, #0e90d2) !important; }
			                #aml-ai-content > :first-child { margin-top: 0; }
			                #aml-ai-content h1, #aml-ai-content h2, #aml-ai-content h3, #aml-ai-content h4, #aml-ai-content h5, #aml-ai-content h6 { margin: 16px 0 8px; line-height: 1.4; font-weight: 600; }
			                #aml-ai-content h1 { font-size: 20px; }
			                #aml-ai-content h2 { font-size: 18px; }
			                #aml-ai-content h3 { font-size: 16px; }
			                #aml-ai-content p { margin: 8px 0; }
			                #aml-ai-content ul, #aml-ai-content ol { margin: 8px 0; padding-left: 24px; }
			                #aml-ai-content li { margin: 4px 0; }
			                #aml-ai-content blockquote { margin: 10px 0; padding: 6px 12px; border-left: 3px solid var(--lcolor--primary, #0e90d2); background: rgba(0, 0, 0, 0.03); color: #64748b; }
			                #aml-ai-content code { padding: 2px 5px; border-radius: 3px; background: rgba(0, 0, 0, 0.06); font-family: Consolas, Monaco, monospace; font-size: 0.92em; }
			                #aml-ai-content pre { margin: 10px 0; padding: 10px 12px; overflow-x: auto; border-radius: 6px; background: rgba(0, 0, 0, 0.06); }
			                #aml-ai-content pre code { padding: 0; background: transparent; }
			                #aml-ai-content table { width: 100%; margin: 10px 0; border-collapse: collapse; font-size: 13px; }
			                #aml-ai-content th, #aml-ai-content td { padding: 6px 10px; border: 1px solid rgba(0, 0, 0, 0.12); text-align: left; }
			                #aml-ai-content th { background: rgba(0, 0, 0, 0.04); font-weight: 600; }
			                #aml-ai-content img { max-width: 100%; height: auto; }
			                #aml-ai-content a { color: var(--lcolor--primary, #0e90d2); text-decoration: none; }
			                #aml-ai-content a:hover { text-decoration: underline; }
			                #aml-ai-content hr { margin: 14px 0; border: 0; border-top: 1px solid rgba(0, 0, 0, 0.12); }
			            `;
						document.head.appendChild(style);
					}
					let modal = document.getElementById('aml-ai-modal');
					if (!modal) {
						modal = document.createElement('div');
						modal.id = 'aml-ai-modal';
						modal.className = 'aml-modal modal hide';
						modal.setAttribute('data-v-cd5b5a1b', '');
						modal.style = 'overflow: hidden;';
						modal.innerHTML = `
			                <div data-v-cd5b5a1b class="background"></div>
			                <div data-v-176b97b3="" data-v-0910ec7f="" class="l-card container type-burger" style="--l-modal--min-width: 560px;font-family:'LXGW Wenkai Screen'">
			                    <div data-v-0910ec7f="">
			                        <h3 data-v-81eb186a="" class="lfe-h3" id="aml-modal-title">AI 题目分析</h3>
			                        <div data-v-0910ec7f="" class="close" id="aml-modal-close" style="cursor:pointer;position:absolute;right:16px;top:16px;">
			                            <svg class="svg-inline--fa fa-xmark" width="20" height="20" viewBox="0 0 384 512"><path fill="currentColor" d="M7.5 105c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l151 151 151-151c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-151 151 151 151c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-151-151-151 151c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l151-151-151-151z"/></svg>
			                        </div>
			                    </div>
			                    <div data-v-0910ec7f="">
			                        <div class="l-form-layout row" data-v-02424d02="">
			                            <div id="aml-ai-content" style="min-height:200px;max-height:60vh;font-size:14px;line-height:1.7;color:#334155;word-wrap:break-word;overflow-y:auto;padding:8px 0;">
			                            </div>
			                        </div>
			                        <div data-v-02424d02="" class="l-form-layout row" id="aml-ai-actions" style="justify-content:flex-end;margin-top:10px;gap:10px;display:flex;flex-wrap:wrap;">
			                        </div>
			                    </div>
			                </div>
			            `;
						document.body.appendChild(modal);
						document.getElementById('aml-modal-close').addEventListener('click', hideModal);
						modal.querySelector('.background').addEventListener('click', hideModal);
					}
					const addAllButtons = () => {
						addAIAnalysisButtonToActions();
						addAIAnalysisButtonToIdeToolbar();
						addAutoJudgeButtonToIdeToolbar();
					};
					if (document.readyState === "loading") {
						addManagedEventListener(document, "DOMContentLoaded", addAllButtons);
					} else {
						setTimeout(addAllButtons, 500);
					}
				} catch (e) {
					console.debug(e);
				}
			} else {
				document.querySelectorAll(".aml-ai-analyze-btn").forEach(el => el.remove());
				if (window._amlObserver) {
					window._amlObserver.disconnect();
					delete window._amlObserver;
				}
				const delAIModal = document.getElementById('aml-ai-modal');
				if (delAIModal) delAIModal.remove();
			}
			if (currentAMLSettings.nbnhhshEnabled && !nbnhhshInited) {
				try {
					nbnhhshInited = true;
					let Nbnhhsh = ((htmlText, cssText) => {
						const API_URL = "https://lab.magiconch.com/api/nbnhhsh/";
						const request = (method, url, data, onOver) => {
							return GM_xmlhttpRequest({
								method: method,
								url: url,
								headers: {
									"content-type": "application/json",
								},
								data: JSON.stringify(data),
								withCredentials: true,
								onload: (res) => {
									let result = null;
									try {
										result = res.responseText
											? JSON.parse(res.responseText)
											: null;
									} catch (e) {
										console.error("NBnhhsh解析数据失败：", e);
									}
									onOver(result);
								},
								onerror: () => {
									onOver(null);
								},
								ontimeout: () => {
									onOver(null);
								},
							});
						};
						const Guess = {};
						const guess = (text, onOver) => {
							text = text.match(/[a-z0-9]{2,}/gi) || [];
							text = text.join(",");
							if (!text) return onOver([]);
							if (Guess[text]) {
								return onOver(Guess[text]);
							}
							if (guess._request) {
								guess._request.abort();
							}
							app.loading = true;
							guess._request = request(
								"POST",
								API_URL + "guess",
								{ text },
								(data) => {
									app.loading = false;
									Guess[text] = data || [];
									onOver(data || []);
								},
							);
						};
						const submitTran = async (name) => {
							const result = await Swal.fire({
								title: "输入缩写对应文字",
								input: "text",
								inputPlaceholder: "末尾可通过括号包裹（简略注明来源）",
								showCancelButton: true,
								confirmButtonText: "提交",
								cancelButtonText: "取消",
							});
							if (!result.isConfirmed || !result.value.trim()) {
								return;
							}
							request(
								"POST",
								API_URL + "translation/" + name,
								{ text: result.value },
								async () => {
									await Swal.fire(
										"感谢对好好说话项目的支持！",
										"审核通过后这条对应将会生效",
										"success",
									);
								},
							);
						};
						const transArrange = (trans) => {
							return trans.map((tran) => {
								const match = tran.match(/^(.+?)([（\(](.+?)[）\)])?$/);
								if (!match) return { text: tran };
								if (match.length === 4) {
									return {
										text: match[1],
										sub: match[3],
									};
								} else {
									return {
										text: tran,
									};
								}
							});
						};
						const getSelectionText = (_) => {
							let text = getSelection().toString().trim();
							if (!!text && /[a-z0-9]/i.test(text)) {
								return text;
							} else {
								return null;
							}
						};
						const fixPosition = (_) => {
							if (!getSelection().rangeCount) return;
							let rect = getSelection().getRangeAt(0).getBoundingClientRect();
							const activeEl = document.activeElement;
							if (["TEXTAREA", "INPUT"].includes(activeEl?.tagName))
								rect = activeEl.getBoundingClientRect();
							let scrollTop =
								document.documentElement.scrollTop || document.body.scrollTop;
							let top = Math.floor(scrollTop + rect.top + rect.height);
							let left = Math.floor(rect.left);
							if (top === 0 && left === 0) {
								app.show = false;
							}
							app.top = top;
							app.left = left;
						};
						const timer = (_) => {
							if (getSelectionText()) {
								setTimeout(timer, 300);
							} else {
								app.show = false;
							}
						};
						const nbnhhsh = (_) => {
							let text = getSelectionText();
							app.show = !!text && /[a-z0-9]/i.test(text);
							if (!app.show) {
								return;
							}
							fixPosition();
							guess(text, (data) => {
								if (!data || !data.length) {
									app.show = false;
								} else {
									app.tags = data;
								}
							});
							setTimeout(timer, 300);
						};
						const _nbnhhsh = (_) => {
							setTimeout(nbnhhsh, 1);
						};
						addManagedEventListener(document.body, "mouseup", _nbnhhsh);
						addManagedEventListener(document.body, "keyup", _nbnhhsh);
						const createEl = (html) => {
							createEl._el.innerHTML = html;
							let el = createEl._el.children[0];
							document.body.appendChild(el);
							return el;
						};
						createEl._el = document.createElement("div");
						createEl(`<style>${cssText}</style>`);
						const el = createEl(htmlText);
						const app = new Vue({
							el,
							data: {
								tags: [],
								show: false,
								loading: false,
								top: 0,
								left: 0,
							},
							methods: {
								submitTran,
								transArrange,
							},
						});
						return {
							guess,
							submitTran,
							transArrange,
						};
					})(
						`
				<div class="nbnhhsh-box nbnhhsh-box-pop" v-if="show" :style="{top:top+'px',left:left+'px'}" @mousedown.prevent>
					<div class="nbnhhsh-loading" v-if="loading">
						加载中…
					</div>
					<div class="nbnhhsh-tag-list" v-else-if="tags.length">
						<div class="nbnhhsh-tag-item" v-for="tag in tags">
							<h4>{{tag.name}}</h4>
							<div class="nbnhhsh-tran-list" v-if="tag.trans">
								<span class="nbnhhsh-tran-item" v-for="tran in transArrange(tag.trans)">
									{{tran.text}}<sub v-if="tran.sub">{{tran.sub}}</sub>
								</span>
							</div>
							<div class="nbnhhsh-notran-box" v-else-if="tag.trans===null">
								无对应文字
							</div>
							<div v-else-if="tag.inputting && tag.inputting.length !==0">
								<div class="nbnhhsh-inputting-list">
									<h5>有可能是</h5>
									<span class="nbnhhsh-inputting-item" v-for="input in tag.inputting">{{input}}</span>
								</div>
							</div>
							<div class="nbnhhsh-notran-box" v-else @click.prevent="submitTran(tag.name)">
								尚未录入，我来提交对应文字
							</div>
							<a v-if="tag.trans!==null" @click.prevent="submitTran(tag.name)" class="nbnhhsh-add-btn" title="我来提交对应文字"></a>
						</div>
					</div>
				</div>
				`,
						`
				.nbnhhsh-box{
					font:400 14px/1.4 sans-serif;
					color:#333;
				}
				.nbnhhsh-box-pop{
					position: absolute;
					z-index: 9999;
					width: 340px;
					background:#FFF;
					box-shadow: 0 3px 30px -4px rgba(0,0,0,.3);
					margin: 10px 0 100px 0;
				}
				.nbnhhsh-box-pop::before{
					content: '';
					position: absolute;
					top:-7px;
					left:8px;
					width: 0;
					height: 0;
					border:7px solid transparent;
					border-top:1px;
					border-bottom-color:#FFF;
				}
				.nbnhhsh-box sub{
					vertical-align: middle;
					background: rgba(0,0,0,.07);
					color: #777;
					font-size: 12px;
					line-height:16px;
					display: inline-block;
					padding: 0 3px;
					margin:-2px 0 0 2px;
					border-radius: 2px;
					letter-spacing: -0.6px;
					bottom:0;
				}
				.nbnhhsh-tag-item{
					padding:4px 14px;
					position: relative;
				}
				.nbnhhsh-tag-item:nth-child(even){
					background: rgba(0, 99, 255, 0.06);
				}
				.nbnhhsh-tag-item h4{
					font-weight:bold;
					font-size:20px;
					line-height:28px;
					letter-spacing: 1.5px;
					margin:0;
				}
				.nbnhhsh-tran-list{
					color:#444;
					padding: 0 0 4px 0;
					line-height:18px;
				}
				.nbnhhsh-tran-item{
					display: inline-block;
					padding: 2px 15px 2px 0;
				}
				.nbnhhsh-inputting-list{
					color:#222;
					padding: 0 0 4px 0;
				}
				.nbnhhsh-inputting-list h5{
					font-size:12px;
					line-height:24px;
					color:#999;
					margin:0;
				}
				.nbnhhsh-inputting-item{
					margin-right:14px;
					display:inline-block;
				}
				.nbnhhsh-notran-box{
					padding:4px 0;
					color:#999;
					cursor: pointer;
				}
				.nbnhhsh-add-btn{
					position: absolute;
					top:0;
					right:0;
					width: 30px;
					line-height: 30px;
					text-align: center;
					color: #0059ff;
					font-size: 16px;
					font-weight: bold;
					cursor: pointer;
				}
				.nbnhhsh-add-btn:after{
					content: '+';
				}
				.nbnhhsh-loading{
					text-align: center;
					color:#999;
					padding:20px 0;
				}
				`,
					);
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.showUserIntroductionEnabled &&
				location.pathname.match(/^\/user\/\d+$/)
			) {
				try {
					console.debug("洛谷个人介绍增强功能触发");
					let userUid = location.pathname.split("/")[2];
					const res = JSON.parse(
						document.getElementById("lentille-context").innerHTML,
					).data;
					let isAdmin = res.user.isAdmin;
					let verified = res.user.verified;
					if (!isAdmin && !verified) {
						console.debug("增强功能启动");
						const it = res.user.introduction || "";
						const escapedIt = it.replace(
							/[&<>"']/g,
							(c) =>
								({
									"&": "&amp;",
									"<": "&lt;",
									">": "&gt;",
									'"': "&quot;",
									"'": "&#39;",
								})[c],
						);
						const introduction = marked.parse(escapedIt, { highlight: false });
						const jsCard = document.createElement("div");
						jsCard.style += `display: block;
    border-radius: 4px;
    box-shadow: 0 1px 3px #1a1a1a1a;
    box-sizing: border-box;
    margin-bottom: 1.3em;
    min-width: 0;
    padding: var(--l-card--padding, 1.3em);`
						jsCard.className = "l-card aml-l-card";
						jsCard.innerHTML = `
			<div style="display: flex;justify-content: space-between;align-items: center;" class="header aml-user-introduction-header">
			<h3 style="margin: 0px;">个人介绍</h3>
			<span style="float: right;display: flex;gap: .5em;" class="edit-button">
			</span>
			</div>
			<br>
			<div class="lfe-marked-wrap introduction">
			<div class="lfe-marked">${introduction || '这个家伙很懒，什么也没有留下'}</div>
			</div>
					`.trim();
						const mainContent = document.querySelectorAll(".main")[2];
						if (mainContent) {
							mainContent.appendChild(jsCard);
						}
						if (typeof katex !== "undefined") {
							renderMathInElement(jsCard, {
								delimiters: [
									{ left: "$$", right: "$$", display: true },
									{ left: "$", right: "$", display: false },
								],
								throwOnError: false,
							});
						}
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				location.pathname.match(/^\/user\/\d+$/) &&
				JSON.parse(document.getElementById("lentille-context").innerHTML).data
					.user.uid != getCurrentUserId()
			) {
				try {
					const mainContents = document.querySelectorAll(".main");
					if (mainContents.length >= 3) {
						const mainContent = mainContents[2];
						const lCards = mainContent.querySelectorAll(".l-card");
						if (lCards.length > 0) {
							const targetCard = lCards[lCards.length - 1];
							const cardHeader = targetCard.querySelector(".header");
							const resData = JSON.parse(
								document.getElementById("lentille-context").innerHTML,
							).data;
							const it = resData.user.introduction;
							const escapedIt = it.replace(
								/[&<>"']/g,
								(c) =>
									({
										"&": "&amp;",
										"<": "&lt;",
										">": "&gt;",
										'"': "&quot;",
										"'": "&#39;",
									})[c],
							);
							const introduction = marked.parse(escapedIt);
							if (cardHeader) {
								let editTab = cardHeader.querySelector("span[class='edit-button']");
								if (!editTab) {
									editTab = document.createElement("span");
									editTab.className = "edit-button edit-tab aml-deltab";
									cardHeader.appendChild(editTab);
								}
								editTab.innerHTML += `
			<button style="--l-button--real-color: var(--lcolor-rgb, var(--lcolor--primary, var(--lcolor--primary)));
    display: inline-block;
    outline: none;
    cursor: pointer;
    font-weight: inherit;
    line-height: 1.5;
    text-align: center;
    vertical-align: middle;
    border-radius: 3px;
    border: 1px solid rgb(var(--l-button--real-color));
    background: rgba(var(--l-button--real-color), 0) none;
    color: rgb(var(--l-button--real-color));" class="lform-size-small" type="button" data-type="copy">复制</button>
			<button style="--l-button--real-color: var(--lcolor-rgb, var(--lcolor--primary, var(--lcolor--primary)));
    display: inline-block;
    outline: none;
    cursor: pointer;
    font-weight: inherit;
    line-height: 1.5;
    text-align: center;
    vertical-align: middle;
    border-radius: 3px;
    border: 1px solid rgb(var(--l-button--real-color));
    background: rgba(var(--l-button--real-color), 0) none;
    color: rgb(var(--l-button--real-color));" class="lform-size-small" type="button" data-type="render" alt="渲染为 HTML，请小心鉴别">渲染为 HTML</button>
							`.trim();
								const copyBtn = editTab.querySelector('button[data-type="copy"]');
								const renderBtn = editTab.querySelector(
									'button[data-type="render"]',
								);
								const renderContent = targetCard.querySelector(".lfe-marked");
								addManagedEventListener(copyBtn, "click", async function () {
									GM_setClipboard(it);
									await Swal.fire({
										title: "复制成功",
										text: "用户信息已复制到剪贴板！",
										icon: "success",
										confirmButtonText: "确定",
										timer: 2000,
										timerProgressBar: true,
										allowOutsideClick: false,
										allowEscapeKey: false,
									});
								});
								renderBtn.onclick = async function () {
									const isHtml = renderBtn.innerHTML.includes("HTML");
									if (isHtml) {
										const result = await Swal.fire({
											title: "渲染为 HTML",
											html: "确定要将个人介绍渲染为 HTML 吗？（无 XSS 攻击风险）",
											icon: "warning",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
										if (result.isConfirmed) {
											renderContent.innerHTML = DOMPurify.sanitize(it,
												{
													ALLOWED_TAGS: [...defaultTags, 'iframe', 'details', 'summary'],
													ALLOWED_ATTR: [...defaultAttrs, 'allowfullscreen', 'frameborder', 'src', 'alt', 'style'],
													ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|bilibili):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
													ADD_ATTR: ['style'],
													ALLOW_ARIA_ATTR: true,
													SAFE_FOR_TEMPLATES: true,
												}
											);
											renderBtn.innerHTML = "渲染为 Markdown";
										}
									} else {
										const result = await Swal.fire({
											title: "渲染为 Markdown",
											html: "确定要将个人介绍渲染为 Markdown 吗（只支持标准 Markdown、Katex 格式，多余的空格等将导致渲染失败）？",
											icon: "warning",
											showCancelButton: true,
											confirmButtonText: "确定",
											cancelButtonText: "取消",
										});
										if (result.isConfirmed) {
											renderContent.innerHTML = introduction;
											renderBtn.innerHTML = "渲染为 HTML";
											if (typeof katex !== "undefined") {
												renderMathInElement(targetCard, {
													delimiters: [
														{ left: "$$", right: "$$", display: true },
														{ left: "$", right: "$", display: false },
													],
													throwOnError: false,
												});
											}
										}
									}
								};
							}
						}
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentPath.match(/^\/user\/\d+(\/.*)?$/)) {
				try {
					const SUPABASE_URL = "https://ktwhwvafywwekfkvskbk.supabase.co";
					const SUPABASE_ANON_KEY =
						"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0d2h3dmFmeXd3ZWtma3Zza2JrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg2OTU1NDgsImV4cCI6MjA4NDI3MTU0OH0.tSCRz7ENeCT3NXt891equmSBfW_UsXHUdKSVMoxveKQ";
					const uid = Number(currentPath.split("/")[2]);
					const apiUrl = `${SUPABASE_URL}/rest/v1/user_status?uid=eq.${uid}&select=*`;
					GM_xmlhttpRequest({
						method: "GET",
						url: apiUrl,
						headers: {
							apikey: SUPABASE_ANON_KEY,
							Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
							"Content-Type": "application/json",
						},
						onload: function (response) {
							try {
								const data = JSON.parse(response.responseText);
								console.debug("查询成功：", data);
								const user = data[0];
								const { last_seen, format } = user;
								const time = new Date(last_seen);
								const context = JSON.parse(
									document.getElementById("lentille-context").innerHTML,
								);
								const slogan =
									context.data.user.slogan || "这个家伙很懒，什么也没有留下";
								const newslogan = format
									.replace(
										"{time}",
										time.getFullYear().toString() +
										"年" +
										(time.getMonth() + 1).toString() +
										"月" +
										time.getDate().toString() +
										"日 " +
										time.getHours().toString() +
										"时" +
										time.getMinutes().toString() +
										"分",
									)
									.replace("{slogan}", slogan);
								console.debug(newslogan);
								try {
									console.debug("checking 2");
									if (
										document.getElementsByClassName("lfe-caption slogan")[0]
											.childNodes[2].data
									) {
										console.debug(true);
										document.getElementsByClassName(
											"lfe-caption slogan",
										)[0].childNodes[2].data = newslogan;
									}
								} catch (e) {
									console.error(e);
								}
								try {
									console.debug("checking 1");
									if (
										document.getElementsByClassName("lfe-caption slogan")[0]
											.childNodes[1].data
									) {
										console.debug(true);
										document.getElementsByClassName(
											"lfe-caption slogan",
										)[0].childNodes[1].data = newslogan;
									}
								} catch (e) {
									console.error(e);
								}
							} catch (e) {
								console.error("解析数据失败：", e);
							}
						},
						onerror: function (err) {
							console.error("请求失败：", err);
						},
					});
				} catch (e) {
					console.error("全局错误：", e);
				}
			}
			if (currentPath.startsWith("/user/mine")) {
				try {
					const SUPABASE_URL = "https://ktwhwvafywwekfkvskbk.supabase.co";
					const SUPABASE_ANON_KEY =
						"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0d2h3dmFmeXd3ZWtma3Zza2JrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg2OTU1NDgsImV4cCI6MjA4NDI3MTU0OH0.tSCRz7ENeCT3NXt891equmSBfW_UsXHUdKSVMoxveKQ";
					const uid = getCurrentUserId();
					const apiUrl = `${SUPABASE_URL}/rest/v1/user_status?uid=eq.${uid}&select=*`;
					console.debug(apiUrl, uid, SUPABASE_ANON_KEY);
					GM_xmlhttpRequest({
						method: "GET",
						url: apiUrl,
						headers: {
							apikey: SUPABASE_ANON_KEY,
							Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
							"Content-Type": "application/json",
						},
						onload: function (response) {
							try {
								const data = JSON.parse(response.responseText);
								console.debug("查询成功：", data);
								const user = data[0];
								const { last_seen, format } = user;
								const time = new Date(last_seen);
								const context = JSON.parse(
									document.getElementById("lentille-context").innerHTML,
								);
								const slogan =
									context.data.user.slogan || "这个家伙很懒，什么也没有留下";
								const newslogan = format
									.replace(
										"{time}",
										time.getFullYear().toString() +
										"年" +
										(time.getMonth() + 1).toString() +
										"月" +
										time.getDate().toString() +
										"日 " +
										time.getHours().toString() +
										"时" +
										time.getMinutes().toString() +
										"分",
									)
									.replace("{slogan}", slogan);
								document.getElementsByClassName(
									"lfe-caption slogan",
								)[0].innerHTML = newslogan;
							} catch (e) {
								console.error("解析数据失败：", e);
							}
						},
						onerror: function (err) {
							console.error("请求失败：", err);
						},
					});
				} catch (e) {
					console.error("全局错误：", e);
				}
			}
			if (
				currentAMLSettings.problemRandom &&
				currentPath.match(/^\/training\/\d+$/)
			) {
				try {
					const randomJumpFromTraining = async function () {
						Swal.fire({
							title: "正在跳题",
							text: "请稍候",
							allowOutsideClick: false,
							allowEscapeKey: false,
							didOpen: () => {
								Swal.showLoading();
							},
						});
						const problems = JSON.parse(document.getElementById('lentille-context').innerHTML).data.training.problems;
						const problem = problems[Math.floor(Math.random() * problems.length)];
						location.replace(
							"https://www.luogu.com.cn/problem/" + problem.pid,
						);
					};
					addKeydownListener(function (event) {
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (!currentPath.match(/^\/training\/\d+$/)) return;
						if (event.code === "KeyR" && (event.ctrlKey || event.metaKey) && event.altKey) {
							event.preventDefault();
							randomJumpFromTraining();
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.problemRandom &&
				currentPath.startsWith("/problem/list")
			) {
				try {
					const randomJumpFromList = async function () {
						Swal.fire({
							title: "正在跳题",
							text: "请稍候",
							allowOutsideClick: false,
							allowEscapeKey: false,
							didOpen: () => {
								Swal.showLoading();
							},
						});
						const type = {
							全部: "all",
							洛谷: "luogu",
							所有: "all",
							主题库: "P",
							入门与面试: "B",
							Codeforces: "CF",
							SPOJ: "SP",
							AtCoder: "AT",
							UVa: "UVA",
						};
						const dif = {
							暂无评定: 0,
							入门: 1,
							"普及−": 2,
							"普及": 3,
							"普及+/提高−": 4,
							"提高": 5,
							"提高+/省选−": 6,
							"省选/NOI−": 7,
							"NOI/NOI+/CTS": 8,
						};
						const tags_response = await fetch(
							"https://www.luogu.com.cn/_lfe/tags/zh-CN",
						);
						const tags_json = await tags_response.json();
						const tags_list = tags_json.tags;
						let tags = {};
						for (const tag of tags_list) {
							tags[tag["name"]] = tag["id"];
						}
						const type_now =
							type[
							document
								.getElementsByClassName("block-item category")[0]
								.getElementsByClassName("selected")[0].textContent
							];
						const tags_now_ = document.getElementsByClassName(
							"toggle-tag selected",
						);
						let tags_now = [];
						let dif_now = -1;
						for (const tag_now_ of tags_now_) {
							if (tags[tag_now_.textContent.trim()]) {
								tags_now.push(tags[tag_now_.textContent.trim()]);
							} else {
								if (dif_now == -1) dif_now = dif[tag_now_.textContent.trim()];
								else dif_now += "|" + dif[tag_now_.textContent.trim()];
							}
						}
						tags_now = [...new Set(tags_now)];
						const keyword_now = (document
							.querySelectorAll('[placeholder="算法、标题或题目编号"]')[0].value || document
								.querySelectorAll('[placeholder="算法、标题或题目编号"]')[1].value)
							.trim();
						const content_now = document.getElementById("LCheck-1").checked;
						let url_now = "https://www.luogu.com.cn/problem/list?";
						url_now += "type=" + type_now;
						if (dif_now != -1) {
							url_now += "&difficulty=" + dif_now.toString();
						}
						if (tags_now.length != 0) {
							url_now += "&tag=" + tags_now.join(",");
						}
						if (keyword_now != "") {
							url_now += "&keyword=" + keyword_now;
						}
						if (content_now) {
							url_now += "&content=true";
						}
						const res = await fetch(url_now, {
							headers: [["x-lentille-request", "content-only"], ["x-aml-skip-intercept", "true"]],
						});
						const json = await res.json();
						const pages = Math.ceil(
							json.data.problems.count / json.data.problems.perPage,
						);
						const page = Math.floor(Math.random() * pages) + 1;
						let problems = [];
						const res_page = await fetch(url_now + "&page=" + page.toString(), {
							headers: [["x-lentille-request", "content-only"], ["x-aml-skip-intercept", "true"]],
						});
						const json_page = await res_page.json();
						for (const problem of json_page.data.problems.result) {
							problems.push(problem["pid"]);
						}
						if (problems.length == 0) {
							await Swal.fire({
								title: "错误",
								text: "未找到符合条件的题目",
								icon: "error",
								confirmButtonText: "确定",
							});
							return;
						}
						location.replace(
							"https://www.luogu.com.cn/problem/" +
							problems[Math.floor(Math.random() * problems.length)],
						);
					};
					addKeydownListener(function (event) {
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (!currentPath.startsWith("/problem/list")) return;
						if (event.code === "KeyR" && (event.ctrlKey || event.metaKey) && event.altKey) {
							event.preventDefault();
							randomJumpFromList();
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.chatMarkdown && currentPath.startsWith("/chat")) {
				try {
					GM_addStyle(`
			.aml-luogu-md-rendered {
				font-family: LXGW WenKai Screen;
				word-wrap: break-word;
				white-space: normal;
			}
			.md-processed .aml-luogu-md-rendered pre {
				white-space: pre-wrap !important;
				word-wrap: break-word !important;
				word-break: break-all !important;
			}
			.md-processed .aml-luogu-md-rendered code {
				white-space: pre-wrap !important;
				overflow-wrap: break-word !important;
			}
			.aml-luogu-md-rendered img {
				max-width: 100%;
				height: auto;
				border-radius: 4px;
				margin: 5px 0;
				cursor: zoom-in;
			}
			.aml-luogu-md-rendered p {
				margin: 0;
			}
			.aml-luogu-md-rendered pre {
				border-radius: 4px;
				padding: 12px;
				overflow: auto;
				margin: 10px 0;
			}
			.aml-luogu-md-rendered code:not(.katex-mathml code) {
				font-family: SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace;
				border-radius: 3px;
				padding: 0.2em 0.4em;
				font-size: 0.9em;
			}
			.aml-luogu-md-rendered blockquote {
				padding: 0 1em;
				margin: 0.8em 0;
				border-left: 5px solid #ccc;
				color: #7e7e7e;
			}
			.message-block > *:not(.delete) {
				box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
				font-family: LXGW WenKai Screen !important;
			}
			.katex-display {
				overflow-x: auto;
				overflow-y: auto;
			}
			.aml-luogu-md-rendered iframe {
				border-radius: 8px;
				min-height: 200px;
				width: 100%;
				min-width: 300px;
			}
			.aml-luogu-md-rendered > div[src^="bilibili://"] {
				min-height: 200px;
				border-radius: 8px;
				overflow: hidden;
				width: 100%;
				min-width: 300px;
			}
		`);
					marked.setOptions({
						gfm: true,
						smartypants: true,
					});
					async function rrenderMarkdown(element) {
						if (element.classList.contains("lfe-caption")) return;
						const rawMarkdown = element.textContent.trim();
						if (!rawMarkdown) return;
						if (element.classList.contains("md-processed")) return;
						element.classList.add("md-processed");
						element.textContent = "";
						const container = document.createElement("div");
						container.className = "aml-luogu-md-rendered";
						try {
							const html = renderMarkdown(rawMarkdown);
							container.innerHTML = DOMPurify.sanitize(html,
								{
									ALLOWED_TAGS: [...defaultTags, 'iframe', 'details', 'summary'],
									ALLOWED_ATTR: [...defaultAttrs, 'allowfullscreen', 'frameborder', 'src', 'alt', 'style'],
									ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|bilibili):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
								}
							);
							setTimeout(() => {
								addCopyButtons(container);
							}, 500);
							container.querySelectorAll("img").forEach((img) => {
								addManagedEventListener(img, "click", () => {
									window.open(img.src, "_blank");
								});
								img.onerror = function () {
									this.style.display = "none";
									const errorSpan = document.createElement("span");
									errorSpan.textContent =
										"[Amazing Luogu] [Message Rendering] 图片加载失败：" +
										(this.alt || "无描述");
									errorSpan.style.color = "#999";
									this.parentNode.insertBefore(errorSpan, this);
								};
							});
							element.appendChild(container);
							addManagedEventListener(container, "dblclick", () => {
								const input = document.querySelector(".editor textarea");
								if (input) {
									input.value += rawMarkdown;
									input.focus();
								}
							});
						} catch (error) {
							await Swal.fire({
								title: "错误",
								text: "渲染错误",
								icon: "error",
								confirmButtonText: "确定",
							});
							element.textContent = rawMarkdown;
							element.classList.remove("md-processed");
						}
					}
					function processNewMessages() {
						document
							.querySelectorAll(".message:not(.md-processed):not(.lfe-caption)")
							.forEach(rrenderMarkdown);
					}
					function startMessageObserver() {
						let observerInterval = setInterval(() => {
							processNewMessages();
						}, 500);
						addManagedEventListener(document, "visibilitychange", () => {
							if (document.hidden) {
								if (observerInterval) {
									clearInterval(observerInterval);
								}
							} else {
								observerInterval = setInterval(() => processNewMessages(), 500);
								processNewMessages();
							}
						});
						processNewMessages();
					}
					function waitForLibraries() {
						if (
							typeof marked !== "undefined" &&
							typeof DOMPurify !== "undefined" &&
							typeof katex !== "undefined" &&
							typeof renderMathInElement !== "undefined"
						) {
							startMessageObserver();
						} else {
							setTimeout(waitForLibraries, 100);
						}
					}
					waitForLibraries();
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.problemColors) {
				try {
					async function color() {
						let lastUpdate = GM_getValue("AMLG_PROBLEM_COLORS_LAST_UPDATE", 0);
						console.debug("lastUpdate:", lastUpdate);
						if (Date.now() - lastUpdate > 31 * 24 * 60 * 60 * 1000) {
							console.debug("需要更新问题颜色");
							GM_xmlhttpRequest({
								method: "GET",
								url: "https://problems.amlg.top/api/all",
								timeout: 200000,
								onload: function (response) {
									console.debug("✅ 请求成功");
									console.debug("状态码：", response.status);
									console.debug("返回数据：", response.responseText);
									try {
										const data = JSON.parse(response.responseText);
										if (Array.isArray(data)) {
											GM_setValue("AMLG_PROBLEM_COLORS", data);
											GM_setValue("AMLG_PROBLEM_COLORS_LAST_UPDATE", Date.now());
										}
										console.debug("解析后的JSON数据：", data);
									} catch (e) {
										console.debug("数据不是标准JSON格式", e);
									}
								},
								onerror: function (error) {
									console.error("❌ 请求失败：", error);
								},
								ontimeout: function () {
									console.error("⏱️ 请求超时");
								},
							});
						}
					}
					color();
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.problemColors) {
				try {
					console.debug(Date.now(), "Starting to set up problem color map...");
					const CACHE_TTL = 30 * 24 * 60 * 60 * 1000;
					const CACHE_KEY = "AMLG_PROBLEM_COLORS_CACHED";
					const cachedData = GM_getValue(CACHE_KEY, {
						expireTime: 0,
						colorEntries: [],
						version: "0.9.6",
					});
					let problemColorMap;
					if (
						cachedData &&
						Date.now() < cachedData.expireTime &&
						cachedData.colorEntries.length != 0 &&
						cachedData.version == "0.9.6"
					) {
						problemColorMap = new Map(cachedData.colorEntries);
						console.debug(
							Date.now(),
							"Using cached problem color map (valid for 30d)",
						);
					} else {
						const rawColors = GM_getValue("AMLG_PROBLEM_COLORS", []);
						const colorEntries = rawColors
							.filter((p) => p && p.id)
							.map((p) => {
								const d = Number(p.difficulty);
								return [p.id, Number.isFinite(d) ? d : 0];
							});
						problemColorMap = new Map(colorEntries);
						GM_setValue(CACHE_KEY, {
							colorEntries: colorEntries,
							expireTime: Date.now() + CACHE_TTL,
							createTime: Date.now(),
							version: "0.9.6",
						});
						console.debug(
							Date.now(),
							"Problem color map set up & cached for 30 days.",
						);
					}
					function formatDifficultyColor(difficulty) {
						const d = Number(difficulty);
						const isDark = document.documentElement.classList.contains("al-dark");
						if (!Number.isFinite(d) || d <= 0) {
							return isDark ? "rgb(154, 164, 178)" : "rgb(232, 232, 232)";
						}
						const rank = ACHIEVEMENT_RANKS[d];
						if (!rank) return null;
						return isDark ? rank.dark : rank.color;
					}
					async function getProblemColor(problemPid, isPriority = false) {
						if (problemColorMap.has(problemPid)) {
							return formatDifficultyColor(problemColorMap.get(problemPid));
						}
						return null;
					}
					function isValidProblemPid(pid) {
						if (pid.startsWith("UVA")) return true;
						if (pid.startsWith("T")) return false;
						if (pid.startsWith("U")) return false;
						if (pid.startsWith("AT_")) return true;
						if (!/[a-zA-Z]/.test(pid)) return false;
						if (!/[0-9]/.test(pid)) return false;
						return true;
					}
					async function colorizeProblemLink(linkElement) {
						let pid = linkElement.href.split("/").pop();
						let isPriority = false;
						if (pid.includes("?forum=")) {
							pid = pid.split("=").pop();
							isPriority = true;
						}
						pid = pid.split("?")[0];
						pid = pid.split("=").pop();
						if (!isValidProblemPid(pid)) return;
						if (linkElement.innerText.startsWith(pid)) {
							const firstChild = linkElement.children[0];
							if (
								firstChild &&
								firstChild.matches("span.pid") &&
								firstChild.innerText === pid
							) {
								const color = await getProblemColor(pid, isPriority);
								if (!color) return;
								firstChild.style.color = color;
								firstChild.style.fontWeight = "bold";
							} else if (
								firstChild &&
								firstChild.tagName === "B" &&
								firstChild.innerText === pid
							) {
								const color = await getProblemColor(pid, isPriority);
								if (!color) return;
								firstChild.style.color = color;
							} else {
								const color = await getProblemColor(pid, isPriority);
								if (!color) return;
								const innerHTML = linkElement.innerHTML;
								linkElement.innerHTML = innerHTML.replace(
									pid,
									`<b style="color: ${color};">${pid}</b>`,
								);
							}
						}
					}
					async function startColorizing() {
						const observer = new MutationObserver(async (mutations) => {
							for (const mutation of mutations) {
								if (mutation.type === "childList") {
									for (const node of mutation.addedNodes) {
										if (node.nodeType === Node.ELEMENT_NODE) {
											const links = node.querySelectorAll("a[href]");
											if (node.matches("a[href]")) {
												colorizeProblemLink(node);
											}
											for (const link of links) {
												colorizeProblemLink(link);
											}
										}
									}
								} else if (mutation.type === "characterData") {
									if (mutation.target.parentElement.matches("span.pid")) {
										const pid = mutation.target.textContent;
										const color = await getProblemColor(pid);
										if (!color) continue;
										mutation.target.parentElement.style.color = color;
										mutation.target.parentElement.style.fontWeight = "bold";
									}
								}
							}
						});
						observer.observe(document, {
							childList: true,
							subtree: true,
							characterData: true,
						});
						const allLinks = document.querySelectorAll("a[href]");
						for (const link of allLinks) {
							colorizeProblemLink(link);
						}
					}
					setTimeout(startColorizing, 1500);
					unsafeWindow.__amlRecolorProblemColors = () => {
						document.querySelectorAll("a[href]").forEach((link) => {
							colorizeProblemLink(link);
						});
					};
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.problemJumper) {
				try {
					function cleanPidForAT(pid) {
						while (true) {
							const original = pid;
							pid = pid.replace(/[ #【】\[\]（）\t\.。\r\n]/g, "");
							pid = pid.replace(/\-/g, "_");
							if (original === pid) break;
						}
						return pid;
					}
					function cleanPidForNormal(pid) {
						while (true) {
							const original = pid;
							pid = pid.replace(/[ 【】\[\]（）_\-#\t\.。\r\n]/g, "");
							if (original === pid) break;
						}
						return pid;
					}
					function isAllDigits(str) {
						for (let char of str) {
							const code = char.codePointAt(0);
							if (code < 0x30 || code > 0x39) {
								return false;
							}
						}
						return true;
					}
					function jumpToProblem(rawProblemName) {
						let problemName = rawProblemName;
						let isFound = false;
						let processedPid;
						problemName = problemName.toUpperCase();
						problemName = cleanPidForAT(problemName);
						if (problemName.startsWith("AT_") && problemName.includes("_")) {
							const lastUnderscoreIndex = problemName.lastIndexOf("_");
							if (lastUnderscoreIndex > 3) {
								const contestPart = problemName.substring(3, lastUnderscoreIndex);
								const taskPart = problemName.substring(lastUnderscoreIndex + 1);
								if (
									isAllDigits(contestPart.replace(/[a-zA-Z_]/g, "")) &&
									taskPart.length > 0 &&
									taskPart.length <= 2
								) {
									const finalPid = "AT_" + contestPart + "_" + taskPart;
									window.open("https://www.luogu.com.cn/problem/" + finalPid);
									return;
								}
								if (
									isAllDigits(contestPart.replace(/[a-zA-Z_]/g, "")) &&
									taskPart.length > 2 &&
									taskPart.length <= 10 &&
									/^[a-zA-Z]+$/.test(taskPart)
								) {
									const finalPid = "AT_" + contestPart + "_" + taskPart;
									window.open("https://www.luogu.com.cn/problem/" + finalPid);
									return;
								}
							}
						}
						const atContestMatch = problemName.match(/^AT(\d+)CONTEST_([A-Z])$/);
						if (atContestMatch) {
							const contestId = atContestMatch[1];
							const taskId = atContestMatch[2];
							window.open(
								"https://www.luogu.com.cn/problem/AT" +
								contestId +
								"Contest_" +
								taskId,
							);
							return;
						}
						const cfMatch = problemName.match(/^CF(\d+)([A-Z][0-9]?)$/);
						if (cfMatch) {
							const contestId = cfMatch[1];
							const taskId = cfMatch[2];
							window.open(
								"https://www.luogu.com.cn/problem/CF" + contestId + taskId,
							);
							return;
						}
						problemName = cleanPidForNormal(problemName);
						const prefixMap = { P: "P", T: "T", U: "U", B: "B" };
						for (const [prefix, fullPrefix] of Object.entries(prefixMap)) {
							if (problemName.startsWith(prefix)) {
								processedPid = problemName.substr(prefix.length);
								if (isAllDigits(processedPid) && processedPid.length >= 1) {
									isFound = true;
									const finalPid = fullPrefix + processedPid;
									window.open("https://www.luogu.com.cn/problem/" + finalPid);
									return;
								}
							}
						}
						if (
							isAllDigits(problemName) &&
							problemName.length >= 4 &&
							problemName.length <= 5
						) {
							const finalPid = "P" + problemName;
							window.open("https://www.luogu.com.cn/problem/" + finalPid);
							return;
						}
						if (!isFound) {
						}
					}
					function getSelectedText() {
						const activeElement = document.activeElement;
						let selectedText = "";
						if (!activeElement) return "";
						if (
							activeElement.tagName === "INPUT" ||
							activeElement.tagName === "TEXTAREA"
						) {
							selectedText = activeElement.value.substring(
								activeElement.selectionStart,
								activeElement.selectionEnd,
							);
						} else {
							selectedText = window.getSelection().toString();
						}
						return selectedText.trim();
					}
					function isEditableTarget(target) {
						let el = target;
						if (!el) return false;
						if (el.nodeType === 3) el = el.parentElement;
						if (!el || !el.closest) return false;
						return !!el.closest(
							'input, textarea, select, [contenteditable]:not([contenteditable="false"]), .editor, .CodeMirror, .cm-editor, .monaco-editor, .ace_editor',
						);
					}
					function handleJumpRequest() {
						const selectedText = getSelectedText();
						if (selectedText === "" || selectedText === null) return;
						jumpToProblem(selectedText);
					}
					addManagedEventListener(document, "dblclick", function (event) {
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (isEditableTarget(event.target)) return;
						handleJumpRequest();
					});
					addKeydownListener(function (event) {
						if (window.location.hostname !== "www.luogu.com.cn") return;
						if (!currentPath.match(/^\/problem\/\w+/)) return;
						if (event.code === "KeyJ" && event.ctrlKey && event.shiftKey) {
							handleJumpRequest();
						} else if (
							event.code === "KeyJ" &&
							(event.ctrlKey || event.metaKey) &&
							event.shiftKey &&
							event.altKey
						) {
							handleJumpRequest();
						} else if (event.code === "KeyG" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
							handleJumpRequest();
						} else if (event.code === "KeyM" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
							handleJumpRequest();
						} else if (event.code === "KeyV" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
							handleJumpRequest();
						} else if (event.code === "KeyL" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
							handleJumpRequest();
						}
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.saveStationJumper) {
				try {
					if (window.location.hostname === "www.luogu.com") {
						if (
							window.location.pathname.startsWith("/article/") ||
							window.location.pathname.startsWith("/paste/")
						) {
							let newUrl = `https://luogu.amlg.top${window.location.pathname}`;
							if (!currentAMLSettings.useAMLGTOP) {
								newUrl = `https://www.luogu.me${window.location.pathname}`;
							}
							window.location.replace(newUrl);
							return;
						}
					}
					setTimeout(function () {
						if (
							window.location.hostname === "www.luogu.com.cn" &&
							(window.location.pathname.startsWith("/article/") ||
								window.location.pathname.startsWith("/paste/"))
						) {
							const warningTitle = document.querySelector(
								"body > div:nth-child(2) > div > h3",
							);
							if (document.title == "安全访问中心 - 洛谷") {
								const urlElement = document.querySelector("#url");
								if (urlElement) {
									if (!currentAMLSettings.useAMLGTOP) {
										urlElement.textContent = urlElement.textContent
											.replace("luogu.com", "luogu.me")
											.replace("luogu.com.cn", "luogu.me");
									} else {
										urlElement.textContent = urlElement.textContent
											.replace("www.luogu.com", "luogu.amlg.top")
											.replace("www.luogu.com.cn", "luogu.amlg.top");
									}
								}
								const continueLink = document.querySelector(
									"body > div:nth-child(2) > div > p:nth-child(5) > a",
								);
								if (continueLink) {
									if (!currentAMLSettings.useAMLGTOP) {
										continueLink.href = continueLink.href
											.replace("luogu.com", "luogu.me")
											.replace("luogu.com.cn", "luogu.me");
									} else {
										continueLink.href = continueLink.href
											.replace("www.luogu.com", "luogu.amlg.top")
											.replace("www.luogu.com.cn", "luogu.amlg.top");
									}
								}
							}
							return;
						}
					}, 500);
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.autoCheckIn && window.location.pathname === "/") {
				try {
					function performCheckIn() {
						const punchButtons = document.getElementsByName("punch");
						if (punchButtons && punchButtons.length > 0) {
							const button = punchButtons[0];
							if (!button.disabled) {
								button.click();
								if (
									"Notification" in window &&
									Notification.permission === "granted"
								) {
									new Notification("洛谷自动签到", { body: "签到成功！" });
								} else if (
									"Notification" in window &&
									Notification.permission !== "denied"
								) {
									Notification.requestPermission().then((permission) => {
										if (permission === "granted") {
											new Notification("洛谷自动签到", { body: "签到成功！" });
										}
									});
								}
							}
						}
					}
					setTimeout(performCheckIn, 1000);
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.walineEnabled && window.location.pathname == '/') {
				try {
					let walineInitialized = false;
					let currentMode = 'watching';
					function getBenbenContainer() {
						const feed = document.querySelector('#feed');
						if (feed) {
							let parent = feed.closest('.lg-index-benben');
							if (parent) return parent;
							return feed.closest('.lg-article')?.parentNode || feed.parentNode;
						}
						return null;
					}
					function ensureWalineContainer() {
						let container = document.getElementById('waline-container');
						if (container) return container;
						const parent = getBenbenContainer();
						if (!parent) return null;
						container = document.createElement('div');
						container.id = 'waline-container';
						container.className = 'lg-article';
						container.style.display = 'none';
						const walineDiv = document.createElement('div');
						walineDiv.id = 'waline';
						container.appendChild(walineDiv);
						parent.appendChild(container);
						return container;
					}
					function showWaline() {
						const feed = document.querySelector('#feed');
						const feedMore = document.querySelector('#feed-more');
						const walineContainer = ensureWalineContainer();
						if (!walineContainer) {
							setTimeout(showWaline, 300);
							return;
						}
						if (feed) feed.style.display = 'none';
						if (feedMore) feedMore.style.display = 'none';
						walineContainer.style.display = '';
						if (!walineInitialized && window.Waline) {
							window.Waline.init({
								el: '#waline',
								serverURL: 'https://waline.amlg.top',
								path: window.location.pathname,
								html: false
							});
							walineInitialized = true;
							GM_addStyle(`.wl-rss { max-width: 100% !important; }`);
						} else if (!window.Waline) {
							console.warn('[Waline] 模块未加载');
						}
						currentMode = 'waline';
					}
					function hideWalineAndRestore() {
						const feed = document.querySelector('#feed');
						const feedMore = document.querySelector('#feed-more');
						const walineContainer = document.getElementById('waline-container');
						if (feed) feed.style.display = '';
						if (feedMore) feedMore.style.display = '';
						if (walineContainer) walineContainer.style.display = 'none';
						currentMode = 'watching';
					}
					function addWalineTab() {
						const nav = document.querySelector('#home-center-nav');
						if (!nav) {
							setTimeout(addWalineTab, 500);
							return;
						}
						if (nav.querySelector('[data-mode="waline"]')) return;
						const li = document.createElement('li');
						li.className = 'feed-selector';
						li.setAttribute('data-mode', 'waline');
						const a = document.createElement('a');
						a.style.cursor = 'pointer';
						a.textContent = '匿名犇犇';
						li.appendChild(a);
						const allTab = nav.querySelector('[data-mode="all"]');
						if (allTab) {
							allTab.parentNode.insertBefore(li, allTab.nextSibling);
						} else {
							nav.appendChild(li);
						}
						li.addEventListener('click', function (e) {
							e.preventDefault();
							e.stopPropagation();
							document.querySelectorAll('.feed-selector').forEach(el => el.classList.remove('am-active'));
							this.classList.add('am-active');
							showWaline();
						});
					}
					function setupNavInterceptor() {
						const nav = document.querySelector('#home-center-nav');
						if (!nav) {
							setTimeout(setupNavInterceptor, 500);
							return;
						}
						nav.addEventListener('click', function (e) {
							const target = e.target.closest('.feed-selector');
							if (!target) return;
							const mode = target.dataset.mode;
							if (mode === 'waline') return;
							if (currentMode === 'waline') {
								hideWalineAndRestore();
							}
						}, true);
					}
					setTimeout(addWalineTab, 1500);
					setTimeout(setupNavInterceptor, 1600);
					addKeydownListener(function (e) {
						if ((e.ctrlKey && e.altKey && e.key.toLowerCase() === 'w') ||
							(e.metaKey && e.altKey && e.key.toLowerCase() === 'w')) {
							e.preventDefault();
							if (currentMode === 'waline') {
								hideWalineAndRestore();
								const watchingTab = document.querySelector('[data-mode="watching"]');
								if (watchingTab) watchingTab.click();
							} else {
								const walineTab = document.querySelector('[data-mode="waline"]');
								if (walineTab) walineTab.click();
								else showWaline();
							}
						}
					});
				} catch (e) {
					console.debug('[Waline Home] 错误:', e);
				}
			}
			if (currentAMLSettings.memoEnabled && window.location.pathname === "/") {
				try {
					GM_addStyle(`
					.aml-memo-content pre {
						padding: 0;
						margin: 0;
						border: none;
						border-radius: 0;
					}
					.aml-memo-content pre code {
						font-size: 1em !important;
						font-weight: normal !important;
					}
					.aml-memo-content {
						font-family: LXGW Wenkai Screen;
					}
					.aml-memo-content .codecopy-btn {
						top: 10px !important;
					}
				`);
					async function renderMemoContent(content) {
						if (typeof content !== "string") return "";
						const container = document.createElement("div");
						container.className = "aml-memo-content";
						try {
							const html = renderMarkdown(content);
							container.innerHTML = DOMPurify.sanitize(html,
								{
									ALLOWED_TAGS: [...defaultTags, 'iframe', 'details', 'summary'],
									ALLOWED_ATTR: [...defaultAttrs, 'allowfullscreen', 'frameborder', 'src', 'alt', 'style'],
									ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|bilibili):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
								}
							);
							setTimeout(() => {
								addCopyButtons(container);
							}, 500);
						} catch (error) {
							await Swal.fire({
								title: "错误",
								text: "渲染错误，",
								icon: "error",
								confirmButtonText: "确定",
							});
							container.innerHTML = content;
						}
						return container;
					}
					async function createMemoElement() {
						if (!currentAMLSettings.memoEnabled) return;
						const memoDiv = document.createElement("div");
						memoDiv.id = "aml-memo-container";
						memoDiv.className = "lg-article";
						const renderedContent = await renderMemoContent(
							currentAMLSettings.memoContent,
						);
						memoDiv.appendChild(renderedContent);
						const xpath = '//h2[normalize-space()="最近讨论"]/ancestor::div[@class="lg-article"]';
						const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
						const targetDiv = result.singleNodeValue;
						if (targetDiv) {
							targetDiv.after(memoDiv);
						}
					}
					createMemoElement();
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.buttonUnlocker) {
				try {
					const config = {
						buttonSelector: "button.swal2-confirm.swal2-styled[disabled]",
						textRegex: /报名 \(\d+s\)/,
						unlockedText: "报名",
						processedMark: "data-luogu-unlocker-processed",
					};
					const protectButton = (button) => {
						button.disabled = false;
						button.innerText = config.unlockedText;
						const protector = new MutationObserver(() => {
							protector.disconnect();
							button.disabled = false;
							button.innerText = config.unlockedText;
							observe();
						});
						const observe = () => {
							protector.observe(button, {
								attributes: true,
								childList: true,
								characterData: true,
								subtree: true,
							});
						};
						observe();
						const parent = button.parentNode;
						if (parent) {
							const removalObserver = new MutationObserver((mutations) => {
								mutations.forEach((mutation) => {
									mutation.removedNodes.forEach((removedNode) => {
										if (removedNode === button) {
											protector.disconnect();
											removalObserver.disconnect();
										}
									});
								});
							});
							removalObserver.observe(parent, { childList: true });
						}
					};
					const bodyObserver = new MutationObserver(() => {
						const button = document.querySelector(config.buttonSelector);
						if (
							button &&
							config.textRegex.test(button.innerText) &&
							!button.hasAttribute(config.processedMark)
						) {
							button.setAttribute(config.processedMark, "true");
							protectButton(button);
						}
					});
					bodyObserver.observe(document.body, {
						childList: true,
						subtree: true,
					});
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.userSearchEnabled &&
				window.location.pathname === "/"
			) {
				try {
					(function () {
						var tar = document
							.getElementsByClassName("lg-index-content")[0]
							.getElementsByClassName("lg-article lg-index-stat")[0].parentNode;
						var ele =
							"<div class='am-u-md-3 aml-delete-tag'><div class='lg-article lg-index-stat'><h2>用户搜索</h2><div class='am-input-group am-input-group-primary am-input-group-sm'><input type='text' class='am-form-field' placeholder='输入要搜索的用户名或用户 UID' id='usernamesearchbox'></div><p><button class='am-btn am-btn-danger am-btn-sm' id='usernamesearch'>进入用户主页</button></p></div></div>";
						unsafeWindow.$(tar).after(ele);
						document
							.getElementsByClassName("lg-index-content")[0]
							.getElementsByClassName("am-u-md-9")[0]
							.setAttribute("class", "am-u-md-6");
						function searchname() {
							var username = document.getElementById("usernamesearchbox").value;
							fetch(
								"https://www.luogu.com.cn/api/user/search?keyword=" + username,
							).then(async (response) => {
								var arr = await response.json();
								if (arr["users"][0] == null) {
									await Swal.fire("提示", "找不到用户", "warning");
									return;
								}
								var tarid = arr["users"][0].uid;
								console.debug(tarid);
								location.href = "https://www.luogu.com.cn/user/" + tarid;
							});
						}
						document.getElementById("usernamesearch").onclick = function () {
							searchname();
						};
						unsafeWindow
							.$(document.getElementById("usernamesearchbox"))
							.keydown(function (e) {
								if (e.keyCode == 13) {
									searchname();
								}
							});
						const reflowCharts = () => {
							let pending = 0;
							["#container", "#container2"].forEach((sel) => {
								const el = unsafeWindow.$(sel)[0];
								if (!el) return;
								const chart = unsafeWindow.$(el).highcharts();
								if (chart && typeof chart.reflow === "function") {
									chart.reflow();
								} else {
									pending++;
								}
							});
							return pending;
						};
						let reflowTries = 0;
						const tryReflow = () => {
							try {
								if (reflowCharts() > 0 && ++reflowTries < 10) {
									setTimeout(tryReflow, 300);
								}
							} catch (e) {
								console.error("Highcharts reflow error:", e);
							}
						};
						tryReflow();
					})();
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.problemJumpStyling &&
				window.location.pathname === "/"
			) {
				try {
					const applyJumpStyling = () => {
						const inputGroup = document.querySelector(".am-input-group");
						const jumpBtn = document.getElementsByName("goto")[0];
						const inputField =
							document.getElementsByClassName("am-form-field")[0];
						if (inputGroup && jumpBtn && inputField) {
							inputGroup.appendChild(jumpBtn);
							inputGroup.style.whiteSpace = "nowrap";
							inputField.style.width = "82.7565%";
							jumpBtn.innerHTML =
								'<svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="magnifying-glass" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="svg-inline--fa fa-magnifying-glass"><path fill="currentColor" d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" class=""></path></svg>';
							jumpBtn.style.marginLeft = "6px";
							jumpBtn.style.padding = "8px 10px";
						} else {
							setTimeout(applyJumpStyling, 500);
						}
					};
					if (document.readyState === "loading") {
						addManagedEventListener(document, "DOMContentLoaded", applyJumpStyling);
					} else {
						setTimeout(applyJumpStyling, 500);
					}
				} catch (e) {
					console.debug(e);
				}
			}
			if (
				currentAMLSettings.autoExpandBenben &&
				window.location.pathname === "/"
			) {
				try {
					const blockedUids = currentAMLSettings.benbenBlockedUids;
					const filterBenben = (uid) => {
						const links = document.querySelectorAll(
							`#feed a[href="/user/${uid}"]:not(.center)`,
						);
						links.forEach((link) => {
							let parentElement = link;
							for (let i = 0; i < 5; i++) {
								if (parentElement.parentElement) {
									parentElement = parentElement.parentElement;
								} else {
									return;
								}
							}
							if (
								parentElement &&
								parentElement.tagName &&
								parentElement.tagName.toLowerCase() !== "body"
							) {
								parentElement.remove();
							}
						});
					};
					let isCooldown = false;
					let noMoreContent = false;
					const clickExpand = () => {
						if (noMoreContent || isCooldown) return;
						const moreBtn = unsafeWindow.$("#feed-more")[0];
						const feed = unsafeWindow.$feed && unsafeWindow.$feed[0];
						if (!moreBtn || !feed) return;
						if (
							moreBtn.style.display == "none" ||
							unsafeWindow.feedMode == "all" ||
							moreBtn.textContent.trim() != "点击查看更多..." ||
							feed.childElementCount == 0
						) {
							return;
						}
						const endMarkers = document.querySelectorAll(".lg-article");
						let foundEnd = false;
						for (let el of endMarkers) {
							const h2 = el.querySelector("h2");
							if (h2 && h2.innerText.trim() === "没有更多动态了") {
								foundEnd = true;
								h2.innerText = "动态到底啦！";
								h2.style.color = "#6366f1";
								h2.style.textAlign = "center";
								break;
							}
						}
						if (foundEnd) {
							noMoreContent = true;
							return;
						}
						const expandButton = document.querySelector(
							"div.lg-article.am-text-center > a",
						);
						if (expandButton) {
							const rect = expandButton.getBoundingClientRect();
							const isVisible =
								rect.top >= 0 &&
								rect.left >= 0 &&
								rect.bottom <=
								(window.innerHeight || document.documentElement.clientHeight) &&
								rect.right <=
								(window.innerWidth || document.documentElement.clientWidth);
							if (isVisible) {
								expandButton.click();
								isCooldown = true;
								setTimeout(() => {
									isCooldown = false;
								}, 1000);
							}
						}
					};
					blockedUids.forEach((uid) => {
						setInterval(() => {
							if (currentAMLSettings.autoExpandBenben) {
								filterBenben(uid);
							}
						}, 20);
					});
					setTimeout(() => {
						setInterval(() => {
							if (currentAMLSettings.autoExpandBenben) {
								clickExpand();
							}
						}, 200);
					}, 500);
				} catch (e) {
					console.debug(e);
				}
			}
			function escapeHtml(unsafe) {
				if (typeof unsafe !== "string") {
					return String(unsafe || "");
				}
				return unsafe
					.replace(/&/g, "&amp;")
					.replace(/</g, "&lt;")
					.replace(/>/g, "&gt;")
					.replace(/"/g, "&quot;")
					.replace(/'/g, "&#039;");
			}
			if (
				window.location.pathname.includes("/problem/") &&
				(window.location.hash === "#ide" || window.location.hash === "#submit") &&
				currentAMLSettings.defaultCodeEnabled
			) {
				try {
					const checkAndFillEditor = () => {
						const editorElement = document.querySelector(".cm-content");
						if (
							editorElement &&
							editorElement.textContent.trim() === ''
						) {
							const defaultCode = GM_getValue("amlDefaultCodeContent", "");
							if (defaultCode) {
								const tempDiv = document.createElement("div");
								tempDiv.textContent = defaultCode;
								const escapedHtmlString = tempDiv.innerHTML;
								const escapedCode = defaultCode
									.replace(/&/g, "&amp;")
									.replace(/</g, "&lt;")
									.replace(/>/g, "&gt;")
									.replace(/\n/g, "<br>");
								editorElement.innerHTML = escapedCode;
							}
						}
					};
					const intervalId = setInterval(() => {
						if (document.querySelector(".cm-content")) {
							checkAndFillEditor();
							clearInterval(intervalId);
						}
					}, 500);
				} catch (e) {
					console.debug(e);
				}
			}
			if (currentAMLSettings.emojiRenderingEnabled) {
				try {
					var R = "color: #E67E22;";
					function s(e, ...t) {
						console.debug(`%c[lgse] ${e}`, R, ...t);
					}
					var d = [
						[".am-comment-bd", [/^\/$/]],
						[".collapsed-wrapper", [/^\/discuss\/.*$/]],
						[".content", [/^\/user\/.*$/]],
						[".message", [/^\/chat.*$/]],
					];
					function V() {
						for (let e = 0; e < d.length; e++)
							for (let t = 0; t < d[e][1].length; t++)
								if (d[e][1][t].test(document.location.pathname)) return !0;
						return !1;
					}
					function U() {
						let e = [];
						for (let t = 0; t < d.length; t++)
							for (let n = 0; n < d[t][1].length; n++)
								d[t][1][n].test(document.location.pathname) &&
									(e[e.length] = document.querySelectorAll(d[t][0]));
						return e;
					}
					var r = [
						["aini", "\u7231\u4F60"],
						["aiq", "\u7231\u60C5"],
						["am", "\u50B2\u6162"],
						["azgc", "\u6697\u4E2D\u89C2\u5BDF"],
						["baiy", "\u767D\u773C"],
						["bangbangt", "\u68D2\u68D2\u7CD6"],
						["banzz", "\u642C\u7816\u4E2D"],
						["baojin", "\u7206\u7B4B"],
						["bb", "\u4FBF\u4FBF"],
						["bkx", "\u4E0D\u5F00\u5FC3"],
						["bl", "\u98D9\u6CEA"],
						["bp", "\u97AD\u70AE"],
						["bq", "\u62B1\u62F3"],
						["bs", "\u9119\u89C6"],
						["bt", "\u62DC\u6258"],
						["bu", "\u4E0D"],
						["bx", "\u62DC\u8C22"],
						["bz", "\u95ED\u5634"],
						["cd", "\u83DC\u5200"],
						["cg", "\u5403\u74DC"],
						["ch", "\u64E6\u6C57"],
						["cha", "\u8336"],
						["chi", "\u5403"],
						["cj", "\u5DEE\u52B2"],
						["cp", "\u949E\u7968"],
						["cs", "\u6CA7\u6851"],
						["cy", "\u5472\u7259"],
						["dan", "\u86CB"],
						["dao", "\u5200"],
						["dax", "\u5927\u7B11"],
						["db", "\u60A0\u95F2"],
						["dg", "\u86CB\u7CD5"],
						["dk", "\u5927\u54ED"],
						["dl", "\u706F\u7B3C"],
						["doge", "\u72D7\u5934"],
						["dx", "\u51CB\u8C22"],
						["dy", "\u5F97\u610F"],
						["dz", "\u70B9\u8D5E"],
						["ee", "\u5443"],
						["emm", "\u55EF..."],
						["fad", "\u53D1\u6296"],
						["fan", "\u996D"],
						["fd", "\u53D1\u5446"],
						["fendou", "\u594B\u6597"],
						["fj", "\u98DE\u673A"],
						["fn", "\u6124\u6012"],
						["fw", "\u98DE\u543B"],
						["gg", "\u5C34\u5C2C"],
						["gun", "\u8BF7\uFF08\u6EDA\uFF09"],
						["gy", "\u52FE\u5F15"],
						["gz", "\u9F13\u638C"],
						["hanx", "\u61A8\u7B11"],
						["haob", "\u597D\u68D2"],
						["hb", "\u7EA2\u5305"],
						["hc", "\u82B1\u75F4"],
						["hd", "\u597D\u7684"],
						["hec", "\u559D\u5F69"],
						["hhd", "\u5475\u5475\u54D2"],
						["hn", "\u559D\u5976"],
						["hp", "\u5BB3\u6015"],
						["hq", "\u54C8\u6B20"],
						["hsh", "\u6325\u624B"],
						["ht", "\u56DE\u5934"],
						["huaix", "\u574F\u7B11"],
						["hx", "\u5BB3\u7F9E"],
						["jd", "\u6FC0\u52A8"],
						["jh", "\u83CA\u82B1"],
						["jiaybb", "\u52A0\u6CB9\u62B1\u62B1"],
						["jiaybs", "\u52A0\u6CB9\u5FC5\u80DC"],
						["jie", "\u9965\u997F"],
						["jk", "\u60CA\u6050"],
						["jw", "\u8857\u821E"],
						["jx", "\u60CA\u559C"],
						["jy", "\u60CA\u8BB6"],
						["ka", "\u53EF\u7231"],
						["kb", "\u62A0\u9F3B"],
						["kel", "\u53EF\u601C"],
						["kf", "\u5496\u5561"],
						["kg", "K\u6B4C"],
						["kk", "\u5FEB\u54ED\u4E86"],
						["kl", "\u9AB7\u9AC5"],
						["kt", "\u78D5\u5934"],
						["kuk", "\u9177"],
						["kun", "\u56F0"],
						["kzht", "\u53E3\u7F69\u62A4\u4F53"],
						["lb", "\u6CEA\u5954"],
						["lengh", "\u51B7\u6C57"],
						["lh", "\u6D41\u6C57"],
						["ll", "\u6D41\u6CEA"],
						["lm", "\u51B7\u6F20"],
						["lq", "\u7BEE\u7403"],
						["lw", "\u793C\u7269"],
						["lyj", "\u8FA3\u773C\u775B"],
						["mdfq", "\u5FD9\u5230\u98DE\u8D77"],
						["mg", "\u73AB\u7470"],
						["mjl", "\u6478\u9526\u9CA4"],
						["mm", "\u5356\u840C"],
						["mwbq", "\u9762\u65E0\u8868\u60C5"],
						["my", "\u6478\u9C7C"],
						["ng", "\u96BE\u8FC7"],
						["nkt", "\u8111\u58F3\u75BC"],
						["oh", "\u6004\u706B"],
						["oy", "\u5662\u54DF"],
						["pch", "\u74E2\u866B"],
						["pj", "\u5564\u9152"],
						["pp", "\u4E52\u4E53"],
						["px", "\u55B7\u8840"],
						["pz", "\u6487\u5634"],
						["qd", "\u7CD7\u5927\u4E86"],
						["qiang", "\u5F3A"],
						["qiao", "\u6572"],
						["qidao", "\u7948\u7977"],
						["qq", "\u4EB2\u4EB2"],
						["qt", "\u62F3\u5934"],
						["ruo", "\u8E29"],
						["sa", "\u793A\u7231"],
						["se", "\u8272"],
						["sh", "\u9001\u82B1"],
						["shd", "\u95EA\u7535"],
						["shl", "\u80DC\u5229"],
						["shq", "\u624B\u67AA"],
						["shuai", "\u8870"],
						["shui", "\u7761"],
						["shxi", "\u53CC\u559C"],
						["sr", "\u9A9A\u6270"],
						["tiao", "\u8DF3\u8DF3"],
						["tl", "\u6258\u8138"],
						["tnl", "\u592A\u96BE\u4E86"],
						["tp", "\u8C03\u76AE"],
						["ts", "\u6258\u816E"],
						["tsh", "\u8DF3\u7EF3"],
						["tt", "\u5934\u79C3"],
						["tuu", "\u5410"],
						["tx", "\u5077\u7B11"],
						["ty", "\u592A\u9633"],
						["wbk", "\u6211\u4E0D\u770B"],
						["whl", "\u95EE\u53F7\u8138"],
						["wl", "\u65E0\u804A"],
						["wn", "\u65E0\u5948"],
						["wosl", "\u6211\u9178\u4E86"],
						["wq", "\u59D4\u5C48"],
						["ws", "\u63E1\u624B"],
						["wul", "\u6342\u8138"],
						["wx", "\u5FAE\u7B11"],
						["wzm", "\u6211\u6700\u7F8E"],
						["xhx", "\u5C0F\u6CB3\u87F9"],
						["xia", "\u5413"],
						["xig", "\u897F\u74DC"],
						["xin", "\u7231\u5FC3"],
						["xjj", "\u5C0F\u7EA0\u7ED3"],
						["xk", "\u7B11\u54ED"],
						["xs", "\u5FC3\u788E"],
						["xu", "\u5618"],
						["xw", "\u732E\u543B"],
						["xy", "\u5C0F\u6837"],
						["xyx", "\u659C\u773C\u7B11"],
						["yao", "\u836F"],
						["yb", "\u62E5\u62B1"],
						["ybyb", "\u5143\u5B9D"],
						["yhh", "\u53F3\u54FC\u54FC"],
						["yiw", "\u7591\u95EE"],
						["yl", "\u6708\u4EAE"],
						["youl", "\u5E7D\u7075"],
						["youtj", "\u53F3\u592A\u6781"],
						["yt", "\u7F8A\u9A7C"],
						["yun", "\u6655"],
						["yx", "\u9634\u9669"],
						["zhd", "\u70B8\u5F39"],
						["zhem", "\u6298\u78E8"],
						["zhh", "\u5DE6\u54FC\u54FC"],
						["zhm", "\u5492\u9A82"],
						["zhq", "\u8F6C\u5708"],
						["zj", "\u518D\u89C1"],
						["zk", "\u6293\u72C2"],
						["zq", "\u8DB3\u7403"],
						["zt", "\u732A\u5934"],
						["zuotj", "\u5DE6\u592A\u6781"],
						["zyj", "\u7728\u773C\u775B"],
					];
						const superEmojis = [
							["360", "亲亲"], ["361", "狗狗笑哭"], ["362", "好兄弟"], ["363", "狗狗可怜"],
							["364", "超级赞"], ["365", "狗狗生气"], ["366", "芒狗"], ["367", "狗狗疑问"],
							["368", "奥特笑哭"], ["369", "彩虹"], ["370", "祝贺"], ["371", "冒泡"],
							["372", "气呼呼"], ["373", "忙"], ["374", "波波流泪"], ["375", "超级鼓掌"],
							["376", "跺脚"], ["377", "嗨"], ["378", "企鹅笑哭"], ["379", "企鹅流泪"],
							["380", "真棒"], ["381", "路过"], ["382", "emo"], ["383", "企鹅爱心"],
							["384", "晚安"], ["385", "太气了"], ["386", "呜呜呜"], ["387", "太好笑"],
							["388", "太头疼"], ["389", "太赞了"], ["390", "太头秃"], ["391", "太沧桑"],
							["396", "狼狗"], ["397", "抛媚眼"], ["398", "超级ok"], ["399", "tui"],
							["400", "快乐"], ["401", "超级转圈"], ["402", "别说话"], ["403", "出去玩"],
							["404", "闪亮登场"], ["405", "好运来"], ["406", "姐是女王"], ["407", "我听听"],
							["408", "臭美"], ["409", "送你花花"], ["410", "么么哒"], ["411", "一起嗨"],
							["412", "开心"], ["413", "摇起来"],
						];
						r.push(...superEmojis);
						const superEmojiAlias = {};
						superEmojis.forEach(([id, name]) => { superEmojiAlias[name] = id; });
						const SUPER_CDN = "https://cdn.amlg.top/amlg/emoji/";
						const isSuperEmoji = (id) => /^\d{3}$/.test(id) && Number(id) >= 360;
					var A = "/%EMOJI%([^<A-Za-z][^>]*<)",
						E =
							'<span class="lgse-emoji-code" style="color: #c8c8c8; font-size: 0.3em;">/%EMOJI%</span><img src="%SOURCE%" alt="%NAME%" title="%NAME%" class="lgse-emoji-image" width="28px" height="28px">$1';
					function M(e) {
						if (e.nodeType === 1) {
							if (e.tagName === "A" || e.tagName === "CODE" || (e.classList && (e.classList.contains("lgse-emoji-code") || e.classList.contains("lgse-emoji-image"))))
								return [!1, e.outerHTML];
							let t = e.childNodes,
								n = !1,
								c = "";
							for (let i = 0; i < t.length; i++) {
								let l = M(t[i]);
								((n = n || l[0]), (c += l[1]));
							}
							return (n && (e.innerHTML = c), [n, e.outerHTML]);
						}
						if (e.nodeType === 3) {
							let t = !1,
								n = `>${e.data} <`;
							for (let c = 0; c < r.length; c++) {
								if (isSuperEmoji(r[c][0]) && !GM_getValue("amlSuperEmojiEnabled", false)) continue;
								let i = new RegExp(A.replace(/%EMOJI%/g, r[c][0]), "g");
								let l;
								if (isSuperEmoji(r[c][0])) {
									l = `<span class="aml-super-emoji" data-lottie-id="${r[c][0]}" title="/${r[c][0]} ${r[c][1]}" style="display:inline-block;width:24px;height:24px;vertical-align:middle;"></span>`;
								} else {
									l = E.replace(/%EMOJI%/g, r[c][0]).replace(/%NAME%/g, r[c][1]);
								}
								for (; i.test(n);) ((n = n.replace(i, l)), (t = !0));
							}
							if (GM_getValue("amlSuperEmojiEnabled", false)) {
								for (const [name, numId] of Object.entries(superEmojiAlias)) {
									let i = new RegExp(A.replace(/%EMOJI%/g, name), "g"),
										l = `<span class="aml-super-emoji" data-lottie-id="${numId}" title="/${name}" style="display:inline-block;width:24px;height:24px;vertical-align:middle;"></span>`;
									for (; i.test(n);) ((n = n.replace(i, l)), (t = !0));
								}
							}
							return [t, n.substring(1, n.length - 2)];
						}
						return [!1, ""];
					}
					function q() {
						let e = U(),
							t = !1;
						for (let n = 0; n < e.length; n++)
							for (let c = 0; c < e[n].length; c++)
								if (e[n][c].lgse_replaced !== "true") {
									let i = M(e[n][c]);
									((t = t || i[0]), (e[n][c].lgse_replaced = "true"));
								}
						t && s("Replaced");
						initSuperEmojiLotties();
					}
					function initSuperEmojiLotties() {
						if (typeof lottie === "undefined") return;
						if (!GM_getValue("amlSuperEmojiEnabled", false)) return;
						if (!window.__amlLottieMemCache) window.__amlLottieMemCache = {};
						if (!window.__amlLottiePending) window.__amlLottiePending = {};
						const LOTTIE_TTL = 365 * 24 * 60 * 60 * 1000;
						const getCached = (id) => {
							if (window.__amlLottieMemCache[id]) return window.__amlLottieMemCache[id];
							try {
								const raw = GM_getValue("amlLottieCache_" + id, null);
								if (raw && raw.ts && Date.now() - raw.ts < LOTTIE_TTL && raw.data) {
									window.__amlLottieMemCache[id] = raw.data;
									return raw.data;
								}
							} catch (e) {}
							return null;
						};
						document.querySelectorAll(".aml-super-emoji:not([data-lottie-inited])").forEach((el) => {
							const id = el.getAttribute("data-lottie-id");
							if (!id) return;
							el.setAttribute("data-lottie-inited", "true");
							const render = (data) => {
								if (!el.isConnected) return;
								const anim = lottie.loadAnimation({
									container: el,
									renderer: "svg",
									loop: false,
									autoplay: false,
									animationData: JSON.parse(JSON.stringify(data)),
								});
								anim.goToAndStop(0, true);
								el.addEventListener("mouseenter", () => { anim.goToAndPlay(0, true); });
								anim.addEventListener("complete", () => { anim.goToAndStop(0, true); });
							};
							const cached = getCached(id);
							if (cached) { render(cached); return; }
							if (window.__amlLottiePending[id]) {
								window.__amlLottiePending[id].push(render);
								return;
							}
							window.__amlLottiePending[id] = [render];
							GM_xmlhttpRequest({
								method: "GET",
								url: SUPER_CDN + id + ".json",
								responseType: "json",
								onload: (res) => {
									if (res.status >= 200 && res.status < 300 && res.response) {
										window.__amlLottieMemCache[id] = res.response;
										try { GM_setValue("amlLottieCache_" + id, { data: res.response, ts: Date.now() }); } catch (e) {}
										(window.__amlLottiePending[id] || []).forEach((cb) => cb(res.response));
									}
									delete window.__amlLottiePending[id];
								},
								onerror: () => {
									delete window.__amlLottiePending[id];
									document.querySelectorAll(`.aml-super-emoji[data-lottie-id="${id}"]`).forEach((e) => e.removeAttribute("data-lottie-inited"));
								},
							});
						});
					}
					const SCAN_INTERVAL = 1000;
					const SEARCH_PANEL_ID = "qq-emoji-search-panel";
					const SEARCH_BUTTON_ID = "qq-emoji-search-toggle";
					let emojiList = [];
					let searchPanelOpen = false;
					var g = [
						"https://fastly.jsdelivr.net/gh/hyc1230/qqemoji/56x56/%EMOJI%.gif",
						"https://mirror.ghproxy.com/https://raw.githubusercontent.com/hyc1230/qqemoji/master/56x56/%EMOJI%.gif",
						"https://qqemoji.heyc.eu.org/56x56/%EMOJI%.gif",
						"https://qqemoji.netlify.app/56x56/%EMOJI%.gif",
					];
					var T = {
						"rep-emj": !0,
						"srh-emj": !0,
						"img-src": 2,
						"chk-upd": !0,
					};
					var m = ["rep-emj", "srh-emj", "img-src", "chk-upd"];
					var o = T;
					function buildEmojiList() {
						const list = [];
						const superOn = GM_getValue("amlSuperEmojiEnabled", false);
						r.forEach(([id, describe]) => {
							if (isSuperEmoji(id) && !superOn) return;
							list.push({
								id: id,
								describe: describe,
								isGif: true,
								isGif2: false,
								isSpecial: false,
								type: "Dynamic (Non-Numeric)",
							});
						});
						return list;
					}
					function toggleSearchPanel() {
						const panel = document.getElementById(SEARCH_PANEL_ID);
						if (panel) {
							if (searchPanelOpen) {
								panel.style.opacity = 0;
								panel.style.visibility = "hidden";
								searchPanelOpen = false;
							} else {
								panel.style.visibility = "visible";
								panel.style.opacity = 1;
								document.getElementById("qq-emoji-search-input").focus();
								searchPanelOpen = true;
								displaySearchResults("");
							}
						}
					}
					function displaySearchResults(query) {
						const resultsDiv = document.getElementById("qq-emoji-search-results");
						if (!resultsDiv) return;
						resultsDiv.innerHTML = "";
						let filtered;
						if (query.trim() === "") {
							filtered = emojiList;
						} else {
							const lowerQuery = query.trim().toLowerCase();
							filtered = emojiList.filter(
								(emoji) =>
									emoji.id.toLowerCase().includes(lowerQuery) ||
									emoji.describe.toLowerCase().includes(lowerQuery),
							);
						}
						if (filtered.length > 0) {
							const gridContainer = document.createElement("div");
							gridContainer.style.display = "grid";
							gridContainer.style.gridTemplateColumns =
								"repeat(auto-fill, minmax(60px, 1fr))";
							gridContainer.style.gap = "5px";
							gridContainer.style.maxHeight = "400px";
							gridContainer.style.overflowY = "auto";
							filtered.forEach((emoji) => {
								const item = document.createElement("div");
								item.style.textAlign = "center";
								item.style.padding = "5px";
								item.style.border = "1px solid #eee";
								item.style.borderRadius = "3px";
								item.style.cursor = "pointer";
								item.onclick = () => {
									const activeElement = document.activeElement;
									if (
										activeElement &&
										(activeElement.tagName === "INPUT" ||
											activeElement.tagName === "TEXTAREA")
									) {
										const startPos = activeElement.selectionStart || 0;
										const endPos = activeElement.selectionEnd || 0;
										const before = activeElement.value.substring(0, startPos);
										const after = activeElement.value.substring(endPos);
										const emojiCode = `/${emoji.id}`;
										activeElement.value = before + emojiCode + after;
										activeElement.dispatchEvent(
											new Event("input", { bubbles: true }),
										);
									}
								};
								if (isSuperEmoji(emoji.id)) {
									item.innerHTML = `
									<span class="aml-super-emoji" data-lottie-id="${emoji.id}" style="display:inline-block;width:48px;height:48px;"></span>
									<div style="font-size: 10px; margin-top: 2px;">${emoji.describe}</div>
									<div style="font-size: 10px; margin-top: 1px; color: gray;">/${emoji.id}</div>
								`;
								} else {
									const imgSrc = g[o["img-src"]].replace(/%EMOJI%/g, emoji.id);
									item.innerHTML = `
									<img src="${imgSrc}" style="width: 48px; height: 48px; vertical-align: middle;">
									<div style="font-size: 10px; margin-top: 2px;">${emoji.describe}</div>
									<div style="font-size: 10px; margin-top: 1px; color: gray;">/${emoji.id}</div>
								`;
								}
								gridContainer.appendChild(item);
							});
							resultsDiv.appendChild(gridContainer);
							initSuperEmojiLotties();
						} else {
							resultsDiv.innerHTML =
								'<p style="text-align: center;">未找到匹配的表情。</p>';
						}
					}
					async function initSearchPanelAndButton() {
						if (document.getElementById(SEARCH_BUTTON_ID)) {
							document.getElementById(SEARCH_BUTTON_ID).remove();
						}
						const button = document.createElement("button");
						button.id = SEARCH_BUTTON_ID;
						button.innerHTML = `<img src="${g[o["img-src"]].replace(/%EMOJI%/g, "bx")}" width="32" height="32">`;
						button.style.position = "fixed";
						button.style.bottom = "20px";
						button.style.left = "20px";
						button.style.zIndex = "1001";
						button.style.padding = "8px 12px";
						button.style.backgroundColor = "#fff";
						button.style.color = "white";
						button.style.border = "none";
						button.style.borderRadius = "12px";
						button.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
						button.style.cursor = "pointer";
						button.onclick = toggleSearchPanel;
						document.body.appendChild(button);
						if (document.getElementById(SEARCH_PANEL_ID)) {
							document.getElementById(SEARCH_PANEL_ID).remove();
						}
						const panel = document.createElement("div");
						panel.id = SEARCH_PANEL_ID;
						panel.style.cssText = `
		opacity: 0;
		visibility: hidden;
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.5);
        z-index: 998;
        align-items: center;
        justify-content: center;
		transition: opacity 0.3s ease, visibility 0.3s ease;
		display: flex;
    `;
						panel.innerHTML = `
    <div class="aml-modal-content" style="transform: translate(-50%, -50%);position: absolute;top: 50%;left: 50%;width:90%;max-width:600px;">
        <div class="aml-modal-header">
            <h4 style="margin:0;color:#1e293b;">表情</h4>
        </div>
        <div class="aml-modal-body">
            <input type="text" id="qq-emoji-search-input" placeholder="输入 ID 或描述（如 &quot;微笑&quot;，&quot;bx&quot;）"
            style="display:block;width:60%;padding:10px;border:1px solid #e2e8f0;border-radius:8px;margin:0 auto 10px;">
            <div id="qq-emoji-search-results" style="max-height:400px;overflow-y:auto;"></div>
        </div>
    </div>
    `;
						document.body.appendChild(panel);
						const input = document.getElementById("qq-emoji-search-input");
						addManagedEventListener(input, "input", () => {
							displaySearchResults(input.value);
						});
						addManagedEventListener(panel, "click", (e) => {
							if (e.target === panel) {
								toggleSearchPanel();
							}
						});
						addManagedEventListener(document, "keydown", (e) => {
							if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
								e.preventDefault();
								toggleSearchPanel();
							}
						});
						GM_addStyle(`
						#qq-emoji-search-results > div > div {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
  cursor: pointer !important;
}
						#qq-emoji-search-results > div > div:hover {
  box-shadow: 0 0 0 2px #6366f1, 0 10px 25px rgba(99, 102, 241, 0.3) !important;
  border-radius: 12px !important;
  z-index: 999 !important;
					}
  #qq-emoji-search-input {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
}
#qq-emoji-search-input:hover {
  border-color: #cbd5e1 !important;
  outline: none !important;
}
#qq-emoji-search-input:focus {
  border-color: #6366f1 !important;
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.3) !important;
  outline: none !important;
}`);
					}
					function loadSettings() {
						try {
							let e = GM_getValue(`LGSE_settings`, "{}");
							s("Settings", e);
							o = JSON.parse(e);
						} catch (e) {
							s(`ERROR ${e}`);
							s("Using default settings");
							o = T;
						}
						for (let e = 0; e < m.length; e++)
							o[m[e]] == null && (o[m[e]] = T[m[e]]);
						E = E.replace(/%SOURCE%/g, g[o["img-src"]]);
					}
					async function init() {
						try {
							loadSettings();
							emojiList = buildEmojiList();
							initSearchPanelAndButton();
							if (o["rep-emj"] && V()) {
								setInterval(q, SCAN_INTERVAL);
								q();
								const containerSelectors = d.map((item) => item[0]);
								const emojiObserver = new MutationObserver((mutations) => {
									for (const mutation of mutations) {
										if (mutation.addedNodes.length > 0) {
											let node = mutation.target;
											while (node && node !== document.body) {
												if (node.matches && containerSelectors.some((sel) => node.matches(sel))) {
													node.lgse_replaced = "false";
													break;
												}
												node = node.parentElement;
											}
										}
									}
								});
								emojiObserver.observe(document.body, { childList: true, subtree: true });
							}
							console.debug("初始化完成");
						} catch (error) {
							s("初始化失败:", error);
						}
					}
					init();
				} catch (e) {
					console.debug(e);
				}
			}
			function compareVersions(v1, v2) {
				const a = v1.split(".").map(Number);
				const b = v2.split(".").map(Number);
				for (let i = 0; i < Math.max(a.length, b.length); i++) {
					const numA = i < a.length ? a[i] : 0;
					const numB = i < b.length ? b[i] : 0;
					if (numA > numB) return 1;
					if (numA < numB) return -1;
				}
				return 0;
			}
			async function renderContestCalendar(force) {
				const API_BASE = "https://contest-calendar-api.amlg.top";
				const CACHE_KEY = "amlContestCalendarCache";
				const CACHE_TTL = 24 * 60 * 60 * 1000;
				const container = document.getElementById("aml-contest-calendar-container");
				if (!container) return;

				const sourceMeta = {
					codeforces: { label: "CF", color: "#1f8acb", url: (c) => `https://codeforces.com/contest/${c.id}` },
					atcoder: { label: "AT", color: "#27ae60", url: () => "https://atcoder.jp/contests/" },
					luogu: { label: "洛谷", color: "#52c41a", url: (c) => `https://www.luogu.com.cn/contest/${c.luoguId || c.id}` },
				};
				const fmtTime = (iso) => (iso ? iso.slice(0, 16).replace("T", " ") : "");
				const fmtDuration = (sec) => {
					if (!sec) return "";
					const h = Math.floor(sec / 3600);
					const m = Math.floor((sec % 3600) / 60);
					return h > 0 ? `${h}小时${m > 0 ? m + "分" : ""}` : `${m}分钟`;
				};
				const renderItem = (c) => {
					const meta = sourceMeta[c.source] || { label: c.source, color: "#888", url: () => "#" };
					return `<div class="aml-cc-item">
						<span class="aml-cc-tag" style="background:${meta.color}">${meta.label}</span>
						<a class="aml-cc-title" href="${meta.url(c)}" target="_blank" rel="noopener">${c.title}</a>
						<span class="aml-cc-time">${fmtTime(c.start)} ~ ${fmtTime(c.end)}</span>
						<span class="aml-cc-dur">${fmtDuration(c.duration)}</span>
					</div>`;
				};
				const renderList = (list) =>
					list.length
						? list.map(renderItem).join("")
						: '<div style="text-align:center;color:#888;padding:20px">暂无数据</div>';

				const showLoading = () => {
					container.innerHTML = '<div style="text-align:center;padding:20px;color:#888;"><i class="fas fa-spinner fa-spin"></i> 加载中...</div>';
				};
				const renderData = (data, isCache) => {
					const recent = data.recent || [];
					const waiting = (data.waiting || []).slice()
						.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
					const now = Date.now();
					const ended = recent
						.filter((c) => new Date(c.end).getTime() < now)
						.sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
					const upcoming = recent
						.filter((c) => new Date(c.end).getTime() >= now)
						.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
					const updated = data.generated_at ? fmtTime(data.generated_at) : "";
					const cacheTag = isCache ? '<span style="color:#faad14;font-size:11px;">（缓存）</span>' : "";
					container.innerHTML = `
						<div class="aml-cc-meta">数据更新于 ${updated} · 已结束 ${ended.length} 场 / 即将开始 ${upcoming.length} 场 / 等待 ${waiting.length} 场 ${cacheTag}</div>
						<div class="aml-cc-section"><h5>近期结束比赛（可赛后补题）</h5><div class="aml-cc-list">${renderList(ended)}</div></div>
						<div class="aml-cc-section"><h5>即将开始 / 进行中比赛</h5><div class="aml-cc-list">${renderList(upcoming)}</div></div>
						<div class="aml-cc-section"><h5>长期后的比赛（7~62天）</h5><div class="aml-cc-list">${renderList(waiting)}</div></div>
						<style>
							.aml-cc-meta { color: #888; font-size: 12px; margin-bottom: 10px; }
							.aml-cc-section h5 { margin: 12px 0 6px; color: #333; font-size: 13px; }
							.aml-cc-list { display: flex; flex-direction: column; gap: 5px; max-height: 300px; overflow-y: auto; }
							.aml-cc-item { display: flex; align-items: center; gap: 6px; padding: 6px 8px; background: #f7f8fa; border-radius: 5px; font-size: 12px; }
							.aml-cc-tag { color: #fff; padding: 1px 6px; border-radius: 3px; font-size: 10px; white-space: nowrap; }
							.aml-cc-title { flex: 1; color: #1f8acb; text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
							.aml-cc-title:hover { text-decoration: underline; }
							.aml-cc-time { color: #555; white-space: nowrap; }
							.aml-cc-dur { color: #888; white-space: nowrap; }
						</style>`;
				};

				if (!force) {
					try {
						const cached = GM_getValue(CACHE_KEY, null);
						if (cached && Date.now() - cached.timestamp < CACHE_TTL && cached.data) {
							renderData(cached.data, true);
							return;
						}
					} catch (e) { }
				}

				showLoading();
				try {
					const metaRes = await fetch(`${API_BASE}/all.json`);
					if (!metaRes.ok) throw new Error(`HTTP ${metaRes.status}`);
					const meta = await metaRes.json();
					const totalPages = meta.total_pages || 1;

					const pagePromises = [];
					for (let p = 1; p <= totalPages; p++) {
						pagePromises.push(fetch(`${API_BASE}/all-${p}.json`).then((r) => r.json()));
					}
					const wlPromise = fetch(`${API_BASE}/all-wl.json`).then((r) => r.json());

					const [pages, wl] = await Promise.all([Promise.all(pagePromises), wlPromise]);
					const data = {
						recent: pages.flatMap((p) => p.contests || []),
						waiting: (wl && wl.contests) || [],
						generated_at: meta.generated_at,
					};

					GM_setValue(CACHE_KEY, { data, timestamp: Date.now() });
					renderData(data, false);
				} catch (err) {
					container.innerHTML = `<div style="text-align:center;padding:20px;color:#ef4444;"><i class="fas fa-exclamation-circle"></i> 加载失败：${err && err.message ? err.message : String(err)}<br><span style="font-size:12px;color:#888;">请稍后重新打开设置面板重试</span></div>`;
				}
			}
			async function initFollowerChecker() {
				if (!currentAMLSettings.followerCheckerEnabled) return;
				const container = document.getElementById("aml-fchecker-container");
				if (!container || container.dataset.inited === "1") return;
				container.dataset.inited = "1";
				const listEl = document.getElementById("aml-fc-list");
				const statusEl = document.getElementById("aml-fc-status");
				const fetchBtn = document.getElementById("aml-fc-fetch-btn");
				const showBtnEl = document.getElementById("aml-fc-show-btn");
				if (!listEl || !statusEl || !fetchBtn || !showBtnEl) return;

				const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
				const SHOW_KEY = "fchecker-setting";
				const readShowBtn = () => {
					try {
						const saved = localStorage.getItem(SHOW_KEY);
						if (saved) return JSON.parse(saved)["show-btn"] !== "false";
					} catch (e) { }
					return true;
				};
				const writeShowBtn = (val) => {
					let obj = {};
					try { obj = JSON.parse(localStorage.getItem(SHOW_KEY)) || {}; } catch (e) { }
					obj["show-btn"] = String(val);
					localStorage.setItem(SHOW_KEY, JSON.stringify(obj));
				};
				showBtnEl.checked = readShowBtn();
				let currentList = null;
				const PAGE_SIZE = 50;
				let currentPage = 1;

				const updateRelation = async (uid, action) => {
					try {
						const res = await fetch("https://www.luogu.com.cn/api/user/updateRelationShip", {
							method: "POST",
							headers: {
								"content-type": "application/json",
								"x-csrf-token": gettoken(),
								"x-requested-with": "XMLHttpRequest",
							},
							body: JSON.stringify({ uid: Number(uid), relationship: Number(action) }),
						});
						return res.ok;
					} catch (e) {
						return false;
					}
				};
				const getColor = (color) => {
					const name = String(color || "").toLowerCase();
					if (name === "cheater") return "var(--lfe-color--yellow-4, #f0a020)";
					if (!/^[a-z][a-z-]{0,19}$/.test(name) || name === "gray") {
						return "var(--lfe-color--grey-3, #888)";
					}
					return `var(--lfe-color--${name}-3, #888)`;
				};
				const parseFollowers = (html) => {
					const m = html.match(/<script id="lentille-context" type="application\/json">([\s\S]*?)<\/script>/);
					if (!m) return { success: false, data: "页面解析失败" };
					try {
						const json = JSON.parse(m[1]);
						if (!json?.data?.users?.result) return { success: false, data: "页面解析失败" };
						return { success: true, data: json.data.users.result, count: json.data.users.count };
					} catch (e) {
						return { success: false, data: "页面解析失败" };
					}
				};
				const getFollowers = async (uid, page) => {
					try {
						const res = await fetch(`https://www.luogu.com.cn/user/${uid}/follower?page=${page}`);
						return parseFollowers(await res.text());
					} catch (err) {
						return { success: false, data: `获取粉丝列表失败: ${err}` };
					}
				};
				const getFollowersCount = async (uid) => {
					try {
						const res = await fetch(`https://www.luogu.com.cn/user/${uid}/follower`);
						const data = parseFollowers(await res.text());
						return data.success ? { success: true, data: data.count } : data;
					} catch (err) {
						return { success: false, data: `获取粉丝数量失败: ${err}` };
					}
				};
				const getAllFollowers = async (uid) => {
					const setProgress = (text) => {
						statusEl.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
					};
					setProgress("正在获取粉丝列表 0%");
					let totalCount = null;
					const pageCache = new Map();
					const fetchPage = async (p) => {
						if (pageCache.has(p)) return pageCache.get(p);
						await sleep(400);
						const res = await getFollowers(uid, p);
						if (!res.success) return null;
						if (typeof res.count === "number") totalCount = res.count;
						pageCache.set(p, res.data);
						return res.data;
					};

					let oldList = null;
					try {
						const saved = localStorage.getItem("fchecker");
						if (saved) oldList = JSON.parse(saved);
					} catch (e) { }
					if (!Array.isArray(oldList)) oldList = null;

					let pCheck = 1;
					if (oldList && oldList.length > 0) pCheck = Math.floor((oldList.length - 1) / 20) + 1;

					const initData = await fetchPage(pCheck);
					if (!initData) {
						statusEl.textContent = "获取粉丝列表失败";
						return null;
					}
					if (totalCount === null) {
						const cdata = await getFollowersCount(uid);
						if (!cdata.success) {
							statusEl.textContent = cdata.data;
							return null;
						}
						totalCount = cdata.data;
					}
					const count = totalCount;
					if (count > 800) {
						statusEl.textContent = "您的粉丝页数太多，为防止高频请求导致封号，禁止使用";
						return null;
					}
					if (count === 0) {
						statusEl.textContent = "共 0 位粉丝";
						return [];
					}

					let resolved = 0;
					const updateProgress = (delta) => {
						resolved += delta;
						setProgress(`正在获取粉丝列表 ${Math.min(100, Math.floor((resolved / count) * 100))}%`);
					};
					const pages = Math.ceil(count / 20);

					if (oldList && oldList.length > 0 && count >= oldList.length) {
						const n = oldList.length;
						const offset = (n - 1) % 20;
						const targetUid = oldList[n - 1].uid;
						if (initData.length > offset && initData[offset].uid === targetUid) {
							const list = oldList.slice(0, n);
							updateProgress(n);
							if (initData.length > offset + 1) {
								const extra = initData.slice(offset + 1);
								list.push(...extra);
								updateProgress(extra.length);
							}
							let ok = true;
							for (let p = pCheck + 1; p <= pages; p++) {
								const pData = await fetchPage(p);
								if (pData) {
									list.push(...pData);
									updateProgress(pData.length);
								} else {
									ok = false;
									break;
								}
							}
							if (ok && list.length === count) return list;
						}
					}

					resolved = 0;
					updateProgress(0);

					const oldMap = new Map();
					if (oldList) for (let i = 0; i < oldList.length; i++) oldMap.set(oldList[i].uid, i);
					const solve = async (p1, p2) => {
						if (p1 > p2) return [];
						if (p1 === p2) {
							const data = await fetchPage(p1);
							if (data) updateProgress(data.length);
							return data;
						}
						if (oldList && oldList.length > 0) {
							const data1 = await fetchPage(p1);
							const data2 = await fetchPage(p2);
							if (!data1 || !data2) return null;
							if (data1.length > 0 && data2.length > 0) {
								const u1 = data1[0];
								const u2 = data2[data2.length - 1];
								if (oldMap.has(u1.uid) && oldMap.has(u2.uid)) {
									const idx1 = oldMap.get(u1.uid);
									const idx2 = oldMap.get(u2.uid);
									const expectedLen = (p2 - p1) * 20 + data2.length;
									const startIdx = (p1 - 1) * 20;
									if (idx1 >= startIdx && idx2 - idx1 + 1 === expectedLen) {
										const res = oldList.slice(idx1, idx2 + 1);
										updateProgress(res.length);
										return res;
									}
								}
							}
						}
						const mid = Math.floor((p1 + p2) / 2);
						const left = await solve(p1, mid);
						if (!left) return null;
						const right = await solve(mid + 1, p2);
						if (!right) return null;
						return left.concat(right);
					};

					const nowList = await solve(1, pages);
					if (nowList && nowList.length === count) return nowList;
					statusEl.textContent = "获取粉丝列表失败";
					return null;
				};

				const renderUser = (user, actionType) => {
					const color = getColor(user.color);
					let btnHtml = "";
					if (readShowBtn() && actionType === "unfollow") {
						btnHtml = `<button class="aml-fc-action" data-uid="${user.uid}" data-action="0" style="background:#ff4d4f">回敬</button>`;
					} else if (readShowBtn() && actionType === "new") {
						btnHtml = `<button class="aml-fc-action" data-uid="${user.uid}" data-action="1" style="background:#52c41a">回关</button>`;
					}
					return `<div class="aml-fc-user">
						<img class="aml-fc-avatar" src="https://cdn.luogu.com.cn/upload/usericon/${user.uid}.png" loading="lazy" alt="">
						<div class="aml-fc-user-main">
							<div class="aml-fc-user-name">
								<a href="/user/${user.uid}" target="_blank" style="color:${color}">${escapeHtml(user.name)}</a>
								${user.badge ? `<span class="aml-fc-badge" style="background:${color}">${escapeHtml(user.badge)}</span>` : ""}
							</div>
							<div class="aml-fc-slogan">${escapeHtml(user.slogan || "这个家伙很懒，什么也没有留下")}</div>
						</div>
						${btnHtml}
					</div>`;
				};
				const bindActions = () => {
					listEl.querySelectorAll(".aml-fc-action").forEach((btn) => {
						addManagedEventListener(btn, "click", async () => {
							const uid = Number(btn.dataset.uid);
							const action = Number(btn.dataset.action);
							btn.disabled = true;
							btn.textContent = "...";
							const ok = await updateRelation(uid, action);
							btn.textContent = ok ? (action === 1 ? "已互关" : "已取关") : "失败或未关注";
							if (!ok) btn.disabled = false;
						});
					});
				};
				const saveSnapshot = () => {
					if (!currentList) return;
					localStorage.setItem("fchecker", JSON.stringify(currentList));
					statusEl.textContent = `已保存当前 ${currentList.length} 位粉丝作为旧列表`;
				};
				const renderDiff = () => {
					if (!currentList) return;
					let oldList = null;
					try { oldList = JSON.parse(localStorage.getItem("fchecker") || "null"); } catch (e) { }
					if (!Array.isArray(oldList)) {
						statusEl.textContent = "还没有旧列表，请先保存哦";
						return;
					}
					const oldMap = new Map(oldList.map((u) => [u.uid, u]));
					const nowMap = new Map(currentList.map((u) => [u.uid, u]));
					const unfollowed = [];
					const added = [];
					oldMap.forEach((u, uid) => { if (!nowMap.has(uid)) unfollowed.push(u); });
					nowMap.forEach((u, uid) => { if (!oldMap.has(uid)) added.push(u); });
					const section = (title, arr, type) =>
						`<div class="aml-fc-section">${title}（${arr.length}）</div>` +
						(arr.length ? arr.map((u) => renderUser(u, type)).join("") : '<div class="aml-fc-empty">无</div>');
					listEl.innerHTML = `<div class="aml-fc-actions">
							<button id="aml-fc-back-btn" class="aml-primary-btn"><i class="fas fa-arrow-left"></i> 返回列表</button>
							<button id="aml-fc-save-btn" class="aml-primary-btn"><i class="fas fa-save"></i> 覆盖旧列表</button>
						</div>
						<div class="aml-fc-users">${section("取关用户", unfollowed, "unfollow")}${section("新粉丝", added, "new")}</div>`;
					bindActions();
					const backBtn = document.getElementById("aml-fc-back-btn");
					const saveBtn = document.getElementById("aml-fc-save-btn");
					backBtn && addManagedEventListener(backBtn, "click", () => renderList(currentList));
					saveBtn && addManagedEventListener(saveBtn, "click", saveSnapshot);
				};
				const renderList = (list) => {
					if (!Array.isArray(list) || list.length === 0) {
						listEl.innerHTML = '<div class="aml-fc-empty">暂无粉丝数据</div>';
						return;
					}
					const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
					if (currentPage > totalPages) currentPage = totalPages;
					if (currentPage < 1) currentPage = 1;
					const start = (currentPage - 1) * PAGE_SIZE;
					const pageUsers = list.slice(start, start + PAGE_SIZE);
					listEl.innerHTML = `<div class="aml-fc-actions">
							<button id="aml-fc-compare-btn" class="aml-primary-btn"><i class="fas fa-code-compare"></i> 对比差异</button>
							<button id="aml-fc-save-btn" class="aml-primary-btn"><i class="fas fa-save"></i> 覆盖旧列表</button>
						</div>
						<div class="aml-fc-users">${pageUsers.map((u) => renderUser(u, "")).join("")}</div>
						<div class="aml-fc-pager">
							<button id="aml-fc-prev-btn" class="aml-primary-btn" ${currentPage <= 1 ? "disabled" : ""}><i class="fas fa-chevron-left"></i> 上一页</button>
							<span>${currentPage} / ${totalPages}（共 ${list.length} 位）</span>
							<button id="aml-fc-next-btn" class="aml-primary-btn" ${currentPage >= totalPages ? "disabled" : ""}>下一页 <i class="fas fa-chevron-right"></i></button>
						</div>`;
					bindActions();
					const compareBtn = document.getElementById("aml-fc-compare-btn");
					const saveBtn = document.getElementById("aml-fc-save-btn");
					const prevBtn = document.getElementById("aml-fc-prev-btn");
					const nextBtn = document.getElementById("aml-fc-next-btn");
					compareBtn && addManagedEventListener(compareBtn, "click", renderDiff);
					saveBtn && addManagedEventListener(saveBtn, "click", saveSnapshot);
					prevBtn && addManagedEventListener(prevBtn, "click", () => {
						if (currentPage > 1) {
							currentPage--;
							renderList(currentList);
						}
					});
					nextBtn && addManagedEventListener(nextBtn, "click", () => {
						if (currentPage < totalPages) {
							currentPage++;
							renderList(currentList);
						}
					});
				};

				addManagedEventListener(showBtnEl, "change", () => {
					writeShowBtn(showBtnEl.checked);
					if (currentList) renderList(currentList);
				});
				addManagedEventListener(fetchBtn, "click", async () => {
					if (fetchBtn.disabled) return;
					fetchBtn.disabled = true;
					try {
						const uid = getCurrentUserId();
						if (!uid) {
							statusEl.textContent = "未登录，无法获取粉丝列表";
							return;
						}
						const now = new Date();
						const lastTime = localStorage.getItem("fchecker-last");
						const todayRaw = localStorage.getItem("fchecker-today");
						if (lastTime && todayRaw && now.toDateString() === lastTime) {
							try { currentList = JSON.parse(todayRaw); } catch (e) { currentList = null; }
						}
						if (!currentList) {
							currentList = await getAllFollowers(uid);
							if (currentList) {
								localStorage.setItem("fchecker-last", now.toDateString());
								localStorage.setItem("fchecker-today", JSON.stringify(currentList));
							}
						}
						if (currentList) {
							statusEl.textContent = `共 ${currentList.length} 位粉丝`;
							currentPage = 1;
							renderList(currentList);
						}
					} finally {
						fetchBtn.disabled = false;
					}
				});
			}
			function initRecordTestcaseBg() {
				if (typeof window.__amlRecordTestcaseBgCleanup === "function") {
					window.__amlRecordTestcaseBgCleanup();
				}
				window.__amlRecordTestcaseBgInit = initRecordTestcaseBg;
				if (!currentAMLSettings.recordTestcaseBgEnabled) return;

				const CACHE_KEY = "amlRecordTestcaseBgCache";
				const CACHE_TTL = 30 * 24 * 60 * 60 * 1000;
				const IMAGE_BASE = "https://cdn.amlg.top/amlg/status/";
				const IMAGE_FILES = {
					AC: "AC.jpg",
					WA: "WA.jpg",
					TLE: "TLE.jpg",
					MLE: "MLE.jpg",
					RE: "RE.jpg",
					OLE: "OLE.jpg",
					PE: "PE.jpg",
					SE: "SE.jpg",
					CE: "CE.jpg",
				};
				const STATUS_ALIAS = {
					AC: "AC",
					WA: "WA",
					TLE: "TLE",
					TL: "TLE",
					MLE: "MLE",
					ML: "MLE",
					RE: "RE",
					OLE: "OLE",
					OL: "OLE",
					PE: "PE",
					SE: "SE",
					CE: "CE",
				};

				let images = null;
				let loading = false;
				let disposed = false;
				let applyTimer = null;

				const isRecordPage = () => /^\/record\/\d+/.test(window.location.pathname);

				const readCache = () => {
					try {
						const cache = GM_getValue(CACHE_KEY, null);
						if (
							cache &&
							cache.images &&
							typeof cache.time === "number" &&
							Date.now() - cache.time < CACHE_TTL
						) {
							return cache.images;
						}
					} catch (e) {
						console.debug(e);
					}
					return null;
				};

				const toBase64 = (buffer) => {
					const bytes = new Uint8Array(buffer);
					let binary = "";
					const chunk = 0x8000;
					for (let i = 0; i < bytes.length; i += chunk) {
						binary += String.fromCharCode.apply(
							null,
							bytes.subarray(i, i + chunk),
						);
					}
					return btoa(binary);
				};

				const loadOne = (key) =>
					new Promise((resolve) => {
						if (typeof GM_xmlhttpRequest !== "function") {
							resolve(false);
							return;
						}
						GM_xmlhttpRequest({
							method: "GET",
							url: IMAGE_BASE + IMAGE_FILES[key],
							responseType: "arraybuffer",
							timeout: 20000,
							onload: (res) => {
								try {
									if (
										res.status >= 200 &&
										res.status < 300 &&
										res.response &&
										res.response.byteLength
									) {
										images[key] =
											"data:image/jpeg;base64," +
											toBase64(res.response);
										resolve(true);
										return;
									}
								} catch (e) {
									console.debug(e);
								}
								resolve(false);
							},
							onerror: () => resolve(false),
							ontimeout: () => resolve(false),
						});
					});

				const loadImages = async () => {
					if (images || loading) return;
					const cached = readCache();
					if (cached) {
						images = cached;
						return;
					}
					loading = true;
					try {
						images = {};
						const keys = Object.keys(IMAGE_FILES);
						const results = await Promise.all(keys.map(loadOne));
						if (disposed) return;
						if (results.every(Boolean)) {
							GM_setValue(CACHE_KEY, { time: Date.now(), images });
						} else if (!Object.keys(images).length) {
							images = null;
						}
					} catch (e) {
						console.debug(e);
						if (!images || !Object.keys(images).length) images = null;
					} finally {
						loading = false;
					}
					applyAll();
				};

				const clearBg = (el) => {
					["background-image", "background-size", "background-position", "background-repeat"].forEach(
						(prop) => el.style.removeProperty(prop),
					);
					delete el.dataset.amlTcBg;
				};

				const hideContent = (tc) => {
					const content = tc.querySelector(".content");
					if (!content) return;
					content.style.setProperty("display", "none", "important");
					content.dataset.amlTcHidden = "1";
				};

				const restoreContent = () => {
					document
						.querySelectorAll('.test-case .content[data-aml-tc-hidden]')
						.forEach((content) => {
							content.style.removeProperty("display");
							delete content.dataset.amlTcHidden;
						});
				};

				const matchStatus = (el) => {
					const raw = (el.textContent || "").replace(/[^A-Za-z]/g, "").toUpperCase();
					if (!raw) return null;
					return STATUS_ALIAS[raw] || STATUS_ALIAS[raw.slice(0, 3)] || STATUS_ALIAS[raw.slice(0, 2)] || null;
				};

				const applyAll = () => {
					if (disposed || !currentAMLSettings.recordTestcaseBgEnabled) return;
					if (!images || !isRecordPage()) return;
					document.querySelectorAll(".test-case").forEach((tc) => {
						if (tc.closest(".info-rows")) return;
						const statusEl = tc.querySelector(".status");
						if (!statusEl) return;
						const key = matchStatus(statusEl);
						if (!key || !images[key]) {
							if (tc.dataset.amlTcBg) clearBg(tc);
							return;
						}
						if (tc.dataset.amlTcBg === key) {
							hideContent(tc);
							return;
						}
						tc.style.setProperty("background-image", `url("${images[key]}")`, "important");
						tc.style.setProperty("background-size", "cover", "important");
						tc.style.setProperty("background-position", "center", "important");
						tc.style.setProperty("background-repeat", "no-repeat", "important");
						tc.dataset.amlTcBg = key;
						hideContent(tc);
					});
				};

				const scheduleApply = () => {
					if (disposed) return;
					clearTimeout(applyTimer);
					applyTimer = setTimeout(() => {
						applyTimer = null;
						try {
							applyAll();
							if (!images && isRecordPage()) loadImages();
						} catch (e) {
							console.debug(e);
						}
					}, 150);
				};

				const observer = new MutationObserver((mutations) => {
					for (const m of mutations) {
						if (m.type === "childList" && m.addedNodes.length) {
							scheduleApply();
							return;
						}
					}
				});
				observer.observe(document.body, { childList: true, subtree: true });

				window.__amlRecordTestcaseBgCleanup = () => {
					disposed = true;
					observer.disconnect();
					clearTimeout(applyTimer);
					applyTimer = null;
					document.querySelectorAll(".test-case[data-aml-tc-bg]").forEach(clearBg);
					restoreContent();
					window.__amlRecordTestcaseBgCleanup = null;
				};

				images = readCache();
				if (images) {
					scheduleApply();
				} else if (isRecordPage()) {
					loadImages();
				}
			}
			async function checkScriptVersion(op) {
				const sources = [
					{
						name: "Official Website",
						versionUrl: "https://amlg.top/Amazing-Luogu/versions.json",
						downloadUrl: "https://amlg.top/Amazing-Luogu/index.user.js",
						priority: 1,
					},
					{
						name: "GitHub Raw Mirror 1",
						versionUrl:
							"https://raw.bgithub.xyz/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"https://raw.bgithub.xyz/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 2",
						versionUrl:
							"http://kr2-proxy.gitwarp.com:9980/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://kr2-proxy.gitwarp.com:9980/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 3",
						versionUrl:
							"http://jp-proxy.gitwarp.com:3000/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://jp-proxy.gitwarp.com:3000/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 4",
						versionUrl:
							"http://gh.catmak.name/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://gh.catmak.name/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 5",
						versionUrl:
							"http://kr1-proxy.gitwarp.com:8081/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://kr1-proxy.gitwarp.com:8081/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 6",
						versionUrl:
							"https://proxy.gitwarp.com/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"https://proxy.gitwarp.com/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 7",
						versionUrl:
							"http://jp1-proxy.gitwarp.com:8123/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://jp1-proxy.gitwarp.com:8123/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 8",
						versionUrl:
							"http://gh.halonice.com/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://gh.halonice.com/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "GitHub Raw Mirror 9",
						versionUrl:
							"http://hk-yd-proxy.gitwarp.com:6699/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"http://hk-yd-proxy.gitwarp.com:6699/https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
					{
						name: "jsDmirror",
						versionUrl:
							"https://fastly.jsdelivr.net/gh/Snow-Domain-Smart-Fox/Amazing-Luogu@refs/heads/main/versions.json",
						downloadUrl:
							"https://fastly.jsdelivr.net/gh/Snow-Domain-Smart-Fox/Amazing-Luogu@refs/heads/main/index.user.js",
					},
					{
						name: "jsDelivr",
						versionUrl:
							"https://fastly.jsdelivr.net/gh/Snow-Domain-Smart-Fox/Amazing-Luogu@refs/heads/main/versions.json",
						downloadUrl:
							"https://fastly.jsdelivr.net/gh/Snow-Domain-Smart-Fox/Amazing-Luogu@refs/heads/main/index.user.js",
					},
					{
						name: "Github Raw",
						versionUrl:
							"https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/versions.json",
						downloadUrl:
							"https://raw.githubusercontent.com/Snow-Domain-Smart-Fox/Amazing-Luogu/refs/heads/main/index.user.js",
					},
				];
				const scriptName = GM_info.script.name;
				const currentVersion = GM_info.script.version;
				let latestVersion = null;
				let downloadUrl = null;
				let sourceUsed = null;
				let allVersionData = [];
				const lastSnoozeTime = GM_getValue("aml_last_snooze_time", 0);
				const oneWeekInMs = 7 * 24 * 60 * 60 * 1000;
				const now = Date.now();
				if (op) {
					if (now - lastSnoozeTime < oneWeekInMs) {
						return;
					}
				}
				const promises = sources.map(
					(source) =>
						new Promise((resolve) => {
							GM_xmlhttpRequest({
								method: "GET",
								url: source.versionUrl.trim(),
								timeout: source.priority ? 10000 : 2000,
								onload: (response) => {
									try {
										const versionData = JSON.parse(response.responseText);
										const version =
											versionData[scriptName]?.release ||
											versionData[scriptName]?.dev;
										if (version) {
											console.debug(
												`发现新版本 ${version} (来自 ${source.name})`,
											);
											resolve({
												version,
												downloadUrl: source.downloadUrl.trim(),
												sourceName: source.name,
												priority: source.priority || 0,
												error: null,
											});
										} else {
											resolve({
												version: null,
												downloadUrl: null,
												sourceName: source.name,
												error: "no_version",
											});
										}
									} catch (error) {
										resolve({
											version: null,
											downloadUrl: null,
											sourceName: source.name,
											error: error,
										});
									}
								},
								onerror: (error) => {
									resolve({
										version: null,
										downloadUrl: null,
										sourceName: source.name,
										error: error,
									});
								},
								ontimeout: () => {
									resolve({
										version: null,
										downloadUrl: null,
										sourceName: source.name,
										error: "timeout",
									});
								},
							});
						}),
				);
				const results = await Promise.all(promises);
				for (const result of results) {
					if (
						result.version &&
						(!latestVersion ||
							compareVersions(result.version, latestVersion) === 1)
					) {
						latestVersion = result.version;
						downloadUrl = result.downloadUrl;
						sourceUsed = result.sourceName;
					}
				}
				for (const result of results) {
					if (result.priority) {
						latestVersion = result.version || latestVersion;
						downloadUrl = result.downloadUrl || downloadUrl;
						sourceUsed = result.sourceName || sourceUsed;
						console.debug(`优先源 ${result.sourceName} 的版本检查结果：`, result);
					}
				}
				console.debug(latestVersion, downloadUrl, sourceUsed);
				if (!latestVersion) {
					return;
				}
				if (compareVersions(latestVersion, currentVersion) === 1) {
					const result = await Swal.fire({
						title: "发现新版本！",
						html: `你的 ${scriptName} 当前版本是 v${currentVersion}，最新版本是 v${latestVersion} (来自 ${sourceUsed})。是否立即更新？`,
						icon: "info",
						showCancelButton: true,
						confirmButtonText: "立即更新",
						cancelButtonText: "稍后提醒",
						reverseButtons: true,
						allowOutsideClick: false,
						allowEscapeKey: false,
					});
					if (result.isConfirmed) {
						window.location.href = downloadUrl;
						GM_setValue("aml_last_snooze_time", now);
					} else {
						GM_setValue("aml_last_snooze_time", now);
					}
				} else {
					GM_setValue("aml_last_snooze_time", now);
				}
			}
			setTimeout(checkScriptVersion(1), 1500);
			if (currentAMLSettings.focusModeEnabled) {
				try {
					if (location.href == 'https://www.luogu.com.cn/problem/U0?focus=true') {
						document.documentElement.innerHTML = document.documentElement.innerHTML.replace('找不到题目', '请认真学习哦！');
					}
					const path = window.location.pathname;
					if (currentAMLSettings.focusModeHidePage) {
						const hidePagePaths = {
							focusModeHideChat: "/chat",
							focusModeHideNotification: "/user/notification",
							focusModeHideArticle: "/article",
							focusModeHidePaste: "/paste",
							focusModeHideSolution: "/problem/solution",
							focusModeHideContest: "/contest",
							focusModeHideUser: "/user",
							focusModeHideTicket: "/ticket",
							focusModeHidediscuss: "/discuss",
							focusModeHideThemeList: "/theme/list",
							focusModeHideImageHosting: "/image",
							focusModeHideTeam: "/team",
							focusModeHideRank: "/ranking",
							focusModeHideJudgement: "/judgement",
							focusModeHideHelp: "/help",
						};
						for (const [key, val] of Object.entries(hidePagePaths)) {
							if (currentAMLSettings[key] && path.startsWith(val)) {
								location.href = 'https://www.luogu.com.cn/problem/U0?focus=true';
								return;
							}
						}
					}
					if (currentAMLSettings.focusModeHideLinksButtons) {
						const hideButtonPaths = {
							focusModeHideChat: "/chat",
							focusModeHideNotification: "/user/notification",
							focusModeHideArticle: "/article",
							focusModeHidePaste: "/paste",
							focusModeHideSolution: "/problem/solution/*",
							focusModeHideContest: "/contest/list",
							focusModeHideTicket: "/ticket/*",
							focusModeHidediscuss: "/discuss",
							focusModeHideThemeList: "/theme/*",
							focusModeHideImageHosting: "/image",
							focusModeHideRank: "/ranking",
							focusModeHideRank2: "/ranking/elo",
							focusModeHideJudgement: "/judgement",
						};
						setInterval(function () {
							for (const [key, val] of Object.entries(hideButtonPaths)) {
								if (currentAMLSettings[key]) {
									if (val.endsWith("/*")) {
										const base = val.slice(0, -2);
										document
											.querySelectorAll(`a[href="${base}"], a[href^="${base}/"], a[href^="${base}?"]`)
											.forEach((el) => el.remove());
										document
											.querySelectorAll(`button[href="${base}"], button[href^="${base}/"], button[href^="${base}?"]`)
											.forEach((el) => el.remove());
									} else {
										const link = document.querySelector(`a[href="${val}"]`);
										if (link) link.remove();
										const button = document.querySelector(`button[href="${val}"]`);
										if (button) button.remove();
									}
								}
							}
							if (currentAMLSettings.focusModeHideRank) {
								const eloLink = document.querySelector('a[href="/ranking/elo"]');
								if (eloLink) eloLink.remove();
							}
						}, 200);
					}
					if (currentAMLSettings.focusModeHideSidebarLeft) {
						let tmp = document.querySelector("nav.sidebar");
						if (tmp) {
							let targetdiv = tmp.querySelectorAll("div.nav-group");
							if (targetdiv.length > 3) targetdiv[3].remove();
						}
					}
					if (currentAMLSettings.focusModeHideSidebarRight) {
						setInterval(function () {
							let tmp = document.querySelector("div.rside");
							if (tmp && tmp.classList.contains("show")) {
								setTimeout(() => {
									if (tmp) {
										let targetdiv = tmp.querySelectorAll("div.nav-group");
										if (currentAMLSettings.focusModeHideUser && targetdiv.length)
											targetdiv[0].style.setProperty(
												"display",
												"none",
												"important",
											);
										if (
											currentAMLSettings.focusModeHideTeam &&
											targetdiv.length > 1
										)
											targetdiv[1].style.setProperty(
												"display",
												"none",
												"important",
											);
										if (
											currentAMLSettings.focusModeHideContest &&
											targetdiv.length > 2
										)
											targetdiv[2].style.setProperty(
												"display",
												"none",
												"important",
											);
									}
								}, 300);
							}
						}, 300);
					}
					if (path == "/" && currentAMLSettings.focusModeHideHome) {
						setTimeout(() => {
							if (
								currentAMLSettings.focusModeHideAD &&
								!currentAMLSettings.focusModeHidePunchAndAd
							) {
								const adEl = document.getElementsByClassName("am-u-md-8")[0];
								if (adEl) adEl.remove();
								var Fortune = document.getElementsByClassName(
									"am-u-md-4 lg-punch am-text-center",
								)[0];
								if (Fortune)
									Fortune.style = "left: 50%; transform: translateX(-50%);";
							}
							if (currentAMLSettings.focusModeHidePunchAndAd) {
								let targetdiv = document.querySelector("div.am-g");
								if (targetdiv)
									targetdiv.style.setProperty("display", "none", "important");
							}
							let targetdiv = document.querySelector("div.lg-right");
							if (targetdiv) {
								let lgArticles = targetdiv.querySelectorAll(".lg-article");
								if (lgArticles.length) {
									let tmp = lgArticles[0];
									tmp.style.setProperty("display", "none", "important");
								}
								if (
									lgArticles.length >= 3 &&
									currentAMLSettings.focusModeHideFriendLinks
								) {
									let tmp = lgArticles[2];
									tmp.style.setProperty("display", "none", "important");
								}
							}
							let targetdiv2 = document.querySelector("div.lg-index-benben");
							if (targetdiv2) {
								let lgArticles = targetdiv2.querySelectorAll(".lg-article");
								if (
									lgArticles.length &&
									currentAMLSettings.focusModeHideContest
								) {
									let tmp = lgArticles[0];
									tmp.style.setProperty("display", "none", "important");
								}
								if (
									lgArticles.length >= 2 &&
									currentAMLSettings.focusModeHidediscuss
								) {
									let tmp = lgArticles[1];
									tmp.style.setProperty("display", "none", "important");
								}
								if (currentAMLSettings.focusModeHideBenben) {
									let isaml = currentAMLSettings.memoEnabled ? 1 : 0;
									let tmp2 = lgArticles[2 + isaml];
									if (tmp2)
										tmp2.style.setProperty("display", "none", "important");
									let tmp3 = lgArticles[3 + isaml];
									if (tmp3)
										tmp3.style.setProperty("display", "none", "important");
									let tmp4 = lgArticles[4 + isaml];
									if (tmp4)
										tmp4.style.setProperty("display", "none", "important");
									const benbenList = document.querySelector(
										"ul.am-comments-list",
									);
									if (benbenList) benbenList.remove();
								}
							}
						}, 200);
					}
					if (
						currentAMLSettings.focusModeHideBenbenMore ||
						currentAMLSettings.focusModeHideBenben
					) {
						GM_addStyle(`#feed-more { display: none !important; }`);
					}
					if (currentAMLSettings.focusModeHideZhiNeng) {
						const hideZhiNeng = () => {
							document.querySelectorAll("h2").forEach((h2) => {
								if (h2.textContent.trim() !== "智能推荐") return;
								h2.style.setProperty("display", "none", "important");
								let el = h2.nextElementSibling;
								while (el && el.tagName !== "H2") {
									el.style.setProperty("display", "none", "important");
									el = el.nextElementSibling;
								}
							});
						};
						hideZhiNeng();
						setInterval(hideZhiNeng, 1000);
					}
					if (currentAMLSettings.focusModeHideFooter) {
						GM_addStyle(`
				footer {
					display: none !important;
				}
			`);
					}
					if (
						path.startsWith("/problem/") &&
						!path.startsWith("/problem/solution") &&
						!path.startsWith("/problem/statistics") &&
						!path.startsWith("/problem/discuss")
					) {
						setTimeout(function () {
							setInterval(function () {
								let targetdiv = document.querySelector("div.l-card");
								if (targetdiv) {
									let links = targetdiv.querySelectorAll("a");
									if (currentAMLSettings.focusModeHideProblemSolutions) {
										links.forEach((link) => {
											if (link.innerText.includes("题解"))
												link.style.setProperty("display", "none", "important");
										});
									}
									if (currentAMLSettings.focusModeHideProblemTickets) {
										links.forEach((link) => {
											if (
												link.innerText.includes("反馈") ||
												link.innerText.includes("Report")
											)
												link.style.setProperty("display", "none", "important");
										});
									}
									if (currentAMLSettings.focusModeHideProblemProviders) {
										let infoRows = targetdiv.querySelectorAll(
											"div.l-flex-info-row",
										);
										if (infoRows.length > 1)
											infoRows[1].style.setProperty(
												"display",
												"none",
												"important",
											);
									}
								}
								if (currentAMLSettings.focusModeHideProblemStats) {
									let statsDiv = document.querySelector("div.color-inv");
									if (statsDiv) {
										let fields = statsDiv.querySelectorAll("div.field");
										fields.forEach((f) =>
											f.style.setProperty("display", "none", "important"),
										);
									}
								}
								let copyBtns = document.querySelectorAll(
									"button.lform-size-middle",
								);
								copyBtns.forEach((btn) => {
									if (btn.innerText.includes("复制"))
										btn.style.setProperty("display", "none", "important");
								});
								if (
									currentAMLSettings.focusModeHideProblemPersonalList ||
									currentAMLSettings.focusModeHideProblemTeamList
								) {
									let labels = Array.from(document.querySelectorAll("label"));
									if (currentAMLSettings.focusModeHideProblemPersonalList) {
										let pLabel = labels.find(
											(l) => l.textContent.trim() === "加入个人题单",
										);
										if (pLabel)
											pLabel.style.setProperty("display", "none", "important");
									}
									if (currentAMLSettings.focusModeHideProblemTeamList) {
										let tLabel = labels.find(
											(l) => l.textContent.trim() === "加入团队题单",
										);
										if (tLabel)
											tLabel.style.setProperty("display", "none", "important");
									}
								}
								let cards = document.querySelectorAll("div.l-card");
								cards.forEach((card) => {
									let text = card.innerText;
									if (
										currentAMLSettings.focusModeHideProblemDiscuss &&
										!card.classList.contains("problem") &&
										text.includes("讨论")
									) {
										card.style.setProperty("display", "none", "important");
									}
									if (
										currentAMLSettings.focusModeHideProblemTags &&
										path.replaceAll("/", "") !== "problemlist" &&
										!card.classList.contains("problem") &&
										text.includes("标签")
									) {
										card.style.setProperty("display", "none", "important");
									}
								});
							}, 500);
						}, 50);
					}
					if (
						path.startsWith("/training/") &&
						(currentAMLSettings.focusModeHideTrainingStats ||
							currentAMLSettings.focusModeHideTrainingOperations)
					) {
						setTimeout(function () {
							setInterval(function () {
								if (currentAMLSettings.focusModeHideTrainingStats) {
									let tmp = document.querySelector("section.side");
									if (tmp) {
										let targetdiv = tmp.querySelector("div.padding-default");
										if (targetdiv)
											targetdiv.style.setProperty("display", "none", "important");
									}
								}
								if (currentAMLSettings.focusModeHideTrainingOperations) {
									let targetdiv = document.querySelector("div.operation");
									if (targetdiv)
										targetdiv.style.setProperty("display", "none", "important");
								}
							}, 500);
						}, 50);
					}
					if (
						path.startsWith("/record/list") &&
						currentAMLSettings.focusModeHideRecordFilters
					) {
						GM_addStyle(`
				div.mobile-body div.dropdown {
					display: none !important;
				}
			`);
					}
				} catch (e) {
					console.debug(e);
				}
			}
		})(jQuery);
	}
	main();
	(function initAMLTheme() {
		GM_addStyle(`
			.aml-select {
				width: 100%;
				padding: 8px 12px;
				border: 2px solid #e2e8f0;
				border-radius: 6px;
				font-size: 0.9em;
				color: #1e293b;
				background: #fff;
				box-sizing: border-box;
			}
			html.al-dark { color-scheme: dark; }
			html.al-dark .welcomeLeft,
			html.al-dark .welcomeRight {
				background: #1b1f27 !important;
				border-color: #333b4a !important;
			}
			html.al-dark .aml-header {
				background: #232833 !important;
				color: #e5e9f0 !important;
				border-bottom-color: #333b4a !important;
			}
			html.al-dark .aml-header-btn {
				color: #e5e9f0 !important;
				background: rgba(255,255,255,.08) !important;
			}
			html.al-dark .aml-header-btn:hover { background: rgba(255,255,255,.16) !important; }
			html.al-dark .aml-tab-list {
				background: #1b1f27 !important;
				border-right-color: #333b4a !important;
			}
			html.al-dark .aml-tab-btn { color: #9aa4b2 !important; }
			html.al-dark .aml-tab-btn:hover { background: #2a303c !important; color: #e5e9f0 !important; }
			html.al-dark .aml-tab-btn.active { background: #6366f1 !important; color: #fff !important; }
			html.al-dark .aml-tab-content-container { background: #1b1f27 !important; }
			html.al-dark .aml-tab-content h4,
			html.al-dark .aml-tab-content#thanks-panel h4 { color: #e5e9f0 !important; }
			html.al-dark .aml-tab-content p,
			html.al-dark .aml-tab-content li { color: #b8c0cc !important; }
			html.al-dark .aml-home-greeting,
			html.al-dark .aml-time,
			html.al-dark .aml-card-title,
			html.al-dark .aml-input-group label,
			html.al-dark .aml-bug-content label,
			html.al-dark .aml-help-content h5 { color: #e5e9f0 !important; }
			html.al-dark .aml-yiyan { color: #b8c0cc !important; }
			html.al-dark .aml-yiyan-from,
			html.al-dark .aml-card-desc,
			html.al-dark .aml-script-desc,
			html.al-dark .aml-loading,
			html.al-dark .aml-no-results,
			html.al-dark .aml-tab-content#thanks-panel > p { color: #9aa4b2 !important; }
			html.al-dark .aml-history { color: #b8c0cc !important; }
			html.al-dark .aml-history-item { border-left-color: #333b4a !important; }
			html.al-dark .aml-home-card,
			html.al-dark .aml-settings-section,
			html.al-dark .features-section,
			html.al-dark .announcement-section,
			html.al-dark .aml-feature-card,
			html.al-dark .thanks-card,
			html.al-dark .aml-script-card,
			html.al-dark .aml-count-card {
				background: linear-gradient(135deg, #232833 0%, #1f242e 100%) !important;
				border-color: #333b4a !important;
				box-shadow: 0 4px 6px -1px rgba(0,0,0,.4), 0 2px 4px -1px rgba(0,0,0,.3) !important;
			}
			html.al-dark .aml-home-card h5 { color: #9aa4b2 !important; border-bottom-color: #3a4353 !important; }
			html.al-dark .aml-setting-item:hover { background: #2a303c !important; }
			html.al-dark #aml-settings-container label { color: #c8d0dc !important; }
			html.al-dark .aml-tip { background: #2a303c !important; color: #b8c0cc !important; }
			html.al-dark .disabled-notice {
				background: #232833 !important;
				border-color: #3a4353 !important;
				color: #9aa4b2 !important;
			}
			html.al-dark .aml-search-bar,
			html.al-dark .aml-select,
			html.al-dark .aml-settings-section input[type="text"],
			html.al-dark .aml-settings-section input[type="number"],
			html.al-dark .aml-settings-section textarea,
			html.al-dark .aml-settings-section select,
			html.al-dark .aml-bug-content input[type="text"],
			html.al-dark .aml-bug-content textarea,
			html.al-dark #aml-settings-container #aml-memo-section textarea,
			html.al-dark #aml-settings-container #aml-pm-section textarea {
				background: #232833 !important;
				border-color: #3a4353 !important;
				color: #e5e9f0 !important;
			}
			html.al-dark .aml-search-bar::placeholder,
			html.al-dark .aml-settings-section input::placeholder,
			html.al-dark .aml-settings-section textarea::placeholder { color: #6b7787 !important; }
			html.al-dark .aml-tab-content-container::-webkit-scrollbar-thumb,
			html.al-dark .aml-tab-content::-webkit-scrollbar-thumb,
			html.al-dark .aml-history::-webkit-scrollbar-thumb { background: #3a4353 !important; }
			html.al-dark .aml-help-content code { background: #2a303c !important; color: #fca5a5 !important; }
			html.al-dark .aml-modal-content { background: #1f242e !important; }
			html.al-dark .aml-modal-header { border-bottom-color: #333b4a !important; }
			html.al-dark .aml-modal-header h4 { color: #e5e9f0 !important; }
			html.al-dark .aml-modal-body { color: #b8c0cc !important; }
			html.al-dark .aml-modal-footer { background: #232833 !important; border-top-color: #333b4a !important; }
			html.al-dark .aml-notification-item { border-bottom-color: #2a303c !important; }
			html.al-dark .aml-notification-item:hover { background: #2a303c !important; }
			html.al-dark .aml-notification-item.unread { background: #26303f !important; }
			html.al-dark .aml-notif-title { color: #e5e9f0 !important; }
			html.al-dark .aml-cc-meta { color: #9aa4b2 !important; }
			html.al-dark .aml-cc-section h5 { color: #e5e9f0 !important; }
			html.al-dark .aml-cc-item { background: #232833 !important; }
			html.al-dark .aml-cc-title { color: #93c5fd !important; }
			html.al-dark .aml-cc-time { color: #b8c0cc !important; }
			html.al-dark .aml-cc-dur { color: #9aa4b2 !important; }
			html.al-dark .aml-fc-option { color: #b8c0cc !important; }
			html.al-dark .aml-fc-status { color: #9aa4b2 !important; }
			html.al-dark .aml-fc-section { color: #e5e9f0 !important; }
			html.al-dark .aml-fc-user { border-bottom-color: #2f3542 !important; }
			html.al-dark .aml-fc-slogan { color: #9aa4b2 !important; }
			html.al-dark .aml-fc-pager { color: #9aa4b2 !important; }
			html.al-dark #aml-ai-modal > .l-card {
				background: #1f242e !important;
				color: #e5e9f0 !important;
				box-shadow: 0 10px 40px rgba(0,0,0,.6) !important;
			}
			html.al-dark #aml-ai-modal .lfe-h3 { color: #e5e9f0 !important; }
			html.al-dark #aml-ai-modal .close { color: #9aa4b2 !important; }
			html.al-dark #aml-ai-content,
			html.al-dark #aml-ai-content p,
			html.al-dark #aml-ai-content li,
			html.al-dark #aml-ai-content h1,
			html.al-dark #aml-ai-content h2,
			html.al-dark #aml-ai-content h3,
			html.al-dark #aml-ai-content h4,
			html.al-dark #aml-ai-content h5,
			html.al-dark #aml-ai-content h6 { color: #e5e9f0 !important; }
			html.al-dark #aml-ai-content blockquote {
				background: rgba(255,255,255,.05) !important;
				color: #9aa4b2 !important;
			}
			html.al-dark #aml-ai-content code { background: rgba(255,255,255,.1) !important; color: #e5e9f0 !important; }
			html.al-dark #aml-ai-content pre { background: #161a21 !important; }
			html.al-dark #aml-ai-content pre code { background: transparent !important; }
			html.al-dark #aml-ai-content th,
			html.al-dark #aml-ai-content td { border-color: rgba(255,255,255,.14) !important; }
			html.al-dark #aml-ai-content th { background: rgba(255,255,255,.06) !important; }
			html.al-dark #aml-ai-content hr { border-top-color: rgba(255,255,255,.14) !important; }
			html.al-dark .aml-code-foldable-wrapper {
				background: #1b1f27 !important;
				border-color: #333b4a !important;
				box-shadow: 0 2px 6px rgba(0,0,0,.4) !important;
			}
			html.al-dark .aml-code-fold-header {
				background: #232833 !important;
				color: #e5e9f0 !important;
			}
			html.al-dark .aml-code-fold-header:hover { background: #2a303c !important; }
			html.al-dark .aml-toggle-icon { color: #9aa4b2 !important; }
			html.al-dark .aml-code-content { background: #161a21 !important; color: #e5e9f0 !important; }
			html.al-dark .aml-code-content pre,
			html.al-dark .aml-code-content code,
			html.al-dark .aml-code-foldable-wrapper .code-container { background: transparent !important; }
			html.al-dark .aml-code-content .token.comment,
			html.al-dark .aml-code-content .token.prolog,
			html.al-dark .aml-code-content .token.doctype,
			html.al-dark .aml-code-content .token.cdata { color: #6b7787 !important; }
			html.al-dark .aml-code-content .token.punctuation { color: #b8c0cc !important; }
			html.al-dark .aml-code-content .token.property,
			html.al-dark .aml-code-content .token.tag,
			html.al-dark .aml-code-content .token.boolean,
			html.al-dark .aml-code-content .token.number,
			html.al-dark .aml-code-content .token.constant,
			html.al-dark .aml-code-content .token.symbol,
			html.al-dark .aml-code-content .token.deleted { color: #fca5a5 !important; }
			html.al-dark .aml-code-content .token.selector,
			html.al-dark .aml-code-content .token.attr-name,
			html.al-dark .aml-code-content .token.string,
			html.al-dark .aml-code-content .token.char,
			html.al-dark .aml-code-content .token.builtin,
			html.al-dark .aml-code-content .token.inserted { color: #86efac !important; }
			html.al-dark .aml-code-content .token.operator,
			html.al-dark .aml-code-content .token.entity,
			html.al-dark .aml-code-content .token.url,
			html.al-dark .aml-code-content .token.variable { color: #93c5fd !important; }
			html.al-dark .aml-code-content .token.atrule,
			html.al-dark .aml-code-content .token.attr-value,
			html.al-dark .aml-code-content .token.keyword { color: #c4b5fd !important; }
			html.al-dark .aml-code-content .token.function,
			html.al-dark .aml-code-content .token.class-name { color: #fde68a !important; }
			html.al-dark .aml-code-content .token.regex,
			html.al-dark .aml-code-content .token.important { color: #fdba74 !important; }
			html.al-dark .aml-tab-content,
			html.al-dark .aml-home-card,
			html.al-dark .aml-settings-section { color: #b8c0cc; }
			html.al-dark .aml-tab-content a { color: #a5b4fc !important; }
			html.al-dark .aml-tab-content a:hover { color: #c7d2fe !important; }
			html.al-dark .announcement-content p strong { color: #a5b4fc !important; }
			html.al-dark .aml-tab-content h1,
			html.al-dark .aml-tab-content h2,
			html.al-dark .aml-tab-content h3,
			html.al-dark .aml-tab-content h5,
			html.al-dark .aml-tab-content h6,
			html.al-dark .welcomeRight h4 { color: #e5e9f0 !important; }
			html.al-dark .features-section h3,
			html.al-dark .features-section h5,
			html.al-dark .announcement-section h3,
			html.al-dark .announcement-section h5 {
				color: #9aa4b2 !important;
				border-bottom-color: #3a4353 !important;
			}
			html.al-dark .announcement-content p { color: #b8c0cc !important; }
			html.al-dark .feature-card {
				background: linear-gradient(145deg, #232833, #1f242e) !important;
				border-color: #333b4a !important;
			}
			html.al-dark .feature-card:hover { background: linear-gradient(145deg, #2a3140, #232833) !important; }
			html.al-dark .feature-card span { color: #e5e9f0 !important; }
			html.al-dark .thanks-card { border-color: #333b4a !important; }
			html.al-dark .thanks-avatar { background: #232833 !important; border-color: #3a4353 !important; }
			html.al-dark .thanks-username { color: #e5e9f0 !important; }
			html.al-dark .thanks-contribution { color: #9aa4b2 !important; }
			html.al-dark .aml-explore-carousel { background: #232833 !important; border-color: #333b4a !important; }
			html.al-dark .aml-carousel-caption {
				background: #232833 !important;
				border-top-color: #333b4a !important;
				color: #b8c0cc !important;
			}
			html.al-dark .aml-count-label { color: #9aa4b2 !important; }
			html.al-dark .aml-script-name { color: #e5e9f0 !important; }
			html.al-dark .aml-script-icon { background: #2f3545 !important; color: #a5b4fc !important; }
			html.al-dark .aml-script-type.stylus { background: #4a2026 !important; color: #fca5a5 !important; }
			html.al-dark .aml-script-type.tampermonkey,
			html.al-dark .aml-script-type.scriptcat { background: #2f3545 !important; color: #a5b4fc !important; }
			html.al-dark .aml-script-type.software { background: #1f3a2b !important; color: #86efac !important; }
			html.al-dark .aml-script-type.website { background: #3d3520 !important; color: #fde68a !important; }
			html.al-dark .aml-setting-item label { color: #c8d0dc !important; }
			html.al-dark .aml-settings-section label { color: #e5e9f0 !important; }
			html.al-dark .aml-card-title,
			html.al-dark .aml-input-group label { color: #e5e9f0 !important; }
			html.al-dark .aml-feature-tag { background: #2f3545 !important; color: #a5b4fc !important; }
			html.al-dark .aml-bg-fold-btn { color: #a5b4fc !important; border-color: #a5b4fc !important; background: transparent !important; }
			html.al-dark .aml-bg-fold-btn:hover { color: #1b1f27 !important; background: #a5b4fc !important; }
			html.al-dark .aml-feature-status.stable { background: #1f3a2b !important; color: #86efac !important; }
			html.al-dark .aml-feature-status.beta { background: #3d3520 !important; color: #fde68a !important; }
			html.al-dark .aml-feature-status.deprecated { background: #4a2026 !important; color: #fca5a5 !important; }
			html.al-dark .aml-notification-drawer { background: #1f242e !important; border-left-color: #333b4a !important; }
			html.al-dark .aml-notification-header { background: #232833 !important; border-bottom-color: #333b4a !important; }
			html.al-dark .aml-notification-header h5 { color: #e5e9f0 !important; }
			html.al-dark .aml-notification-item.unread { background: #26303f !important; }
			html.al-dark .aml-notif-time { color: #9aa4b2 !important; }
			html.al-dark .aml-searchAnywhereCloseSettings,
			html.al-dark .searchAnywhereCloseSettings { background: #2a303c !important; color: #e5e9f0 !important; }
			html.al-dark .searchAnywhereEntrance { background: #2a303c !important; color: #e5e9f0 !important; }
			html.al-dark .searchAnywhereEntrance:hover { background: #3a4353 !important; }
			html.al-dark .searchAnywhereEntrance svg,
			html.al-dark .searchAnywhereEntrance svg path { fill: #e5e9f0 !important; }
			html.al-dark #qq-emoji-search-toggle {
				background: #2a303c !important;
				box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5) !important;
			}
			html.al-dark #qq-emoji-search-panel .aml-modal-header h4 { color: #e5e9f0 !important; }
			html.al-dark #qq-emoji-search-input {
				background: #232833 !important;
				border-color: #3a4353 !important;
				color: #e5e9f0 !important;
			}
			html.al-dark #qq-emoji-search-input::placeholder { color: #6b7787 !important; }
			html.al-dark #qq-emoji-search-results > div > div { border-color: #3a4353 !important; }
			html.al-dark #qq-emoji-search-results > div > div div { color: #9aa4b2 !important; }
			html.al-dark #aml-ai-content a { color: #7dd3fc !important; }
			html.al-dark .aml-home-card p,
			html.al-dark .aml-home-card li { color: #b8c0cc !important; }
			html.al-dark .aml-help-content p { color: #b8c0cc !important; }
			html.al-dark .aml-time-container {
				background: rgba(99, 102, 241, 0.12) !important;
				border-color: rgba(99, 102, 241, 0.25) !important;
			}
			html.al-dark .aml-status[style*="green"] { background: #1f3a2b !important; color: #86efac !important; }
			html.al-dark .aml-status[style*="red"] { background: #4a2026 !important; color: #fca5a5 !important; }
			html.al-dark .aml-panel-content { background: rgba(27, 31, 39, 0.95) !important; }
			html.al-dark .welcomeRight input,
			html.al-dark .welcomeRight textarea,
			html.al-dark .welcomeRight select {
				background-color: #232833 !important;
				border-color: #3a4353 !important;
				color: #e5e9f0 !important;
			}
			html.al-dark .aml-memo-content pre code,
			html.al-dark .aml-luogu-md-rendered pre code {
				background: #161a21 !important;
				border-color: #333b4a !important;
				color: #e5e9f0 !important;
			}
			html.al-dark .codecopy-btn {
				background: #2a303c !important;
				color: #c8d0dc !important;
				border-color: #3a4353 !important;
			}
			html.al-dark .codecopy-btn:hover,
			html.al-dark .codecopy-btn:active { background: #3a4353 !important; color: #e5e9f0 !important; }
			html.al-dark .aml-luogu-md-rendered blockquote { border-left-color: #4b5563 !important; color: #9aa4b2 !important; }
			html.al-dark .aml-copy-code-btn:hover { color: #a5b4fc !important; }
			html.al-dark .aml-l-card { background: #1f242e !important; }
			html.al-dark .aml-l-card h3 { color: #e5e9f0 !important; }
			html.al-dark .aml-l-card .lfe-marked { color: #b8c0cc; }
			html.al-dark #aml-ai-content div { color: #b8c0cc !important; }
			html.al-dark .nbnhhsh-box { color: #b8c0cc !important; }
			html.al-dark .nbnhhsh-box-pop {
				background: #1f242e !important;
				box-shadow: 0 3px 30px -4px rgba(0, 0, 0, 0.7) !important;
			}
			html.al-dark .nbnhhsh-box-pop::before { border-bottom-color: #1f242e !important; }
			html.al-dark .nbnhhsh-box-pop h4 { color: #e5e9f0 !important; }
			html.al-dark .nbnhhsh-box sub { background: rgba(255, 255, 255, 0.1) !important; color: #9aa4b2 !important; }
			html.al-dark .nbnhhsh-tag-item:nth-child(even) { background: rgba(99, 102, 241, 0.12) !important; }
			html.al-dark .nbnhhsh-tran-list { color: #b8c0cc !important; }
			html.al-dark .nbnhhsh-inputting-list { color: #e5e9f0 !important; }
			html.al-dark .nbnhhsh-inputting-list h5 { color: #9aa4b2 !important; }
		`);
		const apply = function () {
			const isHomePage = () => {
				const p = window.location.pathname;
				return p === "/" || p === "";
			};
			const mode = GM_getValue("amlDarkMode", "auto");
			const luoguTheme = document.documentElement.getAttribute("data-lcolor-theme");
			const isDark = !isHomePage() && (mode === "dark" || (mode === "auto" && luoguTheme === "dark"));
			const wasDark = document.documentElement.classList.contains("al-dark");
			document.documentElement.classList.toggle("al-dark", isDark);
			if (wasDark !== isDark && typeof unsafeWindow.__amlRecolorProblemColors === "function") {
				unsafeWindow.__amlRecolorProblemColors();
			}
		};
		unsafeWindow.__amlApplyTheme = apply;
		apply();
		let themeDebounce = null;
		new MutationObserver(() => {
			clearTimeout(themeDebounce);
			themeDebounce = setTimeout(apply, 100);
		}).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lcolor-theme"] });
		let lastPath = window.location.pathname;
		setInterval(() => {
			if (window.location.pathname !== lastPath) {
				lastPath = window.location.pathname;
				apply();
			}
		}, 300);
	})();
	if (supabaseRunned) return;
	supabaseRunned = true;
	const SUPABASE_URL = "https://ktwhwvafywwekfkvskbk.supabase.co";
	const SUPABASE_ANON_KEY =
		"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0d2h3dmFmeXd3ZWtma3Zza2JrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg2OTU1NDgsImV4cCI6MjA4NDI3MTU0OH0.tSCRz7ENeCT3NXt891equmSBfW_UsXHUdKSVMoxveKQ";
	console.debug("当前用户 ID:", getCurrentUserId());
	const uid = getCurrentUserId();
	if (uid) {
		try {
			let pollInterval = null;
			async function initOnlineModule() {
				if (onlineInitialized) return;
				const uid = window.getCurrentUserId ? window.getCurrentUserId() : getCurrentUserId();
				if (!uid) {
					return;
				}
				onlineInitialized = true;
				const storedEmail = GM_getValue("amlgEmail_" + uid);
				const storedPassword = GM_getValue("amlgPassword_" + uid);
				if (storedEmail && storedPassword) {
					if (storedEmail.startsWith(uid + "_")) {
						if (currentAMLSettings.slogenTimeEnabled) {
							checkUpdate(uid);
							if (heartbeatInterval) clearInterval(heartbeatInterval);
							heartbeatInterval = setInterval(() => checkUpdate(uid), 300_000);
						}
					} else {
						console.debug("用户" + uid + "邮箱不匹配，清除旧数据");
						GM_setValue("amlgEmail_" + uid, "");
						GM_setValue("amlgPassword_" + uid, "");
						GM_setValue("SlogenDeleted_" + uid, false);
					}
				} else {
					console.debug("用户" + uid + "未注册，注册提示已在页面加载时显示");
				}
			}
			initOnlineModule();
		} catch (e) {
			console.debug(e);
		}
		if (currentAMLSettings.slogenTimeEnabled) {
			GM_setValue("SlogenDeleted_" + uid, false);
		}
	}
	if (!currentAMLSettings.slogenTimeEnabled && uid && !GM_getValue("SlogenDeleted_" + uid, false) && GM_getValue("amlgEmail_" + uid, "") && GM_getValue("amlgPassword_" + uid, "")) {
		try {
			await new Promise((resolve, reject) => {
				GM_xmlhttpRequest({
					method: "POST",
					url: "https://online.amlg.top/api/delete",
					data: JSON.stringify({
						email: GM_getValue("amlgEmail_" + uid, ""),
						password: GM_getValue("amlgPassword_" + uid, ""),
					}),
					onload: function (response) {
						if (response.status >= 200 && response.status < 300) {
							resolve(response);
							GM_setValue("SlogenDeleted_" + uid, true);
						} else {
							reject(
								new Error("HTTP " + response.status + " " + response.response),
							);
						}
					},
					onerror: function (error) {
						reject(new Error("Network error: " + error.message));
					},
					ontimeout: function () {
						reject(new Error("Request timeout"));
					},
				});
			});
		} catch (e) {
			console.debug(e);
		}
	}
}
(function patch() {
	const raw = {};
	["log", "warn", "error", "info", "debug"].forEach((type) => {
		raw[type] = console[type];
		unsafeWindow.console[type] = function (...args) {
			const record = {
				type,
				args,
				time: new Date().toISOString(),
				stack: new Error().stack,
			};
			unsafeWindow.dispatchEvent(
				new CustomEvent("console-capture", { detail: record }),
			);
			raw[type].apply(console, args);
		};
	});
})();
async function show_user_agreement() {
	if (GM_getValue("user_agreement_showed_1.0.0", false)) {
		await show_disclaimer();
		return;
	}
	await Swal.fire({
		title: "用户协议",
		html: `
            <div style="text-align: left; max-height: 400px; overflow-y: auto; padding: 10px; font-size: 14px; line-height: 1.7;">
                <p>本用户协议（以下简称“协议”）是您与 Snow Domain Smart Fox（以下简称“我们”或“开发者”）之间的法律协议。</p>
                <h4>1. 接受条款</h4>
                <p>您在使用本扩展程序（以下简称“软件”）时，即表示您同意接受本协议的所有条款和条件。</p>
                <h4>2. 使用许可</h4>
                <p>本软件采用 Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International（CC BY-NC-ND 4.0）许可证。</p>
                <h4>3. 用户义务</h4>
                <p>您承诺：</p>
                <ul style="padding-left: 20px; margin: 5px 0;">
                    <li>不得使用软件从事任何违法或侵权活动；</li>
                    <li>不得滥用软件或利用软件损害他人利益；</li>
                    <li>在共享软件时，需保留原始版权声明和许可证信息，并注明来源；</li>
                    <li>不得将软件用于商业目的；</li>
                    <li>不得修改、改编或创作衍生作品。</li>
                </ul>
                <h4>4. 服务内容</h4>
                <p>本软件仅用于在洛谷（Luogu）平台上提供辅助功能，包括但不限于界面优化、快捷操作等。</p>
                <h4>5. 隐私政策</h4>
                <p>本软件不会收集、存储或传输您的个人信息或账户数据。所有数据仅在您的本地浏览器中处理。</p>
                <h4>6. 免责声明</h4>
                <p>本软件仅供参考和辅助使用，不保证其准确性、完整性或可靠性。使用本软件产生的任何后果由您自行承担。</p>
                <h4>7. 协议的修改</h4>
                <p>我们保留随时修改本协议的权利。修改后的协议将在软件更新时生效。</p>
                <h4>8. 终止</h4>
                <p>您可以随时停止使用本软件。如果您违反本协议，我们有权终止您使用本软件的权利。</p>
                <h4>9. 适用法律</h4>
                <p>本协议受中华人民共和国法律管辖。</p>
                <h4>10. 联系方式</h4>
                <p>如有任何疑问或建议，请通过以下方式联系我们：<br>
                - GitHub: https://github.com/Snow-Domain-Smart-Fox</p>
                <p style="text-align: right; margin-top: 15px; color: #666;">最后更新日期：2026年5月19日</p>
            </div>
        `,
		width: '600px',
		showCancelButton: false,
		confirmButtonText: "同意",
		allowOutsideClick: false,
		allowEscapeKey: false,
	});
	GM_setValue("user_agreement_showed_1.0.0", true);
	await show_disclaimer();
}
async function show_disclaimer() {
	if (GM_getValue("disclaimer_showed_1.0.0", false)) {
		await show_data_collection_notice();
		return;
	}
	await Swal.fire({
		title: "免责声明",
		html: `
            <div style="text-align: left; max-height: 400px; overflow-y: auto; padding: 10px; font-size: 14px; line-height: 1.7;">
                <p>Amazing Luogu（以下简称“本软件”）是一款采用 Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International（CC BY-NC-ND 4.0）许可证的开源软件，仅供用户参考和使用。使用本软件即表示您已阅读并同意本免责声明的全部内容。</p>
                <h4>1. 责任限制</h4>
                <p>在法律允许的最大范围内，开发者不对因使用或无法使用本软件而产生的任何直接、间接、偶然、特殊或后果性损害承担责任，包括但不限于利润损失、数据丢失、业务中断等。</p>
                <h4>2. 服务中断</h4>
                <p>本软件可能因维护、更新或其他原因而中断服务。开发者不保证服务的连续性或可用性。</p>
                <h4>3. 第三方服务</h4>
                <p>本软件可能链接到第三方网站或服务。开发者不对这些第三方服务的内容、隐私政策或安全性负责。</p>
                <h4>4. 准确性</h4>
                <p>本软件提供的信息和功能仅供参考，不保证其准确性、完整性或时效性。</p>
                <h4>5. 用户责任</h4>
                <p>用户应自行承担使用本软件的风险，并确保其使用行为符合相关法律法规和平台规则。</p>
                <h4>6. 知识产权</h4>
                <p>本软件采用 CC BY-NC-ND 4.0 许可证，允许非商业用途的复制和共享，但必须保留原始版权声明，不得修改或创作衍生作品。</p>
                <h4>7. 开源性质</h4>
                <p>本软件的源代码公开可用，任何人都可以查看和学习，但需遵守 CC BY-NC-ND 4.0 许可证条款。</p>
                <h4>8. 变更</h4>
                <p>开发者保留随时更新或修改本免责声明的权利，无需另行通知。</p>
                <p style="text-align: right; margin-top: 15px; color: #666;">最后更新日期：2026年5月19日</p>
            </div>
        `,
		width: '600px',
		showCancelButton: false,
		confirmButtonText: "我已知晓",
		allowOutsideClick: false,
		allowEscapeKey: false,
	});
	GM_setValue("disclaimer_showed_1.0.0", true);
	await show_data_collection_notice();
}
async function show_data_collection_notice() {
	if (GM_getValue("data_collection_notice_showed_1.0.0", false)) {
		await show_updates();
		return;
	}
	await Swal.fire({
		title: "数据采集说明",
		html: `
            <div style="text-align: left; max-height: 400px; overflow-y: auto; padding: 10px; font-size: 14px; line-height: 1.7;">
    <h4>签名与网站时间提示功能</h4>
    <p>当您启用"签名与网站时间提示"功能后，您的用户 UID（洛谷用户 ID）将被上传到 Supabase 数据库。</p>
    <h4>用途说明</h4>
    <p>- 收集您的用户 UID 用于记录和显示您在洛谷的最后在线时间<br>- 此数据仅用于显示您的在线状态，不会用于其他用途<br>- 数据通过 https://ktwhwvafywwekfkvskbk.supabase.co 进行传输和存储</p>
    <h4>数据安全</h4>
    <p>- 所有数据传输均通过 HTTPS 加密<br>- 数据存储在 Supabase 的安全数据库中<br>- 您可以随时在设置中关闭此功能，停止数据收集</p>
    <h4>功能关闭</h4>
    <p>您可以通过以下方式关闭此功能：<br>1. 打开 Amazing Luogu 设置页面<br>2. 找到"签名与网站时间提示"选项<br>3. 将其关闭即可停止数据收集</p>
    <h4>其他功能</h4>
    <p>除上述功能外，Amazing Luogu 不会收集您的其他个人数据，也不会将任何数据分享给第三方。</p>
    <p style="text-align: right; margin-top: 15px; color: #666;">最后更新日期：2026年5月19日</p>
</div>
        `,
		width: '600px',
		showCancelButton: false,
		confirmButtonText: "我已知晓",
		allowOutsideClick: false,
		allowEscapeKey: false,
	});
	GM_setValue("data_collection_notice_showed_1.0.0", true);
	await show_updates();
}
async function show_updates() {
	if (GM_getValue("updates_showed_1.6.4", false)) {
		await show_cpoauth();
		return;
	}
	await Swal.fire({
		title: "更新说明",
		html: `
            <div style="text-align: left; max-height: 400px; overflow-y: auto; padding: 10px; font-size: 14px; line-height: 1.7;">
            	<h4>移除保存讨论功能</h4>
            	<p>由于 <b>luogu.ac.cn</b> 已无法访问，原「在讨论页面按下 Ctrl+S 保存当前讨论」功能已移除，对应设置项与相关网络请求权限一并删除。</p>
            	<h4>移除讨论自动切换</h4>
            	<p>因保存站 <b>luogu.ac.cn</b> 已无法访问，「讨论自动切换」功能同时下线：不再把无法访问的讨论跳转到保存站，跨站跳转逻辑及对应设置项一并移除。</p>
            	<h4>移除洛谷档案馆入口</h4>
            	<p>实用网站列表中的「洛谷档案馆」外链已移除。</p>
            	<p style="text-align: right; margin-top: 15px; color: #666;">最后更新日期：2026年11月22日</p>
			</div>
        `,
		width: '600px',
		showCancelButton: false,
		confirmButtonText: "我已知晓",
		allowOutsideClick: false,
		allowEscapeKey: false,
	});
	GM_setValue("updates_showed_1.6.4", true);
	await show_cpoauth();
}
async function show_cpoauth() {
	if (GM_getValue("cpoauth_showed_1.2.8", false)) {
		return;
	}
	await Swal.fire({
		title: "关于使用 CP OAuth 进行身份验证的说明",
		html: `
            <div style="text-align: left; max-height: 400px; overflow-y: auto; padding: 10px; font-size: 14px; line-height: 1.7;">
	<h4>CP OAuth 身份验证</h4>
	<p>我们使用 CP OAuth 验证您的洛谷账号身份。首次使用时会弹出授权弹窗，请点击"同意"完成授权。授权仅用于验证账号，不会获取您的任何隐私信息。如果关闭弹窗，刷新页面后会再次弹出。</p>
    <p style="text-align: right; margin-top: 15px; color: #666;">最后更新日期：2026年7月15日</p>
</div>
        `,
		width: '600px',
		showCancelButton: false,
		confirmButtonText: "我已知晓",
		allowOutsideClick: false,
		allowEscapeKey: false,
	});
	GM_setValue("cpoauth_showed_1.2.8", true);
}
async function supabaseUpsert(uid) {
	if (
		!GM_getValue("amlgEmail_" + uid, "") ||
		!GM_getValue("amlgPassword_" + uid, "")
	) {
		return new Promise((resolve, reject) => {
			reject(new Error("用户信息未存储"));
		});
	}
	return new Promise((resolve, reject) => {
		GM_xmlhttpRequest({
			method: "POST",
			url: "https://online.amlg.top/api/update",
			data: JSON.stringify({
				email: GM_getValue("amlgEmail_" + uid, ""),
				password: GM_getValue("amlgPassword_" + uid, ""),
				format: GM_getValue("amlSlogenTimeFormat", "{time} || {slogan}"),
			}),
			onload: function (response) {
				if (response.status >= 200 && response.status < 300) {
					if (response.status == 202) {
						console.debug("Supabase API 异常");
					}
					resolve(response);
				} else {
					reject(
						new Error("HTTP " + response.status + " " + response.response),
					);
				}
			},
			onerror: function (error) {
				reject(new Error("Network error: " + error.message));
			},
			ontimeout: function () {
				reject(new Error("Request timeout"));
			},
		});
	});
}
async function reportActive(uid) {
	try {
		await supabaseUpsert(uid);
	} catch (e) {
		console.debug("Supabase 心跳失败:", e);
		const msg = e.message || "";
		if (GM_getValue("showregisterprompt", 0) <= (new Date()).getTime() &&
			(msg.includes("凭据验证失败") ||
				msg.includes("未找到匹配的用户") ||
				msg.includes("该用户未绑定洛谷 UID") ||
				msg.includes("验证流程异常") ||
				msg.includes("必须包含 email, password, format"))
		) {
			console.debug("凭据不匹配，清除旧数据并重新授权");
			GM_setValue("amlgEmail_" + uid, "");
			GM_setValue("amlgPassword_" + uid, "");
			GM_setValue("SlogenDeleted_" + uid, false);
			if (heartbeatInterval) clearInterval(heartbeatInterval);
			await showRegisterPrompt(uid);
			checkUpdate(uid);
			if (heartbeatInterval) clearInterval(heartbeatInterval);
			heartbeatInterval = setInterval(() => checkUpdate(uid), 300_000);
		}
	}
}
function checkUpdate(uid) {
	if (!currentAMLSettings.slogenTimeEnabled) {
		if (heartbeatInterval) {
			clearInterval(heartbeatInterval);
			heartbeatInterval = null;
		}
		const storedEmail = GM_getValue("amlgEmail_" + uid, "");
		const storedPassword = GM_getValue("amlgPassword_" + uid, "");
		if (storedEmail && storedPassword) {
			deleteSlogenData(uid).then(() => {
				GM_setValue("amlgDate_" + uid, 0);
				console.debug("用户" + uid + "已关闭slogenTimeEnabled，已删除上传数据");
			}).catch((e) => {
				console.warn("用户" + uid + "删除数据失败:", e);
			});
		}
		return;
	}
	let a = new Date();
	let GM_Date = GM_getValue("amlgDate_" + uid, 0);
	if (
		GM_Date < a.getTime() - a.getSeconds() * 1000 ||
		GM_Date > a.getTime() + (60 - a.getSeconds()) * 1000
	) {
		reportActive(uid);
		GM_setValue("amlgDate_" + uid, a.getTime());
		console.debug("User " + uid + " updated.");
		return;
	}
}
async function deleteSlogenData(uid) {
	const email = GM_getValue("amlgEmail_" + uid, "");
	const password = GM_getValue("amlgPassword_" + uid, "");
	if (!email || !password) return;
	return new Promise((resolve, reject) => {
		GM_xmlhttpRequest({
			method: "POST",
			url: "https://online.amlg.top/api/delete",
			data: JSON.stringify({ email, password }),
			onload: function (response) {
				if (response.status >= 200 && response.status < 300) {
					resolve(response);
				} else {
					reject(new Error("HTTP " + response.status + " " + response.response));
				}
			},
			onerror: function (error) {
				reject(new Error("Network error: " + error.message));
			},
			ontimeout: function () {
				reject(new Error("Request timeout"));
			},
		});
	});
}
async function checkAndDeleteIfDisabled(uid) {
	const lastCheckDate = GM_getValue("amlgLastDeleteCheck_" + uid, 0);
	const today = new Date().setHours(0, 0, 0, 0);
	if (lastCheckDate >= today) return;
	GM_setValue("amlgLastDeleteCheck_" + uid, today);
	if (!currentAMLSettings.slogenTimeEnabled) {
		const hasUploaded = GM_getValue("amlgDate_" + uid, 0) > 0;
		if (hasUploaded) {
			try {
				await deleteSlogenData(uid);
				GM_setValue("amlgDate_" + uid, 0);
				console.debug("用户" + uid + "已关闭slogenTimeEnabled，已删除上传数据");
			} catch (e) {
				console.warn("删除用户" + uid + "数据失败:", e);
			}
		}
	}
}
function generateRandomString(length) {
	const array = new Uint32Array(length);
	crypto.getRandomValues(array);
	return Array.from(array, dec => dec.toString(36)).join("").slice(0, length);
}
async function generateCodeChallenge(codeVerifier) {
	const data = new TextEncoder().encode(codeVerifier);
	const digest = await crypto.subtle.digest("SHA-256", data);
	return btoa(String.fromCharCode(...new Uint8Array(digest)))
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=+$/, "");
}
async function register(uid) {
	let registerSuccess = false;
	try {
		const codeVerifier = generateRandomString(128);
		const codeChallenge = await generateCodeChallenge(codeVerifier);
		const CLIENT_ID = "c154522a-0b65-41f8-bdbd-4530d3248fef";
		const REDIRECT_URI = "https://online.amlg.top/api/cpoauth-callback";
		const authUrl = "https://www.cpoauth.com/oauth/authorize?" + new URLSearchParams({
			client_id: CLIENT_ID,
			redirect_uri: REDIRECT_URI,
			response_type: "code",
			scope: "openid profile link:luogu",
			code_challenge: codeChallenge,
			code_challenge_method: "S256",
			state: uid,
		}).toString();
		const authCode = await new Promise((resolve, reject) => {
			const popup = window.open(authUrl, "_blank", "width=600,height=700,left=50%,top=50%,transform=translate(-50%,-50%)");
			if (!popup) {
				reject(new Error("无法打开授权弹窗，请检查浏览器弹窗设置"));
				return;
			}
			const messageHandler = function (event) {
				if (event.origin !== "https://online.amlg.top") return;
				const data = event.data;
				if (data && data.type === "cpoauth_code") {
					window.removeEventListener("message", messageHandler);
					popup.close();
					resolve(data.code);
				} else if (data && data.type === "cpoauth_error") {
					window.removeEventListener("message", messageHandler);
					popup.close();
					reject(new Error(data.error || "授权失败"));
				}
			};
			window.addEventListener("message", messageHandler);
			const checkClosed = setInterval(() => {
				if (popup.closed) {
					clearInterval(checkClosed);
					window.removeEventListener("message", messageHandler);
					reject(new Error("用户关闭了授权弹窗"));
				}
			}, 1000);
		});
		const result = await new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method: "POST",
				url: "https://online.amlg.top/api/register",
				headers: {
					"Content-Type": "application/json",
				},
				data: JSON.stringify({
					luoguuid: String(uid),
					code: authCode,
					code_verifier: codeVerifier,
					state: String(uid),
				}),
				onload: function (response) {
					try {
						const data = JSON.parse(response.responseText);
						resolve(data);
					} catch (e) {
						reject(new Error("解析响应数据失败: " + e.message));
					}
				},
				onerror: function (error) {
					reject(new Error("register请求失败: " + error));
				},
				onabort: function () {
					reject(new Error("register请求被中止"));
				},
				ontimeout: function () {
					reject(new Error("register请求超时"));
				},
			});
		});
		if (result.success) {
			GM_setValue("amlgEmail_" + uid, result.email);
			GM_setValue("amlgPassword_" + uid, result.temporaryPassword);
			registerSuccess = true;
		} else {
			console.debug("[AML Register] 用户" + uid + "注册失败，服务器返回失败: " + (result.message || "未知原因"));
		}
	} catch (e) {
		console.error("注册过程出错:", e);
	}
	return registerSuccess;
}
async function showRegisterPrompt(uid) {
	const result = await Swal.fire({
		title: "需要授权注册",
		text: "请先通过 CP OAuth 授权您的洛谷账号，我们不会向第三方分享您的账号信息，仅用于提供“签名与网站时间提示“功能与内部数据分析。",
		icon: "info",
		confirmButtonText: "立即授权注册",
		confirmButtonColor: "#6366f1",
		showDenyButton: true,
		denyButtonText: "不再提示",
		showCancelButton: true,
		cancelButtonText: "暂不注册",
		allowOutsideClick: false,
		allowEscapeKey: false,
		width: "520px"
	});
	if (result.isDenied) {
		GM_setValue("showregisterprompt", Number.MAX_SAFE_INTEGER);
		return;
	}
	if (!result.isConfirmed) {
		GM_setValue("showregisterprompt", (new Date()).getTime() + 1 * 24 * 60 * 60 * 1000);
		return;
	}
	const loading = Swal.fire({
		title: "授权中...",
		text: "正在打开 CP OAuth 授权页面",
		icon: "info",
		allowOutsideClick: false,
		showConfirmButton: false
	});
	try {
		if (await register(uid)) {
			loading.close();
			await Swal.fire({
				title: "注册成功",
				text: "已成功通过 CP OAuth 授权",
				icon: "success",
				confirmButtonText: "确定",
				confirmButtonColor: "#6366f1",
				width: "400px"
			});
			if (currentAMLSettings.slogenTimeEnabled) {
				checkUpdate(uid);
				if (heartbeatInterval) clearInterval(heartbeatInterval);
				heartbeatInterval = setInterval(() => checkUpdate(uid), 300_000);
			} else {
				try {
					await deleteSlogenData(uid);
					GM_setValue("amlgDate_" + uid, 0);
					console.debug("用户" + uid + "已关闭slogenTimeEnabled，注册后已删除数据");
				} catch (e) {
					console.warn("用户" + uid + "注册后删除数据失败:", e);
				}
			}
		} else {
			loading.close();
			const errorMsg = result.message || "请检查 CP OAuth 账号是否绑定了正确的洛谷账号后重试";
			const retryResult = await Swal.fire({
				title: "注册失败",
				text: errorMsg,
				icon: "error",
				confirmButtonText: "重试",
				confirmButtonColor: "#6366f1",
				width: "400px"
			});
			if (retryResult.isConfirmed) {
				await showRegisterPrompt(uid);
			}
		}
	} catch (e) {
		loading.close();
		console.error("注册失败:", e);
		const retryResult = await Swal.fire({
			title: "注册失败",
			text: e.message || "授权过程中发生错误",
			icon: "error",
			confirmButtonText: "重试",
			confirmButtonColor: "#6366f1",
			width: "400px"
		});
		if (retryResult.isConfirmed) {
			await showRegisterPrompt(uid);
		}
	}
}
window.addEventListener("load", async function () {
	await show_user_agreement();
	await follow();
	const uid = window.getCurrentUserId ? window.getCurrentUserId() : getCurrentUserId();
	if (uid) {
		try {
			const existingEmail = GM_getValue("amlgEmail_" + uid);
			if ((!existingEmail || !existingEmail.startsWith(uid + "_")) && GM_getValue("showregisterprompt", 0) <= (new Date()).getTime()) {
				if (existingEmail && !existingEmail.startsWith(uid + "_")) {
					console.debug("用户" + uid + "邮箱不匹配，需要重新注册");
				}
				await showRegisterPrompt(uid);
			}
			checkAndDeleteIfDisabled(uid);
		} catch (e) {
			console.error("注册提示显示失败:", e);
		}
	}
	all();
});
unsafeWindow.addEventListener("console-capture", (e) => {
	if (e.detail.args[1] == "Navigated to ") {
		removeAllKeydownListeners();
		removeAllManagedEventListeners();
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				setTimeout(all, 1000);
			});
		});
	}
});
let lastHash = location.hash;
function hashreload() {
	if (lastHash != location.hash) {
		lastHash = location.hash;
		setTimeout(all, 500);
	}
}
setInterval(hashreload, 500);
function patchXHR(eventName = "luogu-xhr-intercept") {
	const originalOpen = XMLHttpRequest.prototype.open;
	const originalSend = XMLHttpRequest.prototype.send;
	const originalSetRequestHeader = XMLHttpRequest.prototype.setRequestHeader;
	XMLHttpRequest.prototype.open = function (method, url) {
		this._interceptData = {
			method: method,
			url: url,
			requestHeaders: {},
			requestBody: null,
		};
		return originalOpen.apply(this, arguments);
	};
	XMLHttpRequest.prototype.setRequestHeader = function (header, value) {
		if (this._interceptData) {
			this._interceptData.requestHeaders[header] = value;
		}
		return originalSetRequestHeader.apply(this, arguments);
	};
	XMLHttpRequest.prototype.send = function (body) {
		if (this._interceptData && body !== undefined) {
			this._interceptData.requestBody = body;
		}
		this.addEventListener("load", () => {
			try {
				let responseData;
				try {
					responseData = JSON.parse(this.responseText);
				} catch {
					responseData = this.responseText || null;
				}
				const result = {
					xhr: this,
					request: this._interceptData,
					response: {
						status: this.status,
						statusText: this.statusText,
						data: responseData,
						raw: this.responseText,
					},
				};
				const event = new CustomEvent(eventName, { detail: result });
				window.dispatchEvent(event);
			} catch (err) {
				console.error("XHR拦截解析失败：", err);
			}
		});
		return originalSend.apply(this, arguments);
	};
	console.debug(`✅ XHR 拦截已启动，事件名：${eventName}`);
}
patchXHR();
window.addEventListener("luogu-xhr-intercept", (e) => {
	const { request, response } = e.detail;
	if (request?.requestHeaders?.["x-aml-skip-intercept"]) {
		return;
	}
	const { data } = response;
	if (data && data.instance && data.template && data.status) {
		const target = document.getElementById("lentille-context");
		if (target) {
			console.debug("✅ 找到 lentille-context，开始替换内容");
			target.innerHTML = JSON.stringify(data, null, 2);
			console.debug("✅ 替换完成，新的内容：", target.innerHTML);
		}
	}
});
function replacerss() {
	const rssLinks = document.querySelectorAll('a.wl-rss');
	rssLinks.forEach(rssLink => {
		const href = rssLink.href;
		const btn = document.createElement('button');
		btn.className = rssLink.className;
		btn.role = rssLink.role;
		btn.title = rssLink.title;
		btn.innerHTML = rssLink.innerHTML;
		btn.onclick = () => window.open(href, '_blank', 'noopener noreferrer');
		rssLink.parentNode.replaceChild(btn, rssLink);
	});
	if (currentAMLSettings.codeFolding) {
		const coptBtns = document.querySelectorAll('.codecopy-btn');
		coptBtns.forEach(btn => {
			btn.remove();
		});
	}
}
setInterval(replacerss, 100);