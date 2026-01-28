import { JwtPayload } from 'src/common/interfaces/jwt-payload.interface';

declare module 'express-serve-static-core' {
  interface Request {
    user?: JwtPayload;
  }
}
// src/types/express.d.ts

/**
 * This declaration file is crucial for correctly merging Multer types
 * with the Express Request interface in a TypeScript project (like NestJS).
 * It resolves the common error: "Namespace 'global.Express' has no exported member 'Multer'."
 */

// 1. Import necessary types from their respective packages
import { Request } from 'express';
import { Multer } from 'multer';

// 2. Declare the 'global' namespace to extend Express types
declare global {
  /**
   * Extending the Express namespace globally to correctly expose Multer types.
   */
  namespace Express {
    // 3. Re-export the Multer types to make them accessible globally
    // This allows you to use Multer.File as a type annotation.
    interface Multer extends Multer {}

    /**
     * Extend the Request interface to include properties added by Multer middleware.
     * This ensures the TypeScript compiler knows about the `file` and `files` properties.
     */
    interface Request {
      /**
       * Added by @FileInterceptor()
       */
      file: Express.Multer.File; // Still refers to the global type augmentation

      /**
       * Added by @FilesInterceptor() or @FileFieldsInterceptor()
       */
      files:
        | {
            [fieldname: string]: Express.Multer.File[];
          }
        | Express.Multer.File[]; // Multer types it as an array or a map
    }
  }
}

// Ensure the file is treated as a module, which is important for type resolution
export {};
