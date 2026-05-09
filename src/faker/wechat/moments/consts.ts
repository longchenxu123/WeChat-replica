import type { IFeedComment, IStateFeed } from "@/stateV2/moments";
import dayjs from "dayjs";
import { MYSELF_ID } from "../user";

export const DEFAULT_FEED: Omit<IStateFeed, "id"> = {
	userId: MYSELF_ID,
	sendTimestamp: dayjs().valueOf(),
	content: {
		type: "text",
		text: [{ type: "paragraph", children: [{ text: "" }] }],
	},
	likeUserIds: [],
	comments: [],
};

export const DEFAULT_FEED_COMMENT: Omit<IFeedComment, "id"> = {
	fromUserId: MYSELF_ID,
	text: [
		{
			type: "paragraph",
			children: [{ text: "这是自动生成的评论，进入编辑模式进行修改或删除" }],
		},
	],
	sendTimestamp: dayjs().valueOf(),
};

export const INIT_FEEDS: IStateFeed[] = [
	// {
	// 	id: "0",
	// 	userId: "0",
	// 	sendTimestamp: dayjs().subtract(13, "hour").valueOf(),
	// 	content: {
	// 		type: "text",
	// 		text: [
	// 			{
	// 				type: "paragraph",
	// 				children: [
	// 					{ text: "这是一条自定义朋友圈" },
	// 					{ type: "emoji", emojiSymbol: "0-1", children: [{ text: "" }] },
	// 					{ text: "" },
	// 				],
	// 			},
	// 		],
	// 	},
	// },
	{
		id: "1",
		userId: "1",
		sendTimestamp: dayjs().subtract(13, "hour").valueOf(),
		content: {
			type: "text",
			text: [
				{
					type: "paragraph",
					children: [
						{ text: "你好" },
						{ type: "emoji", emojiSymbol: "0-0", children: [{ text: "" }] },
						{ text: "" },
					],
				},
			],
		},
	},
	{
		id: "2",
		userId: "2",
		sendTimestamp: dayjs().subtract(10, "minute").valueOf(),
		content: {
			type: "textWithImages",
			text: [{ type: "paragraph", children: [{ text: "我是汤姆，全能冠军捕鼠专家" }] }],
			imagesInfo: [
				"https://b0.bdstatic.com/db50d0630eb2f2beab5152610dc75ad8.jpg",
				"https://img0.baidu.com/it/u=1856987464,2419544030&fm=253&app=138&f=JPEG?w=1070&h=800",
			],
		},
		comments: [
			{
				id: "3",
				fromUserId: "1",
				text: [
					{
						type: "paragraph",
						children: [{ text: "牛牛牛" }],
					},
				],
				sendTimestamp: dayjs().valueOf(),
			},
		],
	},
	{
		id: "3",
		userId: "4",
		sendTimestamp: dayjs().subtract(30, "second").valueOf(),
		content: {
			type: "textWithImages",
			text: [{ type: "paragraph", children: [{ text: "我是马里奥" }] }],
			imagesInfo: ["https://lgpic.3d66.com/linggantuRes/linggantu/e5ee/18f01356245afe802ea9c082e405a6f5.jpeg!lgt-list-h-auto?k=D41D8CD98F00B204E9800998ECF8427E&v=53620886"],
		},
		likeUserIds: ["1"],
	},
	{
		id: "4",
		userId: "3",
		sendTimestamp: dayjs().valueOf(),
		content: {
			type: "video",
			text: [
				{ type: "paragraph", children: [{ text: "我是杰瑞，这是我的新视频，希望大家能喜欢！" }] },
			],
			videoInfo: "https://miaobi-lite.bj.bcebos.com/miaobi/5mao/b%27572R5piT5LqR5Zu%2B54mHXzE3MzMwMTk2MzcuNjIxNTU5MQ%3D%3D%27/0.png",
		},
		likeUserIds: ["2", "3", "1", "4"],
		comments: [
			{
				id: "1",
				fromUserId: "2",
				text: [
					{
						type: "paragraph",
						children: [
							{ text: "这个视频做得好厉害啊，可以教教我吗" },
							{ type: "emoji", emojiSymbol: "1-5", children: [{ text: "" }] },
							{ text: "" },
						],
					},
				],
				sendTimestamp: dayjs().valueOf(),
			},
			{
				id: "2",
				fromUserId: "3",
				replyUserId: "2",
				text: [
					{
						type: "paragraph",
						children: [{ text: "哈哈哈哈可以！" }],
					},
				],
				sendTimestamp: dayjs().valueOf(),
			},
			{
				id: "4",
				fromUserId: "1",
				text: [
					{
						type: "paragraph",
						children: [{ text: "牛了牛了" }],
					},
				],
				sendTimestamp: dayjs().valueOf(),
			},
		],
	},
];
