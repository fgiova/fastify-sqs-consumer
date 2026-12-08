import { MiniSQSClient, type SQSClientLike } from "@fgiova/mini-sqs-client";
import { FakeSQSClient } from "@fgiova/mini-sqs-client/testing";
import { getSqsAttributes, sqsPurge } from "./sqsMessage.ts";

export type BackendContext = {
	sqs: SQSClientLike;
	send(body: unknown): Promise<unknown>;
	visibleMessages(): Promise<number>;
	purge(): Promise<void>;
	cleanup(): Promise<void>;
};

export type Backend = {
	name: "fake" | "localstack";
	create(queueArn: string): BackendContext;
};

const queueUrl = (queueArn: string) => {
	const [queueName, accountId] = queueArn.split(":").reverse();
	return `${process.env.LOCALSTACK_ENDPOINT}/${accountId}/${queueName}`;
};

export const backends: Backend[] = [
	{
		name: "fake",
		create(queueArn) {
			const sqs = new FakeSQSClient();
			const purge = async () => {
				for (const { receiptHandle } of sqs.messages(queueArn)) {
					if (receiptHandle) await sqs.deleteMessage(queueArn, receiptHandle);
				}
			};
			return {
				sqs,
				send: (body) =>
					sqs.sendMessage(queueArn, { MessageBody: JSON.stringify(body) }),
				visibleMessages: async () =>
					sqs.messages(queueArn).filter((m) => m.visibleAt <= Date.now())
						.length,
				purge,
				cleanup: async () => {
					await sqs.destroy();
				},
			};
		},
	},
	{
		name: "localstack",
		create(queueArn) {
			const sqs = new MiniSQSClient(
				"eu-central-1",
				process.env.LOCALSTACK_ENDPOINT,
			);
			const purge = () => sqsPurge(queueUrl(queueArn));
			return {
				sqs,
				send: (body) =>
					sqs.sendMessage(queueArn, { MessageBody: JSON.stringify(body) }),
				visibleMessages: async () => {
					const { Attributes } = await getSqsAttributes(queueUrl(queueArn), [
						"ApproximateNumberOfMessages",
					]);
					return Number(Attributes?.ApproximateNumberOfMessages);
				},
				purge,
				cleanup: async () => {
					await purge();
					await sqs.destroy(false);
				},
			};
		},
	},
];
