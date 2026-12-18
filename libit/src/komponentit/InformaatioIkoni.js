import { OverlayTrigger, Popover } from "react-bootstrap";

export default function InformaatioIkoni({ text, id, icon = "bi-info-circle h6", label = "" }) {
  return (
    <OverlayTrigger
      trigger="click"
      rootClose
      placement="top"
      overlay={
        <Popover id={`popover-${id}`}>
          <Popover.Body>{text}</Popover.Body>
        </Popover>
      }
    >
      <span style={{ cursor: "pointer" }} aria-label={text} role="button" tabIndex={0}>
        <i className={`bi ${icon}`} title={text}></i> {label}
      </span>
    </OverlayTrigger>
  );
}