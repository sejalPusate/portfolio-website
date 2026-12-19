import { useRef } from "react";
import { ArrowUpRight, FileCheck2, X } from "lucide-react";

export default function CredentialView({
  title,
  issuer,
  src,
  children,
  work = false,
  kind = "Certificate preview",
}) {
  const dialog = useRef(null);
  const label = work ? "View Me" : "View";
  return (
    <>
      <button
        type="button"
        className={work ? "proof-link" : undefined}
        aria-haspopup="dialog"
        aria-label={label + " — " + issuer + " · " + title}
        onClick={() => dialog.current.showModal()}
      >
        {work && <FileCheck2 size={17} />}
        {label}
        <ArrowUpRight size={15} />
      </button>
      <dialog
        className="credential-view"
        ref={dialog}
        aria-label={issuer + " · " + title}
        data-lenis-prevent=""
      >
        <div className="proof-heading">
          <div>
            <small>{kind}</small>
            <h4>{title}</h4>
            {issuer}
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        {children}
        {src && (
          <img
            src={src}
            alt={title + " — " + issuer + " · Sejal Pusate"}
            loading="lazy"
          />
        )}
      </dialog>
    </>
  );
}
