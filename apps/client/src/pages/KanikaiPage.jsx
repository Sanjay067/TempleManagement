import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate, useSearchParams } from "react-router";
import {
  KanikaiHeader,
  KanikaiStepIndicator,
  EventContextCard,
  TempleUpiQrCard,
  AmountSelector,
  PaymentProofUploader,
  StickyBottomDock,
  PaymentConfirmationModal,
  SubmissionSuccessView,
} from "@/features/kanikai/components";
import { mockKanikaiData } from "@/features/kanikai/data/mockKanikaiData";
import { submitContribution } from "@/features/kanikai/services/kanikaiApi";
import { getEvents, getEventById } from "@/services/eventsApi";
import { useAuthStore } from "@/store/authStore";

export default function KanikaiPage() {
  const { eventId: paramEventId } = useParams();
  const [searchParams] = useSearchParams();
  const eventId = paramEventId || searchParams.get("eventId") || "";
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  // State
  const [currentStep, setCurrentStep] = useState(1);
  const [amount, setAmount] = useState(1001);
  const [proofFile, setProofFile] = useState(null);
  const [proofPreviewUrl, setProofPreviewUrl] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [activeEvent, setActiveEvent] = useState(null);
  const [isLoadingEvent, setIsLoadingEvent] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const trustInfo = mockKanikaiData.trustInfo;

  // Load real event from API
  useEffect(() => {
    let isMounted = true;
    async function fetchEventDetails() {
      setIsLoadingEvent(true);
      try {
        const isMongoId = /^[a-f\d]{24}$/i.test(eventId);
        if (eventId && isMongoId) {
          const ev = await getEventById(eventId);
          if (isMounted && ev && /^[a-f\d]{24}$/i.test(String(ev._id || ev.id || ""))) {
            setActiveEvent({
              id: ev._id || ev.id,
              title: ev.title,
              poojaDetails: ev.description || mockKanikaiData.event.poojaDetails,
              imageUrl: (ev.images && ev.images[0]) || mockKanikaiData.event.imageUrl,
            });
            return;
          }
        }

        const upcoming = await getEvents("upcoming");
        const realEvents = Array.isArray(upcoming)
          ? upcoming.filter((e) => /^[a-f\d]{24}$/i.test(String(e._id || e.id || "")))
          : [];
        const preferred =
          realEvents.find((e) => e.isContributionRequired) || realEvents[0] || null;

        if (isMounted && preferred) {
          setActiveEvent({
            id: preferred._id || preferred.id,
            title: preferred.title,
            poojaDetails: preferred.description || mockKanikaiData.event.poojaDetails,
            imageUrl: (preferred.images && preferred.images[0]) || mockKanikaiData.event.imageUrl,
          });
          return;
        }

        if (isMounted) {
          setActiveEvent(null);
        }
      } catch (err) {
        console.info("[KanikaiPage] Unable to load live event:", err.message);
        if (isMounted) {
          setActiveEvent(null);
        }
      } finally {
        if (isMounted) setIsLoadingEvent(false);
      }
    }
    fetchEventDetails();
    return () => {
      isMounted = false;
    };
  }, [eventId]);

  // Handle local file selection
  const handleFileSelect = (file) => {
    setProofFile(file);
    const localUrl = URL.createObjectURL(file);
    setProofPreviewUrl(localUrl);
    setErrorMessage("");
    setCurrentStep(2); // Progress to upload proof step
  };

  const handleRemoveFile = () => {
    setProofFile(null);
    setProofPreviewUrl(null);
    setCurrentStep(1);
  };

  const handleOpenConfirmModal = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { returnUrl: `/kanikai${eventId ? `/${eventId}` : ""}` } });
      return;
    }
    setIsModalOpen(true);
  };

  // Submit flow
  const handleConfirmSubmit = async () => {
    if (!activeEvent?.id) {
      setErrorMessage("No active temple event is available for offerings right now.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Build FormData for multipart streaming to Cloudinary or disk
      const formData = new FormData();
      formData.append("eventId", activeEvent.id);
      formData.append("amount", String(amount));

      if (proofFile) {
        formData.append("paymentProof", proofFile);
      } else if (proofPreviewUrl) {
        formData.append("paymentProofUrl", proofPreviewUrl);
      }

      const res = await submitContribution(formData);
      setSubmissionResult(res.data);
      setIsModalOpen(false);
      setCurrentStep(3); // Move to Verification step
    } catch (err) {
      console.error("Submission failed:", err);
      setErrorMessage(
        err.response?.data?.error?.message ||
        err.response?.data?.message ||
        "Failed to submit offering. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen font-body antialiased pb-28">
      {/* Contextual Header */}
      <KanikaiHeader
        title="Kanikai"
        subtitle="Direct Temple UPI Offering"
        backPath="/"
      />

      <main className="px-4 py-4 space-y-5 max-w-md md:max-w-lg mx-auto">
        {/* Step Indicator */}
        <KanikaiStepIndicator currentStep={currentStep} />

        {errorMessage && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-red-600 dark:text-red-400 text-xs font-medium flex items-center gap-2">
            <span>{errorMessage}</span>
          </div>
        )}

        {isLoadingEvent ? (
          <div className="bg-surface-card rounded-2xl border border-border p-8 text-center text-xs text-on-surface-muted">
            Loading temple event details...
          </div>
        ) : !activeEvent ? (
          <div className="bg-surface-card rounded-2xl border border-border p-6 text-center space-y-3">
            <p className="text-sm font-bold text-secondary">
              No active upcoming events open for Kanikai
            </p>
            <p className="text-xs text-on-surface-muted leading-relaxed">
              Ask a temple administrator to publish an upcoming event (with a future expiry date), or check the Events page.
            </p>
            <Link
              to="/events"
              className="inline-block bg-primary hover:bg-[#C85A17] text-white px-5 py-2 rounded-full text-xs font-label font-bold"
            >
              Browse Events
            </Link>
          </div>
        ) : currentStep === 3 ? (
          /* Step 3: Success / Verification View */
          <SubmissionSuccessView
            amount={amount}
            eventName={activeEvent.title}
          />
        ) : (
          /* Steps 1 & 2: Contribution Form */
          <>
            {/* Event Summary */}
            <EventContextCard event={activeEvent} />

            {/* UPI QR Code Card */}
            <TempleUpiQrCard
              vpa={trustInfo.vpa}
              trustName={trustInfo.trustName}
            />

            {/* Amount Selection */}
            <AmountSelector
              amount={amount}
              onChange={setAmount}
              quickAmounts={mockKanikaiData.defaultAmounts}
            />

            {/* Proof Uploader */}
            <PaymentProofUploader
              file={proofFile}
              previewUrl={proofPreviewUrl}
              onFileSelect={handleFileSelect}
              onRemove={handleRemoveFile}
            />
          </>
        )}
      </main>

      {/* Sticky Bottom Dock (Active when not in completed step 3) */}
      {activeEvent && currentStep !== 3 && (
        <StickyBottomDock
          amount={amount}
          onSubmitClick={handleOpenConfirmModal}
          disabled={!proofPreviewUrl}
        />
      )}

      {/* Confirmation Modal (Step 2) */}
      <PaymentConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmSubmit}
        amount={amount}
        eventName={activeEvent?.title || ""}
        beneficiary={trustInfo.trustName}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
