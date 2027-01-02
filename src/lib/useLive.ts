import { useEffect, useState } from "react"
import { useProfile } from "@/lib/profile"
import { statusLabels } from "@/lib/status"

export function useLive() {
    const { lanyard, timezone } = useProfile()
    const [time, setTime] = useState("00:00:00")

    useEffect(() => {
        if (!timezone) return
        const format = new Intl.DateTimeFormat("en-GB", {
            timeZone: timezone,
            timeStyle: "medium",
        })
        const update = () => setTime(format.format(new Date()))
        update()
        const interval = setInterval(update, 1000)
        return () => clearInterval(interval)
    }, [timezone])

    const status = lanyard?.discord_status ?? "offline"
    const activity = lanyard?.activities?.find((a) => a.type !== 4)

    return {
        time,
        online: status !== "offline",
        status: statusLabels[status] ?? statusLabels.offline,
        note: lanyard?.activities?.find((a) => a.type === 4)?.state,
        activity: activity?.details || activity?.name || "Nothing",
        artist: activity?.state,
    }
}
