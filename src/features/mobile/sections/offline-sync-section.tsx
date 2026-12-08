import { TextGridSection } from "@/components/services/extra-sections";
import type { TextGridSectionData } from "@/components/services/service-page.types";

const data: TextGridSectionData = {
  eyebrow: "OFFLINE, SYNC, AND PUSH",
  heading: "The parts that make an app feel native instead of a website in a frame",
  description:
    "None of this shows up in a wireframe, and all of it shows up in the first week of real usage — usually as a support ticket about data that 'disappeared' when it was really just unsynced.",
  items: [
    {
      title: "Offline-first is a design decision, not a feature flag",
      description:
        "A local database on the device — SQLite, WatermelonDB, or Realm depending on the stack — with a defined rule for what happens when two edits collide. Deciding whether the server or the device wins, and when, has to happen before the first screen is built, because retrofitting it later means rebuilding the data layer.",
    },
    {
      title: "Conflict resolution is the part nobody wants to decide",
      description:
        "Last-write-wins is simple and wrong for anything a user would notice losing, like a form they filled in twice on two devices. A CRDT-based approach or field-level merging costs more to build and is the honest answer once more than one device can edit the same record, which is most business apps within a year of launch.",
    },
    {
      title: "Push notifications need a backend, not just a library",
      description:
        "APNs for iOS and FCM for Android both require a service that tracks device tokens, handles token rotation when a user reinstalls, and retries delivery. The library on the client is the easy 10 percent; the token lifecycle and the send pipeline are the other 90.",
    },
    {
      title: "Background execution is the platform's decision, not yours",
      description:
        "iOS suspends background work aggressively to protect battery, and a sync job you assumed would run every fifteen minutes may run once an hour, or not at all, if the OS decides the app is not in active use. Design for eventual sync on foreground, not for a background job you cannot guarantee runs.",
    },
    {
      title: "Testing offline behavior means simulating a bad network, not no network",
      description:
        "The failure that actually happens in the field is a flaky subway connection or a spotty warehouse Wi-Fi, not a phone in airplane mode. Test against throttled and intermittent connectivity, because a sync engine that only handles the clean on/off case will misbehave on the messy case users actually hit.",
    },
  ],
};

export function MobileOfflineSyncSection() {
  return <TextGridSection data={data} />;
}
