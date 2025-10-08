/**
 * Campaign Monitor template API integration
 * Handles all template-related API operations
 */
/**
 * Get detailed template information
 */
export declare function getTemplate(templateId: string): Promise<{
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
 * Create a new template
 */
export declare function createTemplate(input: {
    clientId: string;
    name: string;
    htmlUrl: string;
    zipUrl?: string;
    screenshotUrl?: string;
}): Promise<{
    templateId: string;
}>;
/**
 * Update an existing template
 */
export declare function updateTemplate(input: {
    templateId: string;
    name: string;
    htmlUrl: string;
    zipUrl?: string;
    screenshotUrl?: string;
}): Promise<{
    templateId: string;
}>;
/**
 * Delete a template
 */
export declare function deleteTemplate(templateId: string): Promise<unknown>;
/**
 * Get template preview URL
 */
export declare function getTemplatePreview(templateId: string): Promise<unknown>;
/**
 * Get template screenshot URL
 */
export declare function getTemplateScreenshot(templateId: string): Promise<unknown>;
/**
 * Get template content variables
 */
export declare function getTemplateContentVariables(templateId: string): Promise<{
    Variables: {
        Name: string;
        DefaultValue?: string | undefined;
        Description?: string | undefined;
    }[];
}>;
/**
 * Validate template HTML content
 */
export declare function validateTemplate(input: {
    templateId?: string;
    htmlContent: string;
    textContent?: string;
}): Promise<{
    ValidationResults: {
        IsValid: boolean;
        ValidationErrors: {
            LineNumber: number;
            ErrorCode: string;
            ErrorMessage: string;
        }[];
    };
}>;
/**
 * Clone an existing template
 */
export declare function cloneTemplate(templateId: string, input: {
    name: string;
    clientId: string;
}): Promise<unknown>;
/**
 * Get template statistics
 */
export declare function getTemplateStats(templateId: string): Promise<unknown>;
/**
 * Update template name
 */
export declare function updateTemplateName(templateId: string, name: string): Promise<unknown>;
/**
 * Get template HTML content
 */
export declare function getTemplateHtml(templateId: string): Promise<unknown>;
/**
 * Get template text content
 */
export declare function getTemplateText(templateId: string): Promise<unknown>;
/**
 * Get template usage statistics (how many campaigns use this template)
 */
export declare function getTemplateUsage(templateId: string): Promise<unknown>;
/**
 * Update template content
 */
export declare function updateTemplateContent(templateId: string, input: {
    htmlUrl?: string;
    htmlContent?: string;
    textContent?: string;
}): Promise<unknown>;
//# sourceMappingURL=templates.d.ts.map