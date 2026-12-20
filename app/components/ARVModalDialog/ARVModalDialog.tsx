"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
  Description,
} from "@headlessui/react";
import { Dispatch, SetStateAction } from "react";
import Image from "next/image";
import HtmlTag from "../HtmlTag";

interface ARVModalDialogProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export default function ARVModalDialog({
  isOpen,
  setIsOpen,
}: ARVModalDialogProps) {
  return (
    <Dialog
      open={isOpen}
      onClose={setIsOpen}
      transition
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-space-deep/85 backdrop-blur-xs transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel
          transition
          className="max-w-lg relative flex flex-col justify-center items-center transform overflow-hidden space-y-4 border border-foreground/70 bg-space-deep/90 shadow-2xl backdrop-blur-xl rounded-lg lg:p-12 p-8 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
        >
          <span className="text-[11px] self-start">
            <HtmlTag name="easter-egg" attr='sig="ARV"' />
          </span>

          <DialogTitle className="w-fit justify-center ml-8 flex items-center -my-12 font-sans">
            <p className="text-lg font-semibold text-white">WHAT IS</p>
            <Image
              src="/arv-trademark.svg"
              alt="RaflyARV"
              width={150}
              height={150}
              className="-ml-10"
            />
          </DialogTitle>

          <Description className="font-sans text-center text-copy-secondary font-normal leading-relaxed text-sm lg:text-base">
            ARV in{" "}
            <span className="font-mono text-xs lg:text-sm text-foreground">
              raflyarv.com
            </span>{" "}
            is a creative twist on my pen name, an acronym for ARVIN, seamlessly
            blending with my name, Rafly. By adding ARV, I&apos;ve crafted a
            unique signature that stays with every project I build—from web apps
            and pipelines to mobile experiments.
          </Description>

          <div className="flex pt-1">
            <button
              type="button"
              className="cursor-pointer font-sans inline-flex items-center gap-2 rounded-md bg-surface-deep border border-white/20 py-1.5 px-4 text-sm font-semibold text-white focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground hover:bg-foreground hover:text-space-deep hover:border-foreground transition-all duration-200"
              onClick={() => setIsOpen(false)}
            >
              Alrighty!
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
