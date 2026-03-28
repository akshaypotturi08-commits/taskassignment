import { useState } from "react";
import { useTask } from "../context/TaskContext";

function normalizeUrl(url) {
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

export default function TaskProofs({ task, canSubmit = false, memberId = null }) {
  const { state, dispatch } = useTask();
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [savingLink, setSavingLink] = useState(false);
  const [savingFile, setSavingFile] = useState(false);

  function getMemberName(id) {
    return state.members.find(member => member.id === id)?.name || "Unknown user";
  }

  function submitLink(e) {
    e.preventDefault();
    if (!canSubmit || !memberId || !linkUrl.trim()) return;

    setSavingLink(true);

    setTimeout(() => {
      dispatch({
        type: "SUBMIT_PROOF",
        payload: {
          taskId: task.id,
          memberId,
          proof: {
            id: `${Date.now()}-link`,
            type: "link",
            label: linkLabel.trim() || "Work link",
            url: normalizeUrl(linkUrl.trim()),
            submittedBy: memberId,
            submittedAt: new Date().toISOString()
          }
        }
      });

      setLinkLabel("");
      setLinkUrl("");
      setSavingLink(false);
    }, 450);
  }

  function submitFile(e) {
    const file = e.target.files?.[0];
    if (!file || !canSubmit || !memberId) return;

    setSavingFile(true);

    setTimeout(() => {
      dispatch({
        type: "SUBMIT_PROOF",
        payload: {
          taskId: task.id,
          memberId,
          proof: {
            id: `${Date.now()}-file`,
            type: "file",
            label: file.name,
            url: URL.createObjectURL(file),
            submittedBy: memberId,
            submittedAt: new Date().toISOString()
          }
        }
      });
      e.target.value = "";
      setSavingFile(false);
    }, 450);
  }

  const proofs = task.proofs || [];

  return (
    <section className="proof-section">
      <h4>Work Proofs</h4>

      {canSubmit && (
        <div className="proof-submit">
          <form onSubmit={submitLink} className="proof-link-form">
            <input
              type="text"
              placeholder="Link label (optional)"
              value={linkLabel}
              onChange={e => setLinkLabel(e.target.value)}
            />
            <input
              type="url"
              placeholder="https://github.com/... or drive link"
              value={linkUrl}
              onChange={e => setLinkUrl(e.target.value)}
              required
            />
            <button type="submit" disabled={savingLink}>
              {savingLink ? "Submitting link..." : "Submit Link"}
            </button>
          </form>

          <label htmlFor={`proof-file-${task.id}`}>Upload file proof</label>
          <input
            id={`proof-file-${task.id}`}
            type="file"
            onChange={submitFile}
            disabled={savingFile}
          />
          {savingFile && <span className="inline-status">Uploading file...</span>}
        </div>
      )}

      {proofs.length === 0 && <p className="proof-empty">No proofs submitted yet.</p>}

      {proofs.length > 0 && (
        <ul className="proof-list">
          {proofs.map(proof => (
            <li key={proof.id} className="proof-item">
              <a href={proof.url} target="_blank" rel="noreferrer">
                {proof.label}
              </a>
              <span className="proof-meta">
                {proof.type} by {getMemberName(proof.submittedBy)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
