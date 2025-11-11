import { z } from 'zod';
export declare const ProjectFieldSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    dataType: z.ZodEnum<["TEXT", "NUMBER", "DATE", "SINGLE_SELECT", "MULTI_SELECT"]>;
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        id: string;
    }, {
        name: string;
        id: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    name: string;
    id: string;
    dataType: "TEXT" | "NUMBER" | "DATE" | "SINGLE_SELECT" | "MULTI_SELECT";
    options?: {
        name: string;
        id: string;
    }[] | undefined;
}, {
    name: string;
    id: string;
    dataType: "TEXT" | "NUMBER" | "DATE" | "SINGLE_SELECT" | "MULTI_SELECT";
    options?: {
        name: string;
        id: string;
    }[] | undefined;
}>;
export declare const ProjectItemSchema: z.ZodObject<{
    id: z.ZodString;
    content: z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        body: z.ZodOptional<z.ZodString>;
        state: z.ZodOptional<z.ZodEnum<["OPEN", "CLOSED"]>>;
        assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
            login: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            login: string;
        }, {
            login: string;
        }>, "many">>;
        labels: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            name: string;
        }, {
            name: string;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        id: string;
        labels?: {
            name: string;
        }[] | undefined;
        assignees?: {
            login: string;
        }[] | undefined;
        state?: "OPEN" | "CLOSED" | undefined;
        body?: string | undefined;
    }, {
        title: string;
        id: string;
        labels?: {
            name: string;
        }[] | undefined;
        assignees?: {
            login: string;
        }[] | undefined;
        state?: "OPEN" | "CLOSED" | undefined;
        body?: string | undefined;
    }>;
    fieldValues: z.ZodArray<z.ZodObject<{
        fieldId: z.ZodString;
        value: z.ZodUnknown;
    }, "strip", z.ZodTypeAny, {
        fieldId: string;
        value?: unknown;
    }, {
        fieldId: string;
        value?: unknown;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    content: {
        title: string;
        id: string;
        labels?: {
            name: string;
        }[] | undefined;
        assignees?: {
            login: string;
        }[] | undefined;
        state?: "OPEN" | "CLOSED" | undefined;
        body?: string | undefined;
    };
    id: string;
    fieldValues: {
        fieldId: string;
        value?: unknown;
    }[];
}, {
    content: {
        title: string;
        id: string;
        labels?: {
            name: string;
        }[] | undefined;
        assignees?: {
            login: string;
        }[] | undefined;
        state?: "OPEN" | "CLOSED" | undefined;
        body?: string | undefined;
    };
    id: string;
    fieldValues: {
        fieldId: string;
        value?: unknown;
    }[];
}>;
export declare const ProjectSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    closed: z.ZodBoolean;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    owner: z.ZodObject<{
        login: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        login: string;
    }, {
        login: string;
    }>;
    fields: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        dataType: z.ZodEnum<["TEXT", "NUMBER", "DATE", "SINGLE_SELECT", "MULTI_SELECT"]>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            name: string;
            id: string;
        }, {
            name: string;
            id: string;
        }>, "many">>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        id: string;
        dataType: "TEXT" | "NUMBER" | "DATE" | "SINGLE_SELECT" | "MULTI_SELECT";
        options?: {
            name: string;
            id: string;
        }[] | undefined;
    }, {
        name: string;
        id: string;
        dataType: "TEXT" | "NUMBER" | "DATE" | "SINGLE_SELECT" | "MULTI_SELECT";
        options?: {
            name: string;
            id: string;
        }[] | undefined;
    }>, "many">;
    items: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        content: z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            body: z.ZodOptional<z.ZodString>;
            state: z.ZodOptional<z.ZodEnum<["OPEN", "CLOSED"]>>;
            assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
                login: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                login: string;
            }, {
                login: string;
            }>, "many">>;
            labels: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                name: string;
            }, {
                name: string;
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            title: string;
            id: string;
            labels?: {
                name: string;
            }[] | undefined;
            assignees?: {
                login: string;
            }[] | undefined;
            state?: "OPEN" | "CLOSED" | undefined;
            body?: string | undefined;
        }, {
            title: string;
            id: string;
            labels?: {
                name: string;
            }[] | undefined;
            assignees?: {
                login: string;
            }[] | undefined;
            state?: "OPEN" | "CLOSED" | undefined;
            body?: string | undefined;
        }>;
        fieldValues: z.ZodArray<z.ZodObject<{
            fieldId: z.ZodString;
            value: z.ZodUnknown;
        }, "strip", z.ZodTypeAny, {
            fieldId: string;
            value?: unknown;
        }, {
            fieldId: string;
            value?: unknown;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        content: {
            title: string;
            id: string;
            labels?: {
                name: string;
            }[] | undefined;
            assignees?: {
                login: string;
            }[] | undefined;
            state?: "OPEN" | "CLOSED" | undefined;
            body?: string | undefined;
        };
        id: string;
        fieldValues: {
            fieldId: string;
            value?: unknown;
        }[];
    }, {
        content: {
            title: string;
            id: string;
            labels?: {
                name: string;
            }[] | undefined;
            assignees?: {
                login: string;
            }[] | undefined;
            state?: "OPEN" | "CLOSED" | undefined;
            body?: string | undefined;
        };
        id: string;
        fieldValues: {
            fieldId: string;
            value?: unknown;
        }[];
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    owner: {
        login: string;
    };
    title: string;
    id: string;
    closed: boolean;
    createdAt: string;
    updatedAt: string;
    fields: {
        name: string;
        id: string;
        dataType: "TEXT" | "NUMBER" | "DATE" | "SINGLE_SELECT" | "MULTI_SELECT";
        options?: {
            name: string;
            id: string;
        }[] | undefined;
    }[];
    description?: string | undefined;
    items?: {
        content: {
            title: string;
            id: string;
            labels?: {
                name: string;
            }[] | undefined;
            assignees?: {
                login: string;
            }[] | undefined;
            state?: "OPEN" | "CLOSED" | undefined;
            body?: string | undefined;
        };
        id: string;
        fieldValues: {
            fieldId: string;
            value?: unknown;
        }[];
    }[] | undefined;
}, {
    owner: {
        login: string;
    };
    title: string;
    id: string;
    closed: boolean;
    createdAt: string;
    updatedAt: string;
    fields: {
        name: string;
        id: string;
        dataType: "TEXT" | "NUMBER" | "DATE" | "SINGLE_SELECT" | "MULTI_SELECT";
        options?: {
            name: string;
            id: string;
        }[] | undefined;
    }[];
    description?: string | undefined;
    items?: {
        content: {
            title: string;
            id: string;
            labels?: {
                name: string;
            }[] | undefined;
            assignees?: {
                login: string;
            }[] | undefined;
            state?: "OPEN" | "CLOSED" | undefined;
            body?: string | undefined;
        };
        id: string;
        fieldValues: {
            fieldId: string;
            value?: unknown;
        }[];
    }[] | undefined;
}>;
export declare const CreateProjectItemInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    title: z.ZodString;
    body: z.ZodOptional<z.ZodString>;
    assigneeIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    labelIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    fieldValues: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    title: string;
    projectId: string;
    body?: string | undefined;
    fieldValues?: Record<string, unknown> | undefined;
    assigneeIds?: string[] | undefined;
    labelIds?: string[] | undefined;
}, {
    title: string;
    projectId: string;
    body?: string | undefined;
    fieldValues?: Record<string, unknown> | undefined;
    assigneeIds?: string[] | undefined;
    labelIds?: string[] | undefined;
}>;
export declare const UpdateProjectItemInputSchema: z.ZodObject<{
    itemId: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    body: z.ZodOptional<z.ZodString>;
    assigneeIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    labelIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    fieldValues: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    itemId: string;
    body?: string | undefined;
    title?: string | undefined;
    fieldValues?: Record<string, unknown> | undefined;
    assigneeIds?: string[] | undefined;
    labelIds?: string[] | undefined;
}, {
    itemId: string;
    body?: string | undefined;
    title?: string | undefined;
    fieldValues?: Record<string, unknown> | undefined;
    assigneeIds?: string[] | undefined;
    labelIds?: string[] | undefined;
}>;
export type ProjectField = z.infer<typeof ProjectFieldSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type CreateProjectItemInput = z.infer<typeof CreateProjectItemInputSchema>;
export type UpdateProjectItemInput = z.infer<typeof UpdateProjectItemInputSchema>;
//# sourceMappingURL=types.d.ts.map