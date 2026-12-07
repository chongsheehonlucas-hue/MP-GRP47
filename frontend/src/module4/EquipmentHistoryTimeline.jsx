import './EquipmentHistoryTimeline.css'

const milestones = [
  {
    year: '1971',
    text: 'First Floppy disk released, measured 8 Inches. It made data portable, cheap, and easy to share. floppy disk drives became a standard built-in feature in almost every personal computer from the late 1970s through the early 2000s',
    image: '/media/equipment/timeline/1971-Floppy_Disk.jpg'
  },
  {
    year: '~1980s',
    text: 'Law enforcement began collecting devices like computers and floppy disks but lacked formal procedures',
    image: '/media/equipment/timeline/1980-Computer.png',
  },
  {
    year: '1984',
    text: 'FBI established the Computer Analysis and Response Team (CART). One of the first in Tackling cyber crime',
    image: '/media/equipment/timeline/1984-FBI Photo.jpg',
  },
  {
    year: '~1990s',
    text: 'Investigators began building imaging tools to copy drives safel. Tools such as SafeBack & IMDUMP are created',
    image: '/media/equipment/timeline/1990 - Safeback.jpeg',
  },
  {
    year: 'Late 1990s',
    text: 'As need for cyber forensic rises, full featured forensic analysis tool such as EnCase (1998) and FTK (Forensic Toolkit) were created',
    image: '/media/equipment/timeline/Late 1990s - FTK.jpeg',
  },
  {
    year: '2000s',
    text: 'Tool such as The Sleuth Kit (TSK) & Autopsy were created, for better analysing disk images and file systems, and storage device.',
    image: '/media/equipment/timeline/2000s - Autopsy.jpeg',
  },
]

// Down-arrow icon (Lucide style). Used twice, so it's written once here.
// aria-hidden: it's decoration only, so screen readers skip it.
function ArrowDownIcon() {
  return (
    <svg
      className="Module_4-timeline-arrow"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  )
}

function EquipmentHistoryTimeline() {
  return (
    <div className="Module_4-timeline">
      {/* 1. Heading block */}
      <div className="Module_4-timeline-header">
        <p className="Module_4-timeline-label">TIMELINE</p>
        <h2 className="Module_4-timeline-heading">THE EVOLUTION OF FORENSIC TOOL</h2>
        <div className="Module_4-timeline-bar" />
      </div>

      {/* 2. Hook card */}
      <div className="Module_4-timeline-hook">
        <p className="Module_4-timeline-hook-intro">
          Imagine investigating a computer crime in the 1980s...
        </p>
        <p className="Module_4-timeline-hook-question">
          How would you preserve digital evidence when forensic tools and procedures barely existed?
        </p>
        <hr className="Module_4-timeline-hook-divider" />
        <p className="Module_4-timeline-hook-note">
          No modern forensic imaging tools. No sophisticated analysis software. Just investigators trying to understand what was stored inside a computer.
        </p>
      </div>

      {/* 3. Paragraphs 4 to 6 */}
      <div className="Module_4-timeline-intro">
        <p className="Module_4-timeline-intro-text">
          Digital forensics did not develop overnight. As computers became increasingly relevant to criminal investigations, investigators faced new challenges in collecting, preserving and examining digital evidence.
        </p>
        <p className="Module_4-timeline-intro-text">
          Over the decades, forensic tools and techniques evolved to address these challenges.
        </p>
        <p className="Module_4-timeline-intro-text Module_4-timeline-leadin">
          <ArrowDownIcon />
          Let's explore the key milestones that shaped the evolution of digital forensic tools.
        </p>
      </div>

      {/* 4. The timeline: a vertical line with one card per milestone */}
      <div className="Module_4-timeline-track">
        <ol className="Module_4-timeline-list">
          {milestones.map((milestone) => (
            <li key={milestone.year} className="Module_4-timeline-card">
              {milestone.image ? (
                <div className="Module_4-timeline-image">
                  <img className="Module_4-timeline-image-img" src={milestone.image} alt="" />
                </div>
              ) : (
                <div className="Module_4-timeline-image Module_4-timeline-image-empty">
                  <svg
                    className="Module_4-timeline-image-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                </div>
              )}

              <div className="Module_4-timeline-content">
                <span className="Module_4-timeline-year">{milestone.year}</span>
                <p className="Module_4-timeline-text">{milestone.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* 5. Decorative end shape (not a real button) */}
      <div className="Module_4-timeline-end">
        <ArrowDownIcon />
      </div>
    </div>
  )
}

export default EquipmentHistoryTimeline
