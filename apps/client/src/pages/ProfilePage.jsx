import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import PageWrapper from "@/components/layout/PageWrapper";
import MaterialIcon from "@/components/ui/MaterialIcon";
import {
  ProfileHeaderCard,
  ContributionHistoryList,
  DeleteAccountModal,
  EditProfileModal,
} from "@/features/profile/components";
import { useAuthStore } from "@/store/authStore";
import { getMemberProfile, updateMemberProfile, deleteMemberAccount } from "@/services/memberApi";
import { getMyContributionHistory } from "@/features/kanikai/services/kanikaiApi";

export default function ProfilePage() {
  const { member, token, isAuthenticated, logout, updateMember } = useAuthStore();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [contributions, setContributions] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  // Sync profile & contributions with client-server if authenticated
  useEffect(() => {
    if (!token || !isAuthenticated) return;

    let mounted = true;
    async function loadData() {
      setIsLoadingHistory(true);
      try {
        const [profileRes, historyData] = await Promise.allSettled([
          getMemberProfile(),
          getMyContributionHistory()
        ]);

        if (mounted && profileRes.status === "fulfilled" && profileRes.value?.data) {
          updateMember(profileRes.value.data);
        }

        if (mounted && historyData.status === "fulfilled" && Array.isArray(historyData.value)) {
          setContributions(historyData.value);
        }
      } catch (err) {
        console.info("[ProfilePage] Error fetching remote profile:", err.message);
      } finally {
        if (mounted) setIsLoadingHistory(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, [token, isAuthenticated, updateMember]);

  const handleSaveProfile = async (formData) => {
    setIsSavingProfile(true);
    setProfileError("");
    try {
      const res = await updateMemberProfile(formData);
      if (res?.data) {
        updateMember(res.data);
      }
      setIsEditModalOpen(false);
    } catch (err) {
      setProfileError(
        err.response?.data?.error?.message ||
          err.message ||
          "Failed to update profile."
      );
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      if (token) {
        await deleteMemberAccount();
      }
      logout();
      setIsDeleteModalOpen(false);
    } catch (err) {
      console.error("Account deletion failed:", err);
      logout();
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
    }
  };

  // ── Unauthenticated Guest View ──────────────────────────────
  if (!isAuthenticated || !token || !member) {
    return (
      <PageWrapper>
        <div className="bg-surface-card rounded-2xl border border-border p-6 shadow-sm text-center space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto border border-primary/20">
            <MaterialIcon name="account_circle" className="text-4xl" />
          </div>

          <div className="space-y-1">
            <h2 className="font-headline text-lg font-bold text-secondary">
              Devotee Account
            </h2>
            <p className="text-xs text-on-surface-muted leading-relaxed max-w-xs mx-auto">
              Sign in to manage your profile details, track your Kanikai offerings, and access verified contribution receipts.
            </p>
          </div>

          <div className="pt-2 space-y-2 max-w-xs mx-auto">
            <Link
              to="/login"
              className="w-full bg-primary hover:bg-[#C85A17] text-white py-2.5 px-4 rounded-full font-label text-xs font-bold block shadow-sm transition-colors text-center"
            >
              Sign In to Your Account
            </Link>
            <Link
              to="/register"
              className="w-full bg-surface-muted hover:bg-surface-muted/80 text-secondary border border-border py-2.5 px-4 rounded-full font-label text-xs font-semibold block transition-colors text-center"
            >
              Create New Account
            </Link>
          </div>

          {/* Member Benefits */}
          <div className="pt-4 border-t border-border/60 text-left space-y-2.5">
            <h3 className="font-label text-xs font-bold text-secondary uppercase tracking-wider text-center">
              Member Portal Features
            </h3>
            <div className="space-y-2 text-xs text-on-surface-muted">
              <div className="flex items-start gap-2 bg-surface p-2.5 rounded-xl border border-border">
                <MaterialIcon name="verified_user" className="text-primary text-base shrink-0 mt-0.5" />
                <span className="pt-1">Permanent audit records</span>
              </div>
              <div className="flex items-start gap-2 bg-surface p-2.5 rounded-xl border border-border">
                <MaterialIcon name="receipt_long" className="text-primary text-base shrink-0 mt-0.5" />
                <span className="pt-1">Real-time status updates on UPI Kanikai submissions</span>
              </div>
              <div className="flex items-start gap-2 bg-surface p-2.5 rounded-xl border border-border">
                <MaterialIcon name="notifications_active" className="text-primary text-base shrink-0 mt-0.5" />
                <span className="pt-1">Personalized seva notifications and festival announcements</span>
              </div>
            </div>
          </div>
        </div>
      </PageWrapper>
    );
  }

  // ── Authenticated Member View ──────────────────────────────
  return (
    <PageWrapper>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Member Profile Details & Red Border Indicator */}
        <div className="lg:col-span-5">
          <ProfileHeaderCard
            member={member}
            onEditProfileClick={() => {
              setProfileError("");
              setIsEditModalOpen(true);
            }}
            onDeleteAccountClick={() => setIsDeleteModalOpen(true)}
            onLogoutClick={logout}
          />
        </div>

        {/* Contribution History & Cancelled Event Badges */}
        <div className="lg:col-span-7">
          {isLoadingHistory ? (
            <div className="py-8 text-center text-on-surface-muted space-y-2">
              <MaterialIcon name="progress_activity" className="animate-spin text-2xl text-primary mx-auto" />
              <p className="text-xs">Loading contribution history...</p>
            </div>
          ) : (
            <ContributionHistoryList contributions={contributions} />
          )}
        </div>
      </div>

      {/* Edit Profile & Avatar Upload Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        member={member}
        onSave={handleSaveProfile}
        isSaving={isSavingProfile}
        error={profileError}
      />

      {/* Account Deletion Confirmation Modal */}
      <DeleteAccountModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteAccount}
        isDeleting={isDeleting}
      />
    </PageWrapper>
  );
}
