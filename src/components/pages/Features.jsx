import {
  Layers,
  Users,
  CheckCircle2,
  ShieldCheck,
  CalendarDays,
  Image as ImageIcon,
  ArrowRight,
  FileText,
  ClipboardCheck,
  UserCog,
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">

          <h1 className="text-4xl font-bold text-gray-900">
            Designed for Real Operational Teams
          </h1>

          <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg">
            IndoTask brings structure, accountability, and verification into
            daily task execution — built for stores, teams, and managers.
          </p>

        </div>


        {/* Feature Blocks */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">


          {/* 1. Task Workflow */}
          <div className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 shadow-xl">

            <div className="flex items-center gap-3 mb-6">

              <div className="rounded-lg bg-blue-100 p-3">
                <Layers className="h-6 w-6 text-blue-600" />
              </div>

              <h3 className="text-xl font-semibold">
                Task-Based Workflow
              </h3>

            </div>

            <div className="flex items-center justify-between text-sm font-medium text-gray-700">

              <span className="rounded-full bg-yellow-100 px-4 py-2">
                Pending
              </span>

              <ArrowRight />

              <span className="rounded-full bg-orange-100 px-4 py-2">
                Verify
              </span>

              <ArrowRight />

              <span className="rounded-full bg-green-100 px-4 py-2">
                Completed
              </span>

            </div>

            <p className="mt-6 text-gray-600">
              Every task follows a clear lifecycle so nothing is missed,
              skipped, or falsely completed.
            </p>

          </div>


          {/* 2. Team Boards */}
          <div className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 shadow-xl">

            <div className="flex items-center gap-3 mb-6">

              <div className="rounded-lg bg-indigo-100 p-3">
                <Users className="h-6 w-6 text-indigo-600" />
              </div>

              <h3 className="text-xl font-semibold">
                Team-Wise Task Boards
              </h3>

            </div>

            <div className="flex gap-4">

              {["Store", "Team A", "Team B"].map((team) => (
                <div
                  key={team}
                  className="flex-1 rounded-xl border bg-slate-50 p-4 text-center"
                >
                  <p className="font-semibold">
                    {team}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Pending · Verify · Done
                  </p>
                </div>
              ))}

            </div>

            <p className="mt-6 text-gray-600">
              Separate boards per team give managers instant visibility into
              performance and bottlenecks.
            </p>

          </div>


          {/* 3. Role Verification */}
          <div className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 shadow-xl">

            <div className="flex items-center gap-3 mb-6">

              <div className="rounded-lg bg-red-100 p-3">
                <ShieldCheck className="h-6 w-6 text-red-600" />
              </div>

              <h3 className="text-xl font-semibold">
                Role-Aware Verification
              </h3>

            </div>

            <div className="flex gap-3">

              <span className="rounded-full bg-red-500 px-4 py-1 text-white text-sm">
                Manager Verify
              </span>

              <span className="rounded-full bg-blue-500 px-4 py-1 text-white text-sm">
                Admin Verify
              </span>

            </div>

            <p className="mt-6 text-gray-600">
              Admins decide who can verify tasks — managers, admins, or both —
              ensuring accountability.
            </p>

          </div>


          {/* 4. Date + Image Proof */}
          <div className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 shadow-xl">

            <div className="flex items-center gap-4 mb-6">

              <div className="rounded-lg bg-green-100 p-3">
                <CalendarDays className="h-6 w-6 text-green-600" />
              </div>

              <div className="rounded-lg bg-purple-100 p-3">
                <ImageIcon className="h-6 w-6 text-purple-600" />
              </div>

              <h3 className="text-xl font-semibold">
                Date & Image Proof Tasks
              </h3>

            </div>

            <div className="flex gap-3 text-sm">

              <span className="rounded-lg border px-3 py-2">
                Today
              </span>

              <span className="rounded-lg border px-3 py-2">
                Tomorrow
              </span>

              <span className="rounded-lg border px-3 py-2">
                Pick Date
              </span>

            </div>

            <p className="mt-6 text-gray-600">
              Assign tasks by date and require image uploads as proof of work
              before approval.
            </p>

          </div>


          {/* 5. SOP Management */}
          <div className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 shadow-xl">

            <div className="flex items-center gap-3 mb-6">

              <div className="rounded-lg bg-purple-100 p-3">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>

              <h3 className="text-xl font-semibold">
                SOP Management
              </h3>

            </div>

            <div className="grid grid-cols-2 gap-4">

              {/* SOP Template */}
              <div className="rounded-xl border bg-purple-50 p-4">

                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />

                  <span className="font-semibold text-gray-800">
                    SOP Templates
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  Create and organize SOP templates and chapters.
                </p>

              </div>


              {/* SOP Questions */}
              <div className="rounded-xl border bg-emerald-50 p-4">

                <div className="flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5 text-emerald-600" />

                  <span className="font-semibold text-gray-800">
                    SOP Questions
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  Add questions for SOP verification and completion.
                </p>

              </div>

            </div>

            <p className="mt-6 text-gray-600">
              Build structured SOPs with templates, chapters, and verification
              questions to keep processes consistent across teams.
            </p>

          </div>


          {/* 6. User Management */}
          <div className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 shadow-xl">

            <div className="flex items-center gap-3 mb-6">

              <div className="rounded-lg bg-indigo-100 p-3">
                <UserCog className="h-6 w-6 text-indigo-600" />
              </div>

              <h3 className="text-xl font-semibold">
                User Management & Permissions
              </h3>

            </div>

            <div className="flex gap-4">

              {/* Admin */}
              <div className="flex-1 rounded-xl border bg-indigo-50 p-4">

                <div className="flex items-center gap-2 mb-3">

                  <ShieldCheck className="h-5 w-5 text-indigo-600" />

                  <span className="font-semibold text-gray-800">
                    Admin
                  </span>

                </div>

                <div className="space-y-2 text-xs text-gray-600">

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    User Management
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    Permissions
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    Task Access
                  </div>

                </div>

              </div>


              {/* User */}
              <div className="flex-1 rounded-xl border bg-slate-50 p-4">

                <div className="flex items-center gap-2 mb-3">

                  <Users className="h-5 w-5 text-slate-600" />

                  <span className="font-semibold text-gray-800">
                    User
                  </span>

                </div>

                <div className="space-y-2 text-xs text-gray-600">

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    Assigned Tasks
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    SOP Access
                  </div>

                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    Limited Access
                  </div>

                </div>

              </div>

            </div>

            <p className="mt-6 text-gray-600">
              Manage users, assign roles, and control permissions so each
              team member gets the right level of access.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}