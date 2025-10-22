"use client";

import { SocialButton } from "@/components/base/buttons/social-button";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
 
export const SocialButtonGroupBrandDemo = () => {
    return (
        <div className="flex w-90 flex-col gap-3">
            <SocialButton social="google" theme="brand" onClick={() => signIn("google") }>
                Sign in with Google
            </SocialButton>
            <SocialButton social="facebook" theme="brand">
                Sign in with Facebook
            </SocialButton>
            <SocialButton social="apple" theme="brand">
                Sign in with Apple
            </SocialButton>
        </div>
    );
};

import { AppStoreButton, GalaxyStoreButton, GooglePlayButton } from "@/components/base/buttons/app-store-buttons";
 
export const AppStoreButtonDefaultDemo = () => {
    return (
        <div className="flex flex-col items-start gap-3 md:flex-row">
            <GooglePlayButton size="md" />
            <AppStoreButton size="md" />
            <GalaxyStoreButton size="md" />
        </div>
    );
};



export const HomeScreen = () => {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "authenticated") {
            router.push("/found-club");
        }
    }, [status, router]);

    return (
        <div className="flex h-dvh flex-col">
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 md:px-8">
                <div className="relative flex size-28 items-center justify-center">
                    <svg fill="none" height={48} viewBox="0 0 40 48" width={40}>
    <g clipRule="evenodd" fillRule="evenodd">
        <path
            d="m34.5868 8.40061-9.6868-2.59556c-.6687-.17919-1.2108.23679-1.2108.92911v10.02854c0 .6923.5421 1.3988 1.2108 1.578l9.6868 2.5955c.6687.1792 1.2109-.2368 1.2109-.9291v-10.02848c0-.69232-.5422-1.39882-1.2109-1.57801zm-9.6868-6.35625c-2.6749-.71674-4.8434.94718-4.8434 3.71647v10.02847c0 2.7693 2.1685 5.5953 4.8434 6.312l9.6868 2.5956c2.6749.7168 4.8434-.9472 4.8434-3.7165v-10.0284c0-2.76934-2.1685-5.59533-4.8434-6.31207z"
            fill="#8098f9"
        />
        <path
            d="m26.9812 16.5707-12.1085-3.2444c-.6687-.1792-1.2109.2368-1.2109.9291v12.5356c0 .6923.5422 1.3988 1.2109 1.578l12.1085 3.2445c.6687.1792 1.2108-.2368 1.2108-.9291v-12.5356c0-.6924-.5421-1.3989-1.2108-1.5781zm-12.1085-7.0051c-2.6749-.71674-4.8434.9472-4.8434 3.7165v12.5356c0 2.7693 2.1685 5.5953 4.8434 6.312l12.1085 3.2445c2.6749.7167 4.8433-.9472 4.8433-3.7165v-12.5356c0-2.7693-2.1684-5.5953-4.8433-6.312z"
            fill="#6172f3"
        />
        <path
            d="m19.3736 24.7409-14.53021-3.8934c-.66873-.1792-1.21085.2368-1.21085.9291v15.0428c0 .6923.54212 1.3988 1.21085 1.578l14.53021 3.8933c.6687.1792 1.2108-.2368 1.2108-.9291v-15.0427c0-.6923-.5421-1.3988-1.2108-1.578zm-14.53021-7.6541c-2.67493-.7167-4.84339.9472-4.84339 3.7165v15.0427c0 2.7693 2.16846 5.5953 4.84339 6.3121l14.53021 3.8933c2.6749.7168 4.8433-.9472 4.8433-3.7164v-15.0428c0-2.7693-2.1684-5.5953-4.8433-6.312z"
            fill="#444ce7"
        />
    </g>
</svg>

                </div>

                <h1 className="max-w-3xl text-center text-display-sm font-semibold text-primary">PlayUp</h1>

                <p className="mt-2 max-w-xl text-center text-lg text-tertiary">
                    Found your own club with us!
                </p>

                <div className="relative mt-6 flex h-10 items-center rounded-lg border border-secondary bg-secondary">
                    <AppStoreButtonDefaultDemo />
                </div>

                {status !== "loading" && (
                    <div className="mt-6 flex items-center gap-3">
                        {session?.user ? (
                            <>
                                {session.user.image && (
                                    <img src={session.user.image} alt="avatar" className="h-8 w-8 rounded-full" />
                                )}
                                <span className="text-sm text-secondary">Signed in as {session.user.name ?? "Google user"}</span>
                                <ButtonUtility onClick={() => signOut()}>Sign out</ButtonUtility>
                            </>
                        ) : (
                            <span className="text-sm text-tertiary">You are not signed in</span>
                        )}
                    </div>
                )}

                <div className="mt-6 flex items-center gap-3">
                    <SocialButtonGroupBrandDemo />
                </div>
            </div>
        </div>
    );
};
