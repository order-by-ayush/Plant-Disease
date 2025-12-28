"use client";

import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter, ArrowRight, Heart, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

function PrivacyPolicyDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-white hover:text-white/80">Privacy Policy</button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline">Privacy Policy – AYUVAN</DialogTitle>
          <p className="text-sm text-muted-foreground">Last Updated: 1 January 2026</p>
        </DialogHeader>
        <ScrollArea className="h-[70vh] pr-6">
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p><strong>AYUVAN AI</strong> (“Company”, “We”, “Us”, “Our”) is committed to respecting user privacy and safeguarding personal data. This Privacy Policy explains how we collect, use, process, store, and protect information when you access or use our AI-powered plant disease detection platform, website, tools, and related services (“Services”).</p>
              <p>This Policy is framed in accordance with the <strong>Digital Personal Data Protection Act, 2023 (India)</strong>, the <strong>Information Technology Act, 2000</strong>, and other applicable laws.</p>
              <p>By accessing or using AYUVAN, you acknowledge that you have read, understood, and agreed to this Privacy Policy.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">1. Scope & Applicability</h2>
              <p>This Privacy Policy applies to:</p>
              <ul>
                <li>Visitors accessing the AYUVAN website</li>
                <li>Users uploading plant or leaf images for disease detection</li>
                <li>Users viewing AI-generated diagnoses, confidence scores, or remedies</li>
                <li>Individuals interacting with educational content such as the Disease Library or Articles</li>
              </ul>
              <p>This Policy does <strong>not</strong> apply to:</p>
              <ul>
                <li>Third-party websites or services linked from AYUVAN</li>
                <li>Data processed entirely outside our operational control</li>
              </ul>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">2. Legal Basis for Processing</h2>
              <p>We process data based on:</p>
              <ul>
                <li>User consent</li>
                <li>Performance of services requested by the user</li>
                <li>Compliance with legal and regulatory obligations</li>
                <li>Legitimate purposes such as platform security, misuse prevention, and system monitoring</li>
                <li>Research and improvement of AI models using anonymized or non-identifiable data</li>
              </ul>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">3. Data We Collect</h2>
              <h3 className="text-lg font-semibold mt-2">3.1 Data Provided by Users</h3>
              <ul>
                <li>Uploaded plant or leaf images submitted for analysis</li>
                <li>Feedback, queries, or support communications</li>
                <li>Contact details (such as email), if voluntarily provided</li>
              </ul>
              <h3 className="text-lg font-semibold mt-2">3.2 Automatically Collected Data</h3>
              <ul>
                <li>IP address</li>
                <li>Device, browser, and operating system information</li>
                <li>Access timestamps and usage logs</li>
                <li>Non-identifying analytical and performance data</li>
              </ul>
              <h3 className="text-lg font-semibold mt-2">3.3 Sensitive Personal Data</h3>
              <p>AYUVAN does <strong>not</strong> intentionally collect sensitive personal data.</p>
              <p>Users are advised <strong>not to upload</strong> images containing personal identifiers, confidential material, or any content they do not have lawful rights to use.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">4. Purpose of Data Processing</h2>
              <p>Data is processed strictly for:</p>
              <ul>
                <li>AI-based plant disease detection and health assessment</li>
                <li>Generating diagnosis results and confidence scores</li>
                <li>Providing preventive and remedial suggestions</li>
                <li>Improving AI accuracy, reliability, and system performance</li>
                <li>Ensuring platform security and preventing misuse</li>
                <li>Meeting legal and regulatory requirements</li>
              </ul>
              <p>AYUVAN <strong>does not sell, rent, or trade personal data</strong>.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">5. Privacy-First Image Processing</h2>
              <p>AYUVAN follows a <strong>privacy-by-design</strong> approach:</p>
              <ul>
                <li>Uploaded images are processed only for disease detection</li>
                <li>Images are not used for identification or profiling</li>
                <li>No facial recognition, biometric analysis, or personal inference is performed</li>
                <li>Uploaded images are deleted automatically after processing or within a limited retention window</li>
                <li>Detection results are not publicly shared</li>
              </ul>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">6. User Consent</h2>
              <p>Consent is obtained through:</p>
              <ul>
                <li>Voluntary upload of plant images</li>
                <li>Acceptance of this Privacy Policy</li>
                <li>Continued use of the Services</li>
              </ul>
              <p>Users may withdraw consent at any time by contacting us (see Section 17).</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">7. Data Sharing & Disclosure</h2>
              <p>Data may be shared only under limited circumstances:</p>
              <h3 className="text-lg font-semibold mt-2">7.1 Service Providers</h3>
              <ul>
                <li>Secure hosting and cloud infrastructure</li>
                <li>System performance and security monitoring tools</li>
              </ul>
              <h3 className="text-lg font-semibold mt-2">7.2 Legal Requirements</h3>
              <p>Data may be disclosed if required by:</p>
              <ul>
                <li>Law enforcement agencies</li>
                <li>Court orders or government authorities</li>
              </ul>
              <p>AYUVAN does <strong>not</strong> share data with advertisers or marketing entities.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">8. Cross-Border Data Transfers</h2>
              <p>If data is transferred outside India:</p>
              <ul>
                <li>Transfers comply with DPDP Act requirements</li>
                <li>Adequate contractual and technical safeguards are applied</li>
                <li>Transfers are limited to permitted jurisdictions only</li>
              </ul>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">9. Data Storage & Retention</h2>
              <ul>
                <li>Data is stored using secure and encrypted systems</li>
                <li>Uploaded images are deleted automatically after analysis</li>
                <li>Data retention occurs only for operational, legal, or security purposes</li>
                <li>Upon withdrawal of consent, data is deleted or anonymized unless legally required</li>
              </ul>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">10. User Rights (Data Principal Rights)</h2>
              <p>Users have the right to:</p>
              <ul>
                <li>Access personal data</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion or erasure</li>
                <li>Withdraw consent</li>
                <li>Request data portability (where applicable)</li>
                <li>Nominate a representative for data rights</li>
              </ul>
              <p>Requests may be made using the contact details in Section 17.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">11. Children’s Privacy</h2>
              <p>AYUVAN is <strong>not intended for individuals under 18 years of age</strong>.</p>
              <p>We do not knowingly collect or process children’s personal data.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">12. Cookies & Analytics</h2>
              <p>AYUVAN uses limited cookies for:</p>
              <ul>
                <li>Session management</li>
                <li>Basic analytics</li>
                <li>Performance optimization</li>
              </ul>
              <p>Disabling cookies may affect certain features of the platform.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">13. Security Measures</h2>
              <p>We implement reasonable and industry-standard security practices, including:</p>
              <ul>
                <li>Encryption in transit and at rest</li>
                <li>Secure access controls</li>
                <li>AI-safe processing pipelines</li>
                <li>Periodic security reviews</li>
                <li>Secure development practices</li>
              </ul>
              <p>Despite these measures, no system can guarantee absolute security.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">14. AI Output Disclaimer</h2>
              <p>AI-generated results provided by AYUVAN:</p>
              <ul>
                <li>Are probabilistic and informational in nature</li>
                <li>Do not guarantee absolute accuracy</li>
                <li>Must not be treated as professional agricultural or scientific advice</li>
              </ul>
              <p>Users are responsible for verifying outputs before taking farming or commercial decisions.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">15. Limitation of Liability & Disclaimer</h2>
              <p>To the maximum extent permitted by law, <strong>AYUVAN</strong>, including its creator, developers, contributors, maintainers, AI models, datasets, and associated parties, shall not be held liable for any loss, damage, or consequence arising from:</p>
              <ul>
                <li>Use or misuse of the platform or its outputs</li>
                <li>Reliance on AI-generated diagnoses or recommendations</li>
                <li>Inaccurate, incomplete, or delayed results</li>
                <li>Crop loss, financial loss, or productivity impact</li>
                <li>User-uploaded content without lawful consent or authority</li>
                <li>Third-party services, infrastructure failures, or network issues</li>
              </ul>
              <p>All services are provided <strong>“AS IS” and “AS AVAILABLE”</strong>, without warranties of any kind.</p>
              <p>Final responsibility for interpretation and usage rests solely with the user.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">16. Policy Changes Without Prior Notice</h2>
              <p>AYUVAN reserves the right to modify or update this Privacy Policy at any time without prior notice.</p>
              <p>Changes become effective immediately upon publication. Continued use of the Services constitutes acceptance of the updated Policy.</p>
              <p>Users are responsible for reviewing this Policy periodically.</p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">17. Contact Information (Privacy & Data Requests)</h2>
              <p>For privacy-related queries, corrections, or deletion requests:</p>
              <p>📧 <a href="mailto:aayushxidsu.11am@gmail.com">aayushxidsu.11am@gmail.com</a></p>
              <hr className="my-4"/>
              <h2 className="text-xl font-bold">18. Governing Law & Jurisdiction</h2>
              <p>This Privacy Policy is governed by:</p>
              <ul>
                <li>Digital Personal Data Protection Act, 2023</li>
                <li>Information Technology Act, 2000</li>
                <li>Applicable laws of India</li>
              </ul>
              <p><strong>Jurisdiction:</strong> Odisha, India</p>
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}


export function Footer() {
  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: <Linkedin className="h-5 w-5" /> },
    { name: "Instagram", href: "#", icon: <Instagram className="h-5 w-5" /> },
    { name: "Twitter", href: "#", icon: <Twitter className="h-5 w-5" /> },
    { name: "GitHub", href: "#", icon: <Github className="h-5 w-5" /> },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 pt-16 pb-8 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About Section */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <h3 className="font-headline text-3xl font-extrabold tracking-tight text-white">AYUVAN</h3>
            <div className="flex items-center gap-2 text-sm text-white/90">
                Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> by aayush_xid_su
            </div>
            <p className="text-sm text-primary-foreground/90">
              Experience an intelligent farming platform that seamlessly uses AI to detect plant diseases from leaf images, diagnose health issues early, and recommend effective remedies — all powered by trained datasets for smarter, sustainable agriculture.
            </p>
            <p className="text-xs text-primary-foreground/90 pt-4">
              © 2024 AYUVAN. All rights reserved
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-sm text-white/90">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><PrivacyPolicyDialog /></li>
              <li><Link href="#" className="text-white hover:text-white/80">Terms of Service</Link></li>
              <li><Link href="/#contact" className="text-white hover:text-white/80">Contact</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-sm text-white/90">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-white hover:text-white/80">Our Story</Link></li>
              <li><Link href="#" className="text-white hover:text-white/80">Partnership</Link></li>
              <li><Link href="#" className="text-white hover:text-white/80">Sponsorship</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-sm text-white/90">Contact</h4>
            <ul className="space-y-2 text-sm text-white">
              <li><a href="mailto:aayushxidsu.11am@gmail.com" className="hover:text-white/80">aayushxidsu.11am@gmail.com</a></li>
              <li>+91 7894038559</li>
              <li>Nuapada, ODISHA</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white">
                    <Link href="#" className="hover:text-white/80">DPA</Link>
                    <Link href="#" className="hover:text-white/80">T&C</Link>
                    <Link href="#" className="hover:text-white/80">IMPRINT</Link>
                    <Link href="#" className="hover:text-white/80">DATA PRIVACY</Link>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                    {socialLinks.map(link => (
                        <Link href={link.href} key={link.name} className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:text-white/80">
                            {link.name} <ArrowRight className="h-4 w-4"/>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}

    