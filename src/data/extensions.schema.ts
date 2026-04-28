import { z } from 'zod'

const localizedTextSchema = z
  .object({
    ru: z.string().min(1),
  })
  .catchall(z.string().min(1))

const localAssetSchema = z.string().regex(/^\/extensions\/.+\.(svg|png|jpe?g|webp)$/i, {
  message: 'Asset paths must point to files in /public/extensions.',
})

export const extensionSchema = z
  .object({
    slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
    name: localizedTextSchema,
    summary: localizedTextSchema,
    description: localizedTextSchema,
    repoUrl: z.url(),
    downloadUrl: z.url().optional(),
    releaseUrl: z.url().optional(),
    icon: localAssetSchema,
    screenshots: z.array(localAssetSchema).min(1),
    install: z.object({
      type: z.literal('developerMode'),
      notes: localizedTextSchema,
    }),
    tags: z.array(z.string().min(1)).optional(),
    version: z.string().min(1).optional(),
    updatedAt: z.iso.date().optional(),
    isSample: z.boolean().optional(),
  })
  .superRefine((value, context) => {
    if (!value.downloadUrl && !value.releaseUrl) {
      context.addIssue({
        code: 'custom',
        path: ['releaseUrl'],
        message: 'Either downloadUrl or releaseUrl is required.',
      })
    }
  })

export const extensionsSchema = z.array(extensionSchema)

export type LocalizedText = z.infer<typeof localizedTextSchema>
export type ExtensionItem = z.infer<typeof extensionSchema>
