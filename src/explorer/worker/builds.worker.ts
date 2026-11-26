import { SERVER_BASE_URL } from "../config"
import init, {
    get_builds_page,
    set_server_base_url,
} from "../libsadancore/libsadancore.js"
import type { Build, BuildsPage, ReleaseChannel } from "../types"
import { exposeWorker } from "./expose"

const isReleaseChannel = (channel: string): channel is ReleaseChannel =>
    channel === "stable" || channel === "ptb" || channel === "canary"

const ready = init().then(() => set_server_base_url(SERVER_BASE_URL))

async function getBuilds(before?: number): Promise<BuildsPage<Build>> {
    await ready

    const page = await get_builds_page(
        before == null ? undefined : BigInt(before),
    )
    const builds = page.builds.map((build) => ({
        hash: build.build_hash,
        number: build.build_number,
        firstSeen: Number(build.first_seen),
        channels: build.channels.filter(isReleaseChannel),
    }))
    const nextCursor = page.next_cursor
    page.free()

    return {
        builds,
        nextCursor: nextCursor == null ? undefined : Number(nextCursor),
    }
}

export type GetBuilds = typeof getBuilds

exposeWorker(getBuilds)
