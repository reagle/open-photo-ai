import { create } from "zustand";
import { type CropInfo, sameCrop } from "@/ipc/crop";
import type { GuardNotice, Operation } from "@/ipc/enhance";
import { registerFileOwner, useFileStore } from "@/stores/files";

/**
 * What a guarded enhancement left unprocessed, beside the model it was run with.
 *
 * The model is kept so a row stops reporting the moment its model or precision changes, rather than
 * when the re-run lands: what the note says is about Stockholm, and a row that now reads Gothenburg must
 * not go on saying it. A change of strength keeps the note, since the guard judges the model's output
 * before the strength is applied, so the re-run would only say it again.
 */
type Kept = GuardNotice & Pick<Operation, "codename" | "precision">;

type Guarded = {
    crop?: CropInfo;
    kept: Kept[];
};

type GuardsStore = {
    /** By photograph identity: the guards the latest finished run over it reported. */
    guards: Map<string, Guarded>;

    /**
     * Records what the latest finished run over `identity` reported, replacing what an earlier one did -
     * so a run that kept nothing clears the rows. Only for a photograph still open, as with faces: a
     * closed one has had every owner told to forget it.
     */
    recordGuards: (
        identity: string,
        crop: CropInfo | undefined,
        operations: Operation[],
        notices: GuardNotice[],
    ) => void;
    forgetGuards: (identity: string) => void;
    forgetAllGuards: () => void;
};

export const useGuardsStore = create<GuardsStore>()((set) => ({
    guards: new Map<string, Guarded>(),

    recordGuards: (identity, crop, operations, notices) => {
        if (!useFileStore.getState().files.some((open) => open.identity === identity)) return;

        const kept = notices.flatMap((notice) => {
            const operation = operations.find(({ family }) => family === notice.family);

            return operation ? [{ ...notice, codename: operation.codename, precision: operation.precision }] : [];
        });

        set((state) => ({ guards: new Map(state.guards).set(identity, { ...(crop && { crop }), kept }) }));
    },

    forgetGuards: (identity) =>
        set((state) => {
            const guards = new Map(state.guards);
            guards.delete(identity);

            return { guards };
        }),

    forgetAllGuards: () => set({ guards: new Map<string, Guarded>() }),
}));

/**
 * What `operation`'s guard left unprocessed in the photograph as it is framed, or `undefined` if it kept
 * nothing, has not been run yet, or was run with another model or precision than the row now names.
 */
export const useGuardKept = (
    identity: string | undefined,
    crop: CropInfo | undefined,
    operation: Operation,
): GuardNotice | undefined =>
    useGuardsStore((state) => {
        if (!identity) return;

        const guarded = state.guards.get(identity);
        if (!guarded || !sameCrop(guarded.crop, crop)) return;

        return guarded.kept.find(
            (kept) =>
                kept.family === operation.family &&
                kept.codename === operation.codename &&
                kept.precision === operation.precision,
        );
    });

/**
 * How much of the photograph `notice` left unprocessed, as the row says it: a whole percentage, floored,
 * never `0%` for a tile kept and never `100%` short of every tile - the CLI's rule. In whole numbers, as
 * the CLI's is, so that 29 tiles of 100 is 29% here too rather than the 28% `29 / 100 * 100` floors to.
 */
export const keptShare = ({ kept, tiles }: GuardNotice): string => {
    if (kept >= tiles) return "100%";

    const percent = Math.min(99, Math.floor((kept * 100) / tiles));

    return percent === 0 ? "<1%" : `${percent}%`;
};

registerFileOwner({
    forget: (_path, identity) => {
        if (identity) useGuardsStore.getState().forgetGuards(identity);
    },
    forgetAll: () => useGuardsStore.getState().forgetAllGuards(),
});
