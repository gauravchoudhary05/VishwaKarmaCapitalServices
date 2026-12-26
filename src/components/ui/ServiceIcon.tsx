interface ServiceIconProps {
  readonly serviceId: string;
  readonly className?: string;
}

export function ServiceIcon({
  serviceId,
  className = "h-4 w-4 shrink-0",
}: ServiceIconProps) {
  switch (serviceId) {
    case "life-insurance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M10 17.5s-6.5-3.6-6.5-8.7a3.8 3.8 0 0 1 6.5-2.6 3.8 3.8 0 0 1 6.5 2.6c0 5.1-6.5 8.7-6.5 8.7Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "health-insurance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M10 2.5 4 5v4.8c0 4 2.6 6.8 6 7.7 3.4-.9 6-3.7 6-7.7V5l-6-2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M10 7.2v5.6M7.2 10h5.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "medical-insurance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <rect
            x="3"
            y="4.5"
            width="14"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 10.5h2.2l1.4-2.8 1.8 5.2 1.4-2.4h2.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vehicle-insurance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M3.5 11.5 5 6.8c.2-.8.9-1.3 1.7-1.3h6.6c.8 0 1.5.5 1.7 1.3l1.5 4.7v4h-1.8v-1.3H5.3v1.3H3.5v-4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="6.5" cy="11.2" r="0.9" fill="currentColor" />
          <circle cx="13.5" cy="11.2" r="0.9" fill="currentColor" />
        </svg>
      );
    case "flight-insurance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M17 10.2 12 10l-4.2 6.5-1.4-.4 1.8-6.1-3.5-.2-1.4 1.8-1-.3.8-2.3-.8-2.3 1-.3 1.4 1.8 3.5-.2-1.8-6.1 1.4-.4L12 8.4l5-.2a1 1 0 0 1 0 2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "term-plan-insurance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M10 3v1.2M3.2 10.2a6.8 6.8 0 0 1 13.6 0H3.2ZM10 10.2v4.6a1.9 1.9 0 0 1-3.8 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "new-car-finance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="1.8" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M3.6 8.5h4.8M11.6 8.5h4.8M10 11.8v4.9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "used-car-finance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M4 11.5 5.3 7.2c.2-.7.9-1.2 1.6-1.2h6.2c.7 0 1.4.5 1.6 1.2l1.3 4.3v3.8h-1.6v-1.1H5.6v1.1H4v-3.8Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="m8 3.2 1.3 1.3 2.7-2.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "refinance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M15.8 7.6A6.5 6.5 0 0 0 4.8 6M4.2 12.4A6.5 6.5 0 0 0 15.2 14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M16 4v3.8h-3.8M4 16v-3.8h3.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "home-loan":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M3 9.5 10 3.5l7 6v7.2H3V9.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 16.7v-4.5h3.6v4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "property-loan":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <rect
            x="3"
            y="4"
            width="8.5"
            height="12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 9.5H17v7h-5.5M6 7.5h2.5M6 10.5h2.5M6 13.5h2.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "business-loan":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <rect
            x="3"
            y="6"
            width="14"
            height="10.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7.5 6V4.2c0-.4.3-.7.7-.7h3.6c.4 0 .7.3.7.7V6M3 10.5h14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "personal-loan":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4.2 16.5a5.8 5.8 0 0 1 11.6 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "commercial-property-finance":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <path
            d="M3 17h14M4.5 17V5.5L10 3l5.5 2.5V17M8 8.5v2M12 8.5v2M8 13v4M12 13v4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
          <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
