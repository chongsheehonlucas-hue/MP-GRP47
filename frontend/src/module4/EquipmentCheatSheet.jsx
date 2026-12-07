import '../styles/tokens.css'
import './EquipmentCheatSheet.css'

// To add a photo put its path in `photo`, for example '/media/equipment/write-blocker.jpg'.
const tables = [
  {
    title: 'Forensic equipment',
    intro: '',
    rows: [
      {
        photo: '/media/equipment/cheatsheet 4.1/Forensic-Laptop-Image.jpeg',
        credit: '',
        item: 'Forensic laptop (with standard forensic tools installed)',
        what: 'Runs the forensic tools on site, for example to capture data from a running computer (Task 4)',
        before: 'Use only tool versions already validated under your organisation’s policy, as a tool can’t be validated for the first time at the scene*',
        depth: '4.2',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Write-Blocker-Image.jpeg',
        credit: '',
        item: 'Hardware write-blocker',
        what: 'Sits between the evidence storage and the forensic laptop and stops any writes to the evidence, so drives and removable media can be previewed or imaged (Tasks 3, 7)',
        before: 'Test it routinely, so it supports newer devices',
        depth: '4.2',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/USB-License-Dongle.jpeg',
        credit: '',
        item: 'Forensic tool licence dongles',
        what: 'Unlock the licensed forensic software on the laptop, so it can run at the scene*',
        before: '–',
        depth: '4.2',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Hard-Drive-Image.jpeg',
        credit: '',
        item: 'External storage for images and captured data (external hard drives, SD cards)',
        what: 'Hold the forensic images, clones and remote data captured at the scene; the suspect’s own media must never be used (Tasks 4, 6)',
        before: 'Bring enough for images, clones and remote data',
        depth: '4.3',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Caine-Boot-Media-Image.jpeg',
        credit: '',
        item: 'Forensic boot media (bootable CD, DVD or USB)',
        what: 'Starts a computer into its own forensic system, so built-in storage can be imaged without removing it',
        before: '–',
        depth: '4.2',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Disk-Reader-Image.jpeg',
        credit: '',
        item: 'Disc reader that can’t write',
        what: 'Previews CDs and DVDs without writing to them (Task 7)',
        before: '–',
        depth: '4.2',
      },
    ],
  },
  {
    title: 'Tools to disassemble computers and hardware on site',
    intro: '',
    rows: [
      {
        photo: '/media/equipment/cheatsheet 4.1/screwdriver.jpeg',
        credit: '',
        item: 'Screwdrivers (flat, star, hexagonal and model-specific, e.g. for HP or Apple)',
        what: 'Open the computer case to find the hard drives (Task 5)',
        before: 'Many laptops need special tools, and you should know the model’s disassembly procedure',
        depth: '–',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Pliers.jpeg',
        credit: '',
        item: 'Pliers (standard and pointed)',
        what: 'Grip and remove small parts while taking a computer apart*',
        before: '–',
        depth: '–',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Clamps.jpeg',
        credit: '',
        item: 'Clamps for cutting cables',
        what: 'Cut cables where needed',
        before: '–',
        depth: '–',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/tweezers.jpeg',
        credit: '',
        item: 'Small tweezers',
        what: 'Pick up tiny screws and small parts*',
        before: '–',
        depth: '–',
      },
    ],
  },
  {
    title: 'Exhibit documentation',
    intro: 'Six items of equipment are needed for recording the scene and every item seized, all taught in depth in topic 4.5. Where possible, one person, the evidence custodian, looks after all of this at the scene.',
    rows: [
      {
        photo: '/media/equipment/cheatsheet 4.1/Camera-Image.jpeg',
        credit: '',
        item: 'Photo or video camera',
        what: 'Records the scene, each device and how it’s connected, and screen contents with the date, time and time zone shown (Task 2)',
        before: '–',
        depth: '4.5',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Notebook-Image.jpeg',
        credit: '',
        item: 'Hard-bound notebook',
        what: 'Records every action taken, who did it, where and when, and device serial numbers that may not appear in the image* (Tasks 2, 7)',
        before: '–',
        depth: '4.5',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Chain-of-Custody-Image.jpeg',
        credit: '',
        item: 'Chain-of-custody forms',
        what: 'Record where each item goes next and who is responsible for it during transfers, starting from the seizure',
        before: '–',
        depth: '4.5',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Permanent-Markers-Image.jpeg',
        credit: '',
        item: 'Permanent markers',
        what: 'Mark discs directly, because sticky labels shouldn’t go on them (Task 9)',
        before: '–',
        depth: '4.5',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Labels-Image.jpeg',
        credit: '',
        item: 'Labels for parts of the equipment and power supplies',
        what: 'Label each drive, part and power supply, so it can be matched to its device later',
        before: '–',
        depth: '4.5',
      },
      {
        photo: '/media/equipment/cheatsheet 4.1/Evidence-Tags-Image.jpg',
        credit: '',
        item: 'Evidence tags',
        what: 'Uniquely identify each item seized (Task 9)',
        before: '–',
        depth: '4.5',
      },
    ],
  },
]

// Picture icon (Lucide style) for an empty photo slot.
// aria-hidden: it's decoration only, so screen readers skip it.
function PictureIcon() {
  return (
    <svg
      className="Module_4-cheat-photo-icon"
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
  )
}

function EquipmentCheatSheet() {
  return (
    // Outer box: the "container" the narrow layout measures (see the CSS)
    <div className="Module_4-cheat">
      <div className="Module_4-cheat-inner">
        <div className="Module_4-cheat-header">
          <h2 className="Module_4-cheat-heading">Forensic Equipment Checklist</h2>
          <p className="Module_4-cheat-intro">
            A cheat sheet of the equipment needed at the scene. Each item is taught in depth later in the module.
          </p>
        </div>

        {tables.map((table, tableIndex) => {
          // The table uses this id to take its name from the title above it
          const titleId = 'Module_4-cheat-title-' + (tableIndex + 1)

          return (
            <div key={table.title} className="Module_4-cheat-card">
              <div className="Module_4-cheat-card-top">
                <h3 id={titleId} className="Module_4-cheat-card-title">
                  {table.title}
                </h3>
                {table.intro !== '' && <p className="Module_4-cheat-card-intro">{table.intro}</p>}
              </div>

              <table className="Module_4-cheat-table" aria-labelledby={titleId}>
                {/* Column widths (set in the CSS) */}
                <colgroup>
                  <col className="Module_4-cheat-col-photo" />
                  <col className="Module_4-cheat-col-item" />
                  <col className="Module_4-cheat-col-what" />
                  <col className="Module_4-cheat-col-before" />
                  <col className="Module_4-cheat-col-depth" />
                </colgroup>

                <thead>
                  <tr>
                    <th scope="col">Photo</th>
                    <th scope="col">Item</th>
                    <th scope="col">What it’s for at the scene</th>
                    <th scope="col">Before you pack</th>
                    <th scope="col">In depth</th>
                  </tr>
                </thead>

                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row.item} className="Module_4-cheat-row">
                      <td className="Module_4-cheat-photo-cell">
                        {row.photo !== '' ? (
                          <div className="Module_4-cheat-photo">
                            <img className="Module_4-cheat-photo-img" src={row.photo} alt="" />
                          </div>
                        ) : (
                          <div className="Module_4-cheat-photo Module_4-cheat-photo-empty">
                            <PictureIcon />
                          </div>
                        )}
                        {row.credit !== '' && (
                          <span className="Module_4-cheat-credit Module_4-cheat-credit-wide">{row.credit}</span>
                        )}
                      </td>

                      {/* scope="row": the item name is the label for this row */}
                      <th scope="row" className="Module_4-cheat-item">
                        {row.item}
                      </th>

                      {/* The small labels inside the cells only show on narrow screens,
                          where the header row is hidden */}
                      <td className="Module_4-cheat-text-cell Module_4-cheat-what">
                        <span className="Module_4-cheat-cell-label">What it’s for at the scene</span>
                        {row.what}
                      </td>

                      <td className="Module_4-cheat-text-cell Module_4-cheat-before">
                        <span className="Module_4-cheat-cell-label">Before you pack</span>
                        {row.before}
                      </td>

                      <td className="Module_4-cheat-text-cell Module_4-cheat-depth">
                        <span className="Module_4-cheat-depth-group">
                          <span className="Module_4-cheat-cell-label">In depth</span>
                          {row.depth === '–' ? (
                            row.depth
                          ) : (
                            <span className="Module_4-cheat-tag">{row.depth}</span>
                          )}
                        </span>
                        {/* The credit again, shown here only on narrow screens */}
                        {row.credit !== '' && (
                          <span className="Module_4-cheat-credit Module_4-cheat-credit-narrow">{row.credit}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default EquipmentCheatSheet
