# [3.6.0](https://github.com/fgiova/fastify-sqs-consumer/compare/3.5.0...3.6.0) (2026-12-08)


### Features

* accept any SQSClientLike and migrate to TypeScript 7 ([82da77b](https://github.com/fgiova/fastify-sqs-consumer/commit/82da77b7792e54ccd4ac8da2fbbb9b0e82c5da45))

# [3.5.0](https://github.com/fgiova/fastify-sqs-consumer/compare/3.4.0...3.5.0) (2026-11-06)


### Features

* pass message to backoff and maxRetries functions ([3c78d3a](https://github.com/fgiova/fastify-sqs-consumer/commit/3c78d3a8ac5881aff4a5b0ceda21cccc02f18df5))

# [3.4.0](https://github.com/fgiova/fastify-sqs-consumer/compare/3.3.0...3.4.0) (2026-11-05)


### Features

* add maxRetries option to cap retries of failed messages ([39ddca3](https://github.com/fgiova/fastify-sqs-consumer/commit/39ddca3978b0b0d4eb5f4931eeb935c086864697))

# [3.3.0](https://github.com/fgiova/fastify-sqs-consumer/compare/3.2.0...3.3.0) (2026-10-23)


### Features

* add backoff option to delay retries of failed messages ([d189b0c](https://github.com/fgiova/fastify-sqs-consumer/commit/d189b0c6101fe24d3a7a5cbc388aa5f342cf34c4))

# [3.2.0](https://github.com/fgiova/fastify-sqs-consumer/compare/3.1.1...3.2.0) (2026-10-08)


### Features

* add addSQSConsumer to register consumers at runtime ([8cebc9a](https://github.com/fgiova/fastify-sqs-consumer/commit/8cebc9ae34578eb13ce2648601349d483c921868))

## [3.1.1](https://github.com/fgiova/fastify-sqs-consumer/compare/3.1.0...3.1.1) (2026-09-28)


### Bug Fixes

* destroy plugin-owned SQS clients on close to prevent leaks ([083195d](https://github.com/fgiova/fastify-sqs-consumer/commit/083195d9d848840974732a4d5c9c86327b8b7c99))

# [3.1.0](https://github.com/fgiova/fastify-sqs-consumer/compare/3.0.1...3.1.0) (2026-06-08)


### Features

* support sqs options object as alternative to MiniSQSClient ([8065183](https://github.com/fgiova/fastify-sqs-consumer/commit/80651838e36c97ec9d947755d33a1b1b63f5d3ad))

## [3.0.1](https://github.com/fgiova/fastify-sqs-consumer/compare/3.0.0...3.0.1) (2026-05-08)


### Bug Fixes

* handle consumer stop on error during onReady hook ([1163c6d](https://github.com/fgiova/fastify-sqs-consumer/commit/1163c6dffb1c9296c3c740fedff8fbf6ae1b4d6e))
* update localstack version and set reaper session ID ([2ca1e13](https://github.com/fgiova/fastify-sqs-consumer/commit/2ca1e1399c41b11663e0a580e8d612da3fedc996))

# [3.0.0](https://github.com/fgiova/fastify-sqs-consumer/compare/2.0.1...3.0.0) (2026-02-13)

## [2.0.1](https://github.com/fgiova/fastify-sqs-consumer/compare/2.0.0...2.0.1) (2025-09-03)


### Bug Fixes

* update aws-signature dependency and plugin exports ([3148889](https://github.com/fgiova/fastify-sqs-consumer/commit/3148889d9af012e599ada7e37eff827304d28254))

# [2.0.0](https://github.com/fgiova/fastify-sqs-consumer/compare/1.1.0...2.0.0) (2025-09-03)

# [1.1.0](https://github.com/fgiova/fastify-sqs-consumer/compare/1.0.0...1.1.0) (2023-09-05)


### Features

* add messageAttributeNames configuration ([f27d981](https://github.com/fgiova/fastify-sqs-consumer/commit/f27d981d6c183adf41d7cd158b2e98081b4e9f4d))

# 1.0.0 (2023-08-25)


### Features

* release ([5a6c12a](https://github.com/fgiova/fastify-sqs-consumer/commit/5a6c12a630fef4b93fda84cbca7bf8ffe4322c9a))
