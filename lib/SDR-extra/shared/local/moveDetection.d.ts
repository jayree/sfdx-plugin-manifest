import { RegistryAccess } from '@salesforce/source-deploy-retrieve';
import { StatusRow, StringMap } from '@salesforce/source-tracking/lib/shared/local/types.js';
type AddedAndDeletedFilenames = {
    added: Set<string>;
    deleted: Set<string>;
};
/** deleted files are read from ref1, added files from ref2 or, without it, from the working tree */
type ComparedRefs = {
    ref1?: string;
    ref2?: string;
};
type StringMapsForMatches = {
    /** these matches filename=>basename, metadata type/name, and git object hash */
    fullMatches: StringMap;
    /** these did not match the hash.  They *probably* are matches where the "add" is also modified */
    deleteOnly: StringMap;
};
/** composed functions to simplified use by the shadowRepo class */
export declare const filenameMatchesToMap: (registry: RegistryAccess) => (projectPath: string) => ({ added, deleted }: AddedAndDeletedFilenames, { ref1, ref2 }?: ComparedRefs) => Promise<StringMapsForMatches>;
/** compare delete and adds from git.status, matching basenames of the files.  returns early when there's nothing to match */
export declare const getMatches: (status: StatusRow[]) => AddedAndDeletedFilenames;
export declare const getLogMessage: (matches: StringMapsForMatches) => string[];
export {};
