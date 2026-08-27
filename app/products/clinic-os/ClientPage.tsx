"use client";

import {
  BarChart3,
  CalendarDays,
  MessageCircleMore,
  PhoneCall,
  ReceiptIndianRupee,
  UsersRound,
} from "lucide-react";
import { ProductLandingPage } from "@/components/products/ProductLandingPage";
import { CLINIC_OS_FAQS } from "@/data/productFaqs";

const features = [
  {
    icon: CalendarDays,
    title: "One live appointment book",
    description: "See every chair, doctor and patient in one clear schedule—then book, reschedule or cancel without calendar chaos.",
  },
  {
    icon: MessageCircleMore,
    title: "WhatsApp on autopilot",
    description: "Send confirmations and timely reminders automatically, with simple patient replies that reduce back-and-forth calls.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Billing built into the visit",
    description: "Create tax-ready bills, record payments, issue receipts and keep outstanding balances visible from the same workflow.",
  },
  {
    icon: UsersRound,
    title: "Patient context, always ready",
    description: "Keep the information your team needs close at hand so every interaction feels organised and personal.",
  },
  {
    icon: BarChart3,
    title: "Reports that surface the gaps",
    description: "Understand collections, confirmations and clinic activity without stitching together spreadsheets at the end of the day.",
  },
  {
    icon: PhoneCall,
    title: "Optional AI voice receptionist",
    description: "Answer calls around the clock, handle common questions and book, move or cancel appointments directly in the calendar.",
  },
];

const steps = [
  { label: "Schedule", title: "Capture every appointment", description: "Manage the day from one live calendar, whether the booking starts at the desk or through the voice agent." },
  { label: "Engage", title: "Keep patients in the loop", description: "Automated WhatsApp confirmations and reminders reach patients at the right moment." },
  { label: "Collect", title: "Close the billing loop", description: "Generate the bill, record payment and send the receipt without jumping between tools." },
  { label: "Retain", title: "Bring patients back", description: "Recall and follow-up workflows help your team protect long-term patient relationships." },
];

const screens = [
  {
    image: "/products/clinic-appointments.jpg",
    alt: "Clinic OS appointments dashboard showing clinic schedule, confirmations and collections",
    eyebrow: "The day at a glance",
    title: "A schedule your whole clinic can trust",
    description: "Appointments, confirmation status, chair allocation and daily collection context come together in one operational view.",
  },
  {
    image: "/products/clinic-whatsapp.jpg",
    alt: "Clinic OS WhatsApp automation for patient confirmations and reminders",
    eyebrow: "Patient communication",
    title: "Follow-up that happens without being chased",
    description: "Clinic OS can confirm a booking when it is saved, remind the patient the day before and follow up again on the morning of the visit.",
  },
  {
    image: "/products/clinic-billing.jpg",
    alt: "Clinic OS billing interface with invoice and outstanding balances",
    eyebrow: "From care to collection",
    title: "Billing belongs inside the patient journey",
    description: "Keep services, tax, payment status, receipts and outstanding balances connected to the visit—clear for the front desk and the owner.",
  },
];

export default function ClinicOSPage() {
  return (
    <ProductLandingPage
      theme="clinic"
      productName="Clinic OS"
      eyebrow="Clinic operations, connected"
      headline="Run the clinic."
      accentHeadline="Not the paperwork."
      description="Clinic OS connects appointments, patient communication, billing and follow-up so your team can stay focused on care—not calls, reminders and spreadsheets."
      heroImage="/products/clinic-os-hero.png"
      heroAlt="Clinic OS displayed on a premium tablet and smartphone"
      proofPoints={["One system from appointment to payment", "Always-on patient follow-up", "Optional AI voice agent"]}
      sectionTitle="Every operational gap, brought into one system"
      sectionDescription="Designed for busy clinics that want fewer missed hand-offs, a calmer front desk and a clearer view of the business."
      features={features}
      workflowTitle="One connected journey for every patient"
      workflowDescription="Clinic OS keeps the experience moving from the first booking to the next recall—without leaving critical steps to memory."
      steps={steps}
      screens={screens}
      answerTitle="What is Clinic OS?"
      answerDescription="Clinic OS is a web-based clinic management system that connects appointments, WhatsApp patient communication, billing, receipts, follow-up and operational reporting. It gives the front desk, doctors and clinic owners one dependable workflow from the first booking to payment and recall."
      idealFor={["Dental and medical clinics", "Multi-doctor practices", "Teams replacing calendars and spreadsheets"]}
      outcomes={["Fewer manual follow-ups", "Clearer appointment and billing visibility", "A calmer, more consistent patient journey"]}
      faqs={CLINIC_OS_FAQS}
      ctaTitle="Your clinic should feel this organised every day."
      ctaDescription="See how Clinic OS can fit your doctors, chairs, communication flow and billing process in a focused product walkthrough."
    />
  );
}
