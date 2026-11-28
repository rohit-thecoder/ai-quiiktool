"use client";
import {useAuth} from "@clerk/nextjs";
import {GuestPreview} from "./guest-preview";
import type {ComponentProps} from "react";
type Props=ComponentProps<typeof GuestPreview>;
function Connected(props:Props){const {isSignedIn}=useAuth();return <GuestPreview {...props} signedIn={Boolean(isSignedIn)}/>}
export function GuestAuth({enabled,...props}:Props&{enabled:boolean}){return enabled?<Connected {...props}/>:<GuestPreview {...props}/>}
