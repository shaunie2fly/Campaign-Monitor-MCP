/**
 * Zod validation schemas for template operations
 * Campaign Monitor MCP template domain schemas
 */
import { z } from 'zod';
/**
 * Template structure
 */
export declare const TemplateSchema: z.ZodObject<{
    TemplateID: z.ZodString;
    Name: z.ZodString;
    PreviewURL: z.ZodString;
    ScreenshotURL: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    TemplateID: string;
    PreviewURL: string;
    ScreenshotURL: string;
}, {
    Name: string;
    TemplateID: string;
    PreviewURL: string;
    ScreenshotURL: string;
}>;
/**
 * Template details output schema
 */
export declare const TemplateDetailsOutputSchema: z.ZodObject<{
    TemplateID: z.ZodString;
    Name: z.ZodString;
    PreviewURL: z.ZodString;
    ScreenshotURL: z.ZodString;
} & {
    HtmlContent: z.ZodString;
    TextContent: z.ZodOptional<z.ZodString>;
    CreatedDate: z.ZodString;
    ModifiedDate: z.ZodString;
}, "strip", z.ZodTypeAny, {
    Name: string;
    TemplateID: string;
    PreviewURL: string;
    ScreenshotURL: string;
    CreatedDate: string;
    ModifiedDate: string;
    HtmlContent: string;
    TextContent?: string | undefined;
}, {
    Name: string;
    TemplateID: string;
    PreviewURL: string;
    ScreenshotURL: string;
    CreatedDate: string;
    ModifiedDate: string;
    HtmlContent: string;
    TextContent?: string | undefined;
}>;
/**
 * Template creation input schema
 */
export declare const CreateTemplateInputSchema: z.ZodObject<{
    clientId: z.ZodString;
    name: z.ZodString;
    htmlUrl: z.ZodString;
    zipUrl: z.ZodOptional<z.ZodString>;
    screenshotUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    clientId: string;
    name: string;
    htmlUrl: string;
    zipUrl?: string | undefined;
    screenshotUrl?: string | undefined;
}, {
    clientId: string;
    name: string;
    htmlUrl: string;
    zipUrl?: string | undefined;
    screenshotUrl?: string | undefined;
}>;
/**
 * Template creation output schema
 */
export declare const CreateTemplateOutputSchema: z.ZodObject<{
    templateId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    templateId: string;
}, {
    templateId: string;
}>;
/**
 * Template update input schema
 */
export declare const UpdateTemplateInputSchema: z.ZodObject<{
    templateId: z.ZodString;
    name: z.ZodString;
    htmlUrl: z.ZodString;
    zipUrl: z.ZodOptional<z.ZodString>;
    screenshotUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    htmlUrl: string;
    templateId: string;
    zipUrl?: string | undefined;
    screenshotUrl?: string | undefined;
}, {
    name: string;
    htmlUrl: string;
    templateId: string;
    zipUrl?: string | undefined;
    screenshotUrl?: string | undefined;
}>;
/**
 * Template update output schema
 */
export declare const UpdateTemplateOutputSchema: z.ZodObject<{
    templateId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    templateId: string;
}, {
    templateId: string;
}>;
/**
 * Template content variables schema
 */
export declare const TemplateVariableSchema: z.ZodObject<{
    Name: z.ZodString;
    DefaultValue: z.ZodOptional<z.ZodString>;
    Description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    Name: string;
    DefaultValue?: string | undefined;
    Description?: string | undefined;
}, {
    Name: string;
    DefaultValue?: string | undefined;
    Description?: string | undefined;
}>;
/**
 * Template content variables output schema
 */
export declare const TemplateContentVariablesOutputSchema: z.ZodObject<{
    Variables: z.ZodArray<z.ZodObject<{
        Name: z.ZodString;
        DefaultValue: z.ZodOptional<z.ZodString>;
        Description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        Name: string;
        DefaultValue?: string | undefined;
        Description?: string | undefined;
    }, {
        Name: string;
        DefaultValue?: string | undefined;
        Description?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    Variables: {
        Name: string;
        DefaultValue?: string | undefined;
        Description?: string | undefined;
    }[];
}, {
    Variables: {
        Name: string;
        DefaultValue?: string | undefined;
        Description?: string | undefined;
    }[];
}>;
/**
 * Template validation input schema
 */
export declare const ValidateTemplateInputSchema: z.ZodObject<{
    templateId: z.ZodString;
    htmlContent: z.ZodString;
    textContent: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    templateId: string;
    htmlContent: string;
    textContent?: string | undefined;
}, {
    templateId: string;
    htmlContent: string;
    textContent?: string | undefined;
}>;
/**
 * Template validation result schema
 */
export declare const TemplateValidationResultSchema: z.ZodObject<{
    IsValid: z.ZodBoolean;
    ValidationErrors: z.ZodArray<z.ZodObject<{
        LineNumber: z.ZodNumber;
        ErrorCode: z.ZodString;
        ErrorMessage: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        LineNumber: number;
        ErrorCode: string;
        ErrorMessage: string;
    }, {
        LineNumber: number;
        ErrorCode: string;
        ErrorMessage: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    IsValid: boolean;
    ValidationErrors: {
        LineNumber: number;
        ErrorCode: string;
        ErrorMessage: string;
    }[];
}, {
    IsValid: boolean;
    ValidationErrors: {
        LineNumber: number;
        ErrorCode: string;
        ErrorMessage: string;
    }[];
}>;
/**
 * Template validation output schema
 */
export declare const ValidateTemplateOutputSchema: z.ZodObject<{
    ValidationResults: z.ZodObject<{
        IsValid: z.ZodBoolean;
        ValidationErrors: z.ZodArray<z.ZodObject<{
            LineNumber: z.ZodNumber;
            ErrorCode: z.ZodString;
            ErrorMessage: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }, {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        IsValid: boolean;
        ValidationErrors: {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }[];
    }, {
        IsValid: boolean;
        ValidationErrors: {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }[];
    }>;
}, "strip", z.ZodTypeAny, {
    ValidationResults: {
        IsValid: boolean;
        ValidationErrors: {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }[];
    };
}, {
    ValidationResults: {
        IsValid: boolean;
        ValidationErrors: {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }[];
    };
}>;
export type Template = z.infer<typeof TemplateSchema>;
export type TemplateDetails = z.infer<typeof TemplateDetailsOutputSchema>;
export type CreateTemplateInput = z.infer<typeof CreateTemplateInputSchema>;
export type CreateTemplateOutput = z.infer<typeof CreateTemplateOutputSchema>;
export type UpdateTemplateInput = z.infer<typeof UpdateTemplateInputSchema>;
export type UpdateTemplateOutput = z.infer<typeof UpdateTemplateOutputSchema>;
export type TemplateVariable = z.infer<typeof TemplateVariableSchema>;
export type TemplateContentVariables = z.infer<typeof TemplateContentVariablesOutputSchema>;
export type ValidateTemplateInput = z.infer<typeof ValidateTemplateInputSchema>;
export type TemplateValidationResult = z.infer<typeof TemplateValidationResultSchema>;
export type ValidateTemplateOutput = z.infer<typeof ValidateTemplateOutputSchema>;
//# sourceMappingURL=templates.d.ts.map