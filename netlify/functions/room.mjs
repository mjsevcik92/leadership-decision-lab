/* Netlify Function for group sessions. All the logic is in
   ../lib/room-core.mjs; this file only connects it to Netlify Blobs. */
import { getStore } from "@netlify/blobs";
import { handleRoomRequest } from "../lib/room-core.mjs";

export default async (request) => {
  const store = getStore({ name: "leadership-lab-rooms", consistency: "strong" });
  return handleRoomRequest(request, store);
};

export const config = { path: "/api/room" };
