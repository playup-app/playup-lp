"use client";

import { ArrowCircleLeft, HomeLine } from "@untitledui/icons";
import { ButtonUtility } from "@/components/base/buttons/button-utility";


export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 py-16 md:px-8">
      <div className="w-full max-w-md text-center">
        <h1 className="text-display-sm font-semibold text-primary">Page not found</h1>
        <p className="mt-2 text-secondary">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonUtility href="/" icon={HomeLine}>Go back home</ButtonUtility>
          <ButtonUtility color="tertiary" href="mailto:support@playup.app" icon={ArrowCircleLeft}>Contact support</ButtonUtility>
        </div>
      </div>
    </div>
  );
}
