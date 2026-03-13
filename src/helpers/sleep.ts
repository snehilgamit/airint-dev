
type sleepProp = {
    time?:number
}
export default async function sleep<sleepProp>(time=1000) {
    await new Promise<void>((resolve) => {
        setTimeout(resolve, time)
    })
}