import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema, type InsertLead } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface LeadFormDialogProps {
  children: React.ReactNode;
  type: "demo" | "contact";
}

export function LeadFormDialog({ children, type }: LeadFormDialogProps) {
  const [open, setOpen] = useState(false);
  const createLead = useCreateLead();

  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      email: "",
      name: "",
      company: "",
      type,
    },
  });

  const onSubmit = (data: InsertLead) => {
    createLead.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      },
    });
  };

  const title = type === "demo" ? "Schedule a Demo" : "Contact Sales";
  const desc = type === "demo" 
    ? "See Lyzr in action. Fill out the form below to request a personalized walkthrough."
    : "Get in touch with our enterprise team to discuss your custom requirements.";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-[#F3EFEA] border-[#E3D0C2]">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-[#71514F]">{title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {desc}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Full Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Jane Doe" 
                      {...field} 
                      className="bg-white/50 border-[#E3D0C2] focus:border-[#71514F] focus:ring-[#71514F]/20" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Work Email</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="jane@company.com" 
                      {...field} 
                      className="bg-white/50 border-[#E3D0C2] focus:border-[#71514F] focus:ring-[#71514F]/20"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80">Company</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Acme Corp" 
                      {...field} 
                      value={field.value || ''}
                      className="bg-white/50 border-[#E3D0C2] focus:border-[#71514F] focus:ring-[#71514F]/20"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button 
              type="submit" 
              className="w-full bg-[#71514F] hover:bg-[#5a403e] text-white font-sans transition-all duration-300"
              disabled={createLead.isPending}
            >
              {createLead.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Request"
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
