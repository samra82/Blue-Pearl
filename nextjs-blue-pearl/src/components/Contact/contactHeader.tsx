"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function ContactHeader() {
  return (
    <header className="w-full">
      {/* Hero / Page Header Section */}
      <div
        className="relative h-60 w-full bg-cover bg-center flex flex-col items-center justify-center text-white"
        style={{ backgroundImage: "url('/header-bg.jpg')" }} 
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 text-center space-y-3">
          <h1 className="text-4xl font-bold">Contact Us</h1>

          {/* shadcn/ui Breadcrumb */}
          <Breadcrumb>
            <BreadcrumbList className="flex items-center justify-center text-sm">
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Contact Us</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
    </header>
  );
}
