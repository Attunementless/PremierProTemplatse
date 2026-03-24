import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  AlertTriangle,
} from "lucide-react";

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-base [&>svg~*]:pl-7 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:translate-y-0.5",
  {
    variants: {
      variant: {
        default:
          "border-border bg-background text-foreground [&>svg]:text-foreground",
        destructive:
          "border-destructive bg-destructive/10 text-destructive [&>svg]:text-destructive",
        success:
          "border-success bg-success/10 text-success [&>svg]:text-success",
        info: "border-info bg-info/10 text-info [&>svg]:text-info",
        warning:
          "border-warning bg-warning/10 text-warning [&>svg]:text-warning",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
);
Alert.displayName = "Alert";

interface AlertTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className, ...props }, ref) => (
    <h5
      ref={ref}
      className={cn("mb-1 font-semibold leading-tight", className)}
      {...props}
    />
  )
);
AlertTitle.displayName = "AlertTitle";

interface AlertDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  AlertDescriptionProps
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm", className)} {...props} />
));
AlertDescription.displayName = "AlertDescription";

// Preset alerts
const InfoAlert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <Alert ref={ref} variant="info" className={className} {...props}>
      <Info className="h-4 w-4" />
    </Alert>
  )
);
InfoAlert.displayName = "InfoAlert";

const SuccessAlert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <Alert ref={ref} variant="success" className={className} {...props}>
      <CheckCircle2 className="h-4 w-4" />
    </Alert>
  )
);
SuccessAlert.displayName = "SuccessAlert";

const WarningAlert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <Alert ref={ref} variant="warning" className={className} {...props}>
      <AlertTriangle className="h-4 w-4" />
    </Alert>
  )
);
WarningAlert.displayName = "WarningAlert";

const ErrorAlert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, ...props }, ref) => (
    <Alert ref={ref} variant="destructive" className={className} {...props}>
      <AlertCircle className="h-4 w-4" />
    </Alert>
  )
);
ErrorAlert.displayName = "ErrorAlert";

export {
  Alert,
  AlertTitle,
  AlertDescription,
  alertVariants,
  InfoAlert,
  SuccessAlert,
  WarningAlert,
  ErrorAlert,
};
