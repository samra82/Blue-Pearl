"use client";

import { useState, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

export default function ContactForm() {
  const { register, handleSubmit, reset } = useForm<FormValues>({
    mode: "onSubmit",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        setSuccess(true);
        reset();
      } else {
        alert(result.error || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  return (
    <div className="w-full flex justify-center relative">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5 bg-[#F5F5F5] p-8 shadow-lg rounded-2xl w-full max-w-md"
      >
        <Input
          {...register("name", { required: "Full Name is required" })}
          placeholder="Full Name"
          className="bg-white text-black h-12 shadow-md rounded-md 
             border border-gray-300 
             focus:border-[#00E6E6] focus:outline-none focus:ring-0 
             transition"
        />

        <Input
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
          })}
          type="email"
          placeholder="Email"
          className="bg-white text-black h-12 shadow-md rounded-md border border-gray-300 
             focus:border-[#00E6E6] focus:ring-0 focus:outline-none transition"
        />

        <Textarea
          {...register("message", { required: "Message is required" })}
          placeholder="Message"
          className="bg-white text-black h-32 shadow-md rounded-md border border-gray-300 
             focus:border-[00E6E6] focus:ring-0 focus:outline-none transition resize-none"
        />
        <Button
          type="submit"
          className="px-6 sm:px-10 py-3 sm:py-6 bg-[#00E6E6] text-black rounded-md shadow-xl font-semibold hover:scale-105 transition duration-300 hover:bg-[#00FFFF]"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </form>

      {success && (
        <div className="absolute max-w-sm bg-green-100 text-green-800 rounded-lg shadow-md p-4 text-center animate-fadeIn">
          🎉 Message sent successfully! We&apos;ll get back to you soon.
        </div>
      )}
    </div>
  );
}
