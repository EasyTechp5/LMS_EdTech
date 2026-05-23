"use client";

import { useState } from "react";
import {
  Award,
  Download,
  ExternalLink,
  GraduationCap,
  Search,
  Shield,
  Zap,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { mockCertificates, COMPANY_NAME } from "@/lib/data";
import { formatDate } from "@/lib/utils";

const userCerts = mockCertificates.filter((c) => c.userId === "u3");

export default function CertificatesPage() {
  const [search, setSearch] = useState("");
  const [selectedCert, setSelectedCert] = useState(userCerts[0] || null);

  const filtered = userCerts.filter(
    (c) =>
      search === "" ||
      c.courseTitle.toLowerCase().includes(search.toLowerCase()) ||
      c.credentialId.toLowerCase().includes(search.toLowerCase())
  );

  const totalCECredits = userCerts.reduce((sum, c) => sum + (c.ceCreditHours || 0), 0);

  return (
    <DashboardLayout role="student" userName="David Chen">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Certificates</h1>
          <p className="text-slate-500 mt-1">
            {userCerts.length} internationally recognized certificates · {totalCECredits} CE credit hours
          </p>
        </div>

        {/* CE Summary */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-5 text-white">
            <Award className="h-6 w-6 mb-2 opacity-80" />
            <p className="text-2xl font-bold">{userCerts.length}</p>
            <p className="text-blue-100 text-sm">Certificates Earned</p>
          </div>
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-5 text-white">
            <Zap className="h-6 w-6 mb-2 opacity-80" />
            <p className="text-2xl font-bold">{totalCECredits}</p>
            <p className="text-teal-100 text-sm">CE Credit Hours</p>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-5 text-white">
            <GraduationCap className="h-6 w-6 mb-2 opacity-80" />
            <p className="text-2xl font-bold">2</p>
            <p className="text-purple-100 text-sm">Active Certifications</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search certificates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl">
                <Award className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                <p className="text-slate-500 text-sm">No certificates found</p>
              </div>
            ) : (
              filtered.map((cert) => (
                <button
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className={`w-full text-left rounded-xl border p-4 transition-all ${
                    selectedCert?.id === cert.id
                      ? "border-blue-500 bg-blue-50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                      <Award className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 line-clamp-2">
                        {cert.courseTitle}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Issued: {formatDate(cert.issueDate)}
                      </p>
                      <div className="flex gap-2 mt-1.5">
                        <Badge variant="success" className="text-xs">Active</Badge>
                        {cert.ceCreditHours && (
                          <Badge variant="info" className="text-xs gap-1">
                            <Zap className="h-3 w-3" /> {cert.ceCreditHours} CE
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Certificate Preview */}
          <div className="lg:col-span-3">
            {selectedCert ? (
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                {/* Certificate card */}
                <div className="border-4 border-blue-600 rounded-xl p-6 mb-5 relative overflow-hidden bg-gradient-to-br from-white to-blue-50">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-100 opacity-30 -mr-10 -mt-10" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-blue-100 opacity-30 -ml-8 -mb-8" />

                  <div className="relative text-center">
                    {/* Header */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                        <Shield className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-lg font-bold text-slate-900">{COMPANY_NAME}</p>
                        <p className="text-xs text-slate-500">Internationally Accredited</p>
                      </div>
                    </div>

                    <div className="w-16 h-0.5 bg-blue-600 mx-auto mb-4" />

                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
                      Certificate of Completion
                    </p>

                    <p className="text-sm text-slate-600 mb-2">This is to certify that</p>

                    <p className="text-2xl font-bold text-slate-900 mb-2">
                      {selectedCert.userName}
                    </p>

                    <p className="text-sm text-slate-600 mb-3">
                      has successfully completed
                    </p>

                    <p className="text-lg font-bold text-blue-700 mb-4 px-4">
                      {selectedCert.courseTitle}
                    </p>

                    <div className="flex items-center justify-center gap-6 text-sm text-slate-600 mb-4">
                      <div className="text-center">
                        <p className="font-bold text-slate-900">{selectedCert.ceCreditHours}</p>
                        <p className="text-xs">CE Credits</p>
                      </div>
                      <div className="h-8 w-px bg-slate-200" />
                      <div className="text-center">
                        <p className="font-bold text-slate-900">{formatDate(selectedCert.issueDate)}</p>
                        <p className="text-xs">Issue Date</p>
                      </div>
                      {selectedCert.expiryDate && (
                        <>
                          <div className="h-8 w-px bg-slate-200" />
                          <div className="text-center">
                            <p className="font-bold text-slate-900">{formatDate(selectedCert.expiryDate)}</p>
                            <p className="text-xs">Expiry Date</p>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="w-16 h-0.5 bg-slate-200 mx-auto mb-3" />

                    <p className="text-xs text-slate-500 mb-1">Credential ID</p>
                    <p className="text-xs font-mono font-bold text-slate-800 bg-slate-100 rounded px-3 py-1.5 inline-block">
                      {selectedCert.credentialId}
                    </p>

                    <p className="text-xs text-slate-400 mt-3">
                      Instructor: {selectedCert.instructorName}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button className="flex-1 gap-2">
                    <Download className="h-4 w-4" /> Download PDF
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2">
                    <ExternalLink className="h-4 w-4" /> Share / Verify
                  </Button>
                </div>

                {/* Verification */}
                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100 flex items-start gap-2">
                  <Shield className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-green-700">
                    This certificate is blockchain-verified and can be validated by employers
                    and regulators using the credential ID above.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
                <Award className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Select a certificate to preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
