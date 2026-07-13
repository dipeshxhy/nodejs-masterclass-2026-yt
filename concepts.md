## nodejs is js runtime

JS runs outside of the browser

- computer or server

v8 : google chrome also use

lts : long term support

npm = node package manager

- manage the dependency of projects

`node -v`

## Dependencies and dev dependencies

dependencies : needed when the app is running
dev-dependencies : needed while developing or building

- runtime package push in production

folder, file -> holding any responsibility
utils-> can not include routing
mixing -> service logic and db repository
routing -> service logic BAD

**NOTE**: Each and Every file has own responsibility

index.ts : entry point of our project

root file-> should have info of all files of our projects

## Core modules

1. process object
2. path
3. fs module
4. event loop basics
5. callback and promise
6. event emitter
7. Buffer
8. crypto module
9. error handling

worker thread and child process not covered . covered in Nodejs part(3)
