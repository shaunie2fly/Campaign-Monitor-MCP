/**
 * Campaign Monitor MCP Template Management Tools
 * Implements MCP tools for template operations
 */
import { z } from 'zod';
import { getTemplate, createTemplate, updateTemplate, deleteTemplate, getTemplatePreview, getTemplateScreenshot, getTemplateContentVariables, validateTemplate, cloneTemplate, getTemplateStats, updateTemplateName, getTemplateHtml, getTemplateText, getTemplateUsage, updateTemplateContent } from '../api/templates.js';
import { CreateTemplateInputSchema, UpdateTemplateInputSchema, ValidateTemplateInputSchema } from '../../types/templates.js';
import { logger } from '../../util/logger.js';
/**
 * Get all available template management tools
 */
export function getTemplateTools() {
    return {
        'cm.get_template': {
            description: 'Get detailed information about a specific template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplate(templateId);
                    childLogger.info('Successfully retrieved template details', {
                        context: {
                            templateId,
                            templateName: result.Name,
                            clientId: result.ClientID,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template Details for "${result.Name}" (${result.TemplateID})`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Template Details: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template details', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template details: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.create_template': {
            description: 'Create a new template from HTML content',
            inputSchema: CreateTemplateInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = CreateTemplateInputSchema.parse(request.params);
                    const result = await createTemplate(validatedInput);
                    childLogger.info('Successfully created template', {
                        context: {
                            templateId: result.TemplateID,
                            templateName: result.Name,
                            clientId: validatedInput.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template "${result.Name}" created successfully with ID: ${result.TemplateID}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Template: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to create template', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            clientId: request.params?.clientId,
                            templateName: request.params?.name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error creating template: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.update_template': {
            description: 'Update an existing template',
            inputSchema: UpdateTemplateInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = UpdateTemplateInputSchema.parse(request.params);
                    const result = await updateTemplate(validatedInput);
                    childLogger.info('Successfully updated template', {
                        context: {
                            templateId: validatedInput.templateId,
                            templateName: result.Name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template "${result.Name}" updated successfully`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Updated Template: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to update template', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error updating template: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.delete_template': {
            description: 'Delete a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    await deleteTemplate(templateId);
                    childLogger.info('Successfully deleted template', {
                        context: {
                            templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template ${templateId} deleted successfully`,
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to delete template', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error deleting template: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_preview': {
            description: 'Get preview URL for a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplatePreview(templateId);
                    childLogger.info('Successfully retrieved template preview', {
                        context: {
                            templateId,
                            previewUrl: result.PreviewUrl,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template preview URL: ${result.PreviewUrl}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Preview Info: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template preview', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template preview: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_screenshot': {
            description: 'Get screenshot URL for a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplateScreenshot(templateId);
                    childLogger.info('Successfully retrieved template screenshot', {
                        context: {
                            templateId,
                            screenshotUrl: result.ScreenshotUrl,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template screenshot URL: ${result.ScreenshotUrl}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Screenshot Info: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template screenshot', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template screenshot: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_content_variables': {
            description: 'Get content variables (placeholders) used in a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplateContentVariables(templateId);
                    childLogger.info('Successfully retrieved template content variables', {
                        context: {
                            templateId,
                            variableCount: result.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Found ${result.length} content variables in template ${templateId}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Content Variables: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template content variables', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template content variables: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.validate_template': {
            description: 'Validate template HTML content for compliance and issues',
            inputSchema: ValidateTemplateInputSchema,
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const validatedInput = ValidateTemplateInputSchema.parse(request.params);
                    const result = await validateTemplate(validatedInput);
                    childLogger.info('Successfully validated template', {
                        context: {
                            templateId: validatedInput.templateId,
                            isValid: result.isValid,
                            issueCount: result.errors?.length || 0,
                        },
                    });
                    const message = result.isValid
                        ? 'Template validation passed successfully'
                        : `Template validation failed with ${result.errors?.length || 0} issues`;
                    return {
                        content: [
                            {
                                type: 'text',
                                text: message,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Validation Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to validate template', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error validating template: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.clone_template': {
            description: 'Clone an existing template to a new one',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
                name: z.string().min(1, 'Template name is required'),
                clientId: z.string().min(1, 'Client ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId, name, clientId } = request.params;
                    const result = await cloneTemplate(templateId, { name, clientId });
                    childLogger.info('Successfully cloned template', {
                        context: {
                            originalTemplateId: templateId,
                            newTemplateId: result.TemplateID,
                            newTemplateName: result.Name,
                            clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template cloned successfully. New template "${result.Name}" created with ID: ${result.TemplateID}`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Cloned Template: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to clone template', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                            clientId: request.params?.clientId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error cloning template: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_stats': {
            description: 'Get usage statistics for a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplateStats(templateId);
                    childLogger.info('Successfully retrieved template statistics', {
                        context: {
                            templateId,
                            campaignsUsed: result.CampaignsUsed,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template ${templateId} has been used in ${result.CampaignsUsed} campaigns`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Template Statistics: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template statistics', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.update_template_name': {
            description: 'Update only the name of a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
                name: z.string().min(1, 'Template name is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId, name } = request.params;
                    const result = await updateTemplateName(templateId, name);
                    childLogger.info('Successfully updated template name', {
                        context: {
                            templateId,
                            newName: result.Name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template name updated to "${result.Name}" successfully`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Updated Template: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to update template name', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                            newName: request.params?.name,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error updating template name: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_html': {
            description: 'Get HTML content of a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplateHtml(templateId);
                    childLogger.info('Successfully retrieved template HTML content', {
                        context: {
                            templateId,
                            contentLength: result.Html.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved HTML content for template ${templateId} (${result.Html.length} characters)`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/html;charset=utf-8,' + encodeURIComponent(result.Html),
                                    mimeType: 'text/html',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template HTML content', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template HTML content: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_text': {
            description: 'Get plain text content of a template',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplateText(templateId);
                    childLogger.info('Successfully retrieved template text content', {
                        context: {
                            templateId,
                            contentLength: result.Text.length,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Retrieved text content for template ${templateId} (${result.Text.length} characters)`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,' + encodeURIComponent(result.Text),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template text content', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template text content: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.get_template_usage': {
            description: 'Get usage information for a template (which campaigns use it)',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId } = request.params;
                    const result = await getTemplateUsage(templateId);
                    childLogger.info('Successfully retrieved template usage information', {
                        context: {
                            templateId,
                            campaignCount: result.Campaigns?.length || 0,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template ${templateId} is used in ${result.Campaigns?.length || 0} campaigns`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Template Usage: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to retrieve template usage information', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error retrieving template usage information: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
        'cm.update_template_content': {
            description: 'Update only the content of a template (HTML/text)',
            inputSchema: z.object({
                templateId: z.string().min(1, 'Template ID is required'),
                htmlUrl: z.string().optional(),
                htmlContent: z.string().optional(),
                textContent: z.string().optional(),
            }).refine(data => data.htmlUrl || data.htmlContent, {
                message: 'Either htmlUrl or htmlContent must be provided',
            }),
            handler: async (request) => {
                const childLogger = logger.createChild();
                try {
                    const { templateId, htmlUrl, htmlContent, textContent } = request.params;
                    const result = await updateTemplateContent(templateId, {
                        htmlUrl,
                        htmlContent,
                        textContent
                    });
                    childLogger.info('Successfully updated template content', {
                        context: {
                            templateId,
                            hasHtmlUrl: !!htmlUrl,
                            hasHtmlContent: !!htmlContent,
                            hasTextContent: !!textContent,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Template content updated successfully`,
                            },
                            {
                                type: 'resource',
                                resource: {
                                    uri: 'data:text/plain;charset=utf-8,Update Result: ' + JSON.stringify(result, null, 2),
                                    mimeType: 'text/plain',
                                },
                            },
                        ],
                    };
                }
                catch (error) {
                    childLogger.error('Failed to update template content', {
                        error: error instanceof Error ? error : new Error(String(error)),
                        context: {
                            templateId: request.params?.templateId,
                        },
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Error updating template content: ${error instanceof Error ? error.message : 'Unknown error'}`,
                            },
                        ],
                        isError: true,
                    };
                }
            },
        },
    };
}
//# sourceMappingURL=templates.js.map