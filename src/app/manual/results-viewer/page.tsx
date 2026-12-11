'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import {
  Eye,
  FileText,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Settings,
  Palette,
  Move,
  Terminal,
  Monitor,
  Ruler,
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ManualNavigation from '@/components/ManualNavigation';
import Link from 'next/link';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  id?: string;
}

const Section = ({ title, children, icon, id }: SectionProps) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="mb-16 scroll-mt-24"
    >
      <div className="flex items-center gap-4 mb-8">
        {icon && <div className="text-soton-blue">{icon}</div>}
        <h2 className="text-4xl font-bold text-gray-900">{title}</h2>
      </div>
      {children}
    </motion.section>
  );
};

interface YamlDropdownProps {
  title?: string;
  code: string;
  defaultOpen?: boolean;
}

const YamlDropdown = ({ title = "YAML Reference", code, defaultOpen = false }: YamlDropdownProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden mt-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-gray-500" />
          <span className="text-sm font-medium text-gray-700">{title}</span>
        </div>
        {isOpen ? (
          <ChevronDown size={16} className="text-gray-500" />
        ) : (
          <ChevronRight size={16} className="text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="border-t border-gray-200">
          <div className="bg-gray-900 p-4 overflow-x-auto">
            <code className="text-green-400 font-mono text-sm whitespace-pre-wrap">
              {code}
            </code>
          </div>
        </div>
      )}
    </div>
  );
};

interface FeatureListProps {
  items: string[];
}

const FeatureList = ({ items }: FeatureListProps) => (
  <ul className="space-y-3 mb-6">
    {items.map((item, index) => (
      <li key={index} className="flex items-start gap-3">
        <CheckCircle className="text-soton-gold mt-1 flex-shrink-0" size={20} />
        <span className="text-gray-700 leading-relaxed text-lg">{item}</span>
      </li>
    ))}
  </ul>
);

export default function ResultsViewerPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ManualNavigation />

      <div className="pt-8 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Results <span className="text-soton-gold">Viewer</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Visualise PIV vector fields with interactive controls. The Results Viewer is the central
              hub for inspecting data, applying transforms, merging cameras, and computing statistics.
            </p>
          </motion.div>

          {/* Overview */}
          <Section title="Overview" icon={<Eye size={32} />} id="overview">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The Results Viewer displays colour-mapped vector fields from any data source. It is a GUI-only
              feature -- there is no CLI equivalent for interactive viewing.
            </p>

            <FeatureList items={[
              "Frame-by-frame navigation with slider, arrow buttons, and Play/Pause animation",
              "Adjustable colormaps and colour limits (manual or auto-calculated)",
              "Hover data display: coordinates plus velocity at cursor position",
              "Axis limits, coordinate offsets, and custom plot titles",
              "One-click image download and clipboard copy",
              "Access to Transforms, Merging, and Statistics panels from the viewer",
            ]} />
          </Section>

          {/* Data Types */}
          <Section title="Data Types" icon={<Settings size={32} />} id="data-types">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The data source selector determines which vector files are loaded and which post-processing
              operations are available.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Data Source</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">View</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Transforms</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Merge</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Statistics</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { source: "Calibrated Instantaneous", view: true, transform: true, merge: true, stats: true },
                    { source: "Calibrated Ensemble", view: true, transform: true, merge: true, stats: false },
                    { source: "Uncalibrated Instantaneous", view: true, transform: false, merge: false, stats: true },
                    { source: "Uncalibrated Ensemble", view: true, transform: false, merge: false, stats: false },
                    { source: "Merged Instantaneous", view: true, transform: true, merge: false, stats: true },
                    { source: "Merged Ensemble", view: true, transform: true, merge: false, stats: false },
                    { source: "Stereo Instantaneous", view: true, transform: false, merge: false, stats: true },
                    { source: "Stereo Ensemble", view: true, transform: false, merge: false, stats: false },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">{row.source}</td>
                      {[row.view, row.transform, row.merge, row.stats].map((val, i) => (
                        <td key={i} className="px-4 py-3 text-center">
                          {val ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600">
                              <CheckCircle size={14} />
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="text-yellow-600" size={20} />
                  <h4 className="text-lg font-semibold text-yellow-800">Uncalibrated Data</h4>
                </div>
                <p className="text-yellow-700 text-sm">
                  Transforms and merging require calibrated data with physical coordinates. Statistics are not
                  view-only here though: on an uncalibrated instantaneous source the Statistics button reads
                  <strong> Calculate Diagnostics</strong> and runs the correlation-quality diagnostics. The viewer offers
                  them nowhere else; a calibrated camera run computes them from config.yaml and the CLI (see{' '}
                  <Link href="/manual/statistics#diagnostics" className="underline hover:text-yellow-900">Correlation Diagnostics</Link>).
                </p>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="text-yellow-600" size={20} />
                  <h4 className="text-lg font-semibold text-yellow-800">Stereo Merging</h4>
                </div>
                <p className="text-yellow-700 text-sm">
                  Merging is blocked for stereo data. Stereo calibration already combines both camera
                  views into a single 3D field.
                </p>
              </div>
            </div>
          </Section>

          {/* Viewing Controls */}
          <Section title="Viewing Controls" icon={<Palette size={32} />} id="viewing">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Controls for customising the display. All settings are saved to <code className="bg-gray-100 px-2 py-1 rounded text-sm">config.yaml</code> automatically.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Control</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { control: "Colormap", desc: "default, viridis, plasma, inferno, magma, cividis, jet, gray, and more" },
                    { control: "Lower / Upper Limit", desc: "Manual colour bounds. Leave both blank for automatic scaling per frame. Set one alone and the other comes from the frame. A lower limit that ends up above the upper one is refused." },
                    { control: "Auto-Calculate", desc: "Sets the limits to the 5th/95th percentiles of the selected variable in the pass the image draws, read from that variable's own files. That is the selected Run / Pass, or, in a file where it is empty, the next non-empty pass, exactly as the image does. Other passes, which sit on other grids, are not included, and the limits are recomputed when you change pass. A frame with no non-empty pass from the selected one on (every pass empty or all-NaN, such as a laser misfire) holds no finite values and is skipped, so the range is the same without it; when every sampled file is skipped there are no finite values and that is an error. Frame data (inst:) and per-frame statistics (inst_stat:) sample up to 50 files. Mean statistics (mean:) read mean_stats.mat and ensemble results (ens:) read ensemble_result.mat. Disabled for correlation-quality figures, which have no colour range. A failure, such as an unreadable file, a missing variable or a non-numeric variable, is shown under the limit controls and names the file." },
                    { control: "Frame Slider", desc: "Drag to any frame. Arrow buttons step +/-1. Play/Pause animates through frames as fast as they load (capped at ~3 FPS). Hidden for ensemble and statistics views, which hold one field rather than a frame sequence." },
                    { control: "Source:", desc: "Takes the place of Camera: when a stereo source is shown. With one stereo pair it reads Stereo (3D). On a rig with more than one pair it picks the pair whose result is drawn, each item reading Stereo (3D): CamA and CamB with the two cameras' names. A pair without this result is listed, greyed out, with the reason." },
                    { control: "Run / Pass", desc: "Select which multi-pass PIV run to display (highest = most refined)." },
                    { control: "Axis Limits", desc: "X min/max, Y min/max. Blank = auto from coordinate data." },
                    { control: "X / Y Offset", desc: "Shift displayed coordinates without modifying data." },
                    { control: "Plot Title", desc: "Custom title shown above the colour-mapped image." },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{row.control}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Interactive Tools */}
          <Section title="Interactive Tools" icon={<Ruler size={32} />} id="interactive-tools">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The viewer toolbar provides interactive tools for inspecting and exporting your data.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Tool</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { tool: "Magnifier", desc: "Circular 2.5x zoom lens that follows the cursor. Toggle on/off with the magnifier button. Useful for inspecting individual vectors and fine details." },
                    { tool: "Box Zoom", desc: "Drag a rectangle over the field to zoom to it. Toggle off to return to normal cursor behaviour." },
                    { tool: "Hover Info", desc: "Displays the coordinates as the plot draws its axes (mm when calibrated, px when uncalibrated, y+ in the wall-units view) and velocity components (ux, uy, uz if stereo) at the cursor position. Over a NaN vector it also decodes why that vector was rejected. Updates in real time as you move the mouse. A result folder without coordinates.mat is refused as damaged or incomplete, since every run writes it before correlating." },
                    { tool: "NaN Reason Legend", desc: "Colours each rejected vector by the reason it failed and lists those reasons beside the field. The instantaneous and ensemble pipelines use different code tables, so the legend switches to match the data you are viewing. An unrecognised code is rendered loudly rather than silently ignored." },
                    { tool: "Wall Units", desc: "Enter a friction velocity and kinematic viscosity to redraw the axes in wall units (y+ and u+). Both are needed. This affects the display only and never modifies the stored data. Calibrated sources only." },
                    { tool: "Download Image", desc: "Saves the current vector field view as a PNG image file." },
                    { tool: "Copy to Clipboard", desc: "Copies the current view directly to the clipboard for pasting into documents or presentations." },
                    { tool: "Datum Setting", desc: "Click \"Set New Datum\" to interactively choose a new coordinate origin. The cursor changes to a crosshair -- click any point to set (0, 0) there. Available in the Coordinates panel. Refused while a transform preview is held on a frame of that camera: apply the preview to all frames or clear it first." },
                    { tool: "Corner Coordinates", desc: "Displays the physical coordinates of the four corners of the current field. Useful for verifying alignment after global coordinate adjustment." },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{row.tool}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
              <p className="text-blue-700 text-sm">
                <strong>Keyboard shortcuts:</strong> Use arrow keys to step through frames. Play/Pause
                animates through frames as fast as they load; there is no separate speed selector.
              </p>
            </div>
          </Section>

          {/* Variables */}
          <Section title="Variables" icon={<Move size={32} />} id="variables">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The variable dropdown is populated automatically from the data files. Variables are
              prefixed to indicate their source. If a result file cannot be read, the dropdown
              offers no variables and the error, naming the file, is shown under it. A file
              whose <code className="bg-gray-100 px-2 py-1 rounded text-sm">b_mask</code> is
              missing, empty or the wrong shape for the plotted pass is refused with an error
              naming it. Re-run the step that wrote it.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Prefix</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Source</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Example Variables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { prefix: "inst:", source: "Instantaneous frame data", vars: "ux, uy, uz, velocity_magnitude, b_mask, peak_mag" },
                    { prefix: "inst_stat:", source: "Per-frame calculated statistics", vars: "vorticity, divergence, uu_inst, vv_inst, uv_inst, gamma1, gamma2" },
                    { prefix: "mean:", source: "Time-averaged statistics", vars: "ux, uy, uu, vv, uv, tke, vorticity, divergence" },
                    { prefix: "ens:", source: "Ensemble-averaged results", vars: "ux, uy, UU_stress, VV_stress, UV_stress" },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-mono text-soton-blue text-sm">{row.prefix}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{row.source}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 font-mono">{row.vars}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Display Labels</h4>
              <p className="text-gray-600 mb-3">
                Some variables use mathematical notation in the dropdown for clarity:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "u'u'", desc: "UU Reynolds stress" },
                  { label: "v'v'", desc: "VV Reynolds stress" },
                  { label: "u'v'", desc: "UV shear stress" },
                  { label: "TKE", desc: "Turbulent kinetic energy" },
                  { label: "omega", desc: "Vorticity" },
                  { label: "div u", desc: "Divergence" },
                  { label: "gamma1", desc: "Gamma 1 criterion" },
                  { label: "gamma2", desc: "Gamma 2 criterion" },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded px-3 py-2 text-center">
                    <p className="font-mono text-soton-blue">{item.label}</p>
                    <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Configuration */}
          <Section title="Configuration" icon={<Settings size={32} />} id="config">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Viewer settings are stored under the <code className="bg-gray-100 px-2 py-1 rounded text-sm">video</code> key
              in <code className="bg-gray-100 px-2 py-1 rounded text-sm">config.yaml</code>. The GUI updates this
              file automatically when you change settings.
            </p>

            <YamlDropdown
              title="Viewer / Video Configuration"
              defaultOpen={true}
              code={`video:
  base_path_idx: 0        # Which base path to use (0-indexed)
  camera: 1               # Camera number (1-based)
  data_source: calibrated # calibrated, uncalibrated, merged, stereo, inst_stats
  variable: ux            # Variable to display
  run: 1                  # Run/pass number (1-based)
  piv_type: instantaneous # instantaneous or ensemble
  cmap: viridis           # Colormap name
  lower: ''               # Lower colour limit (blank = auto)
  upper: ''               # Upper colour limit (blank = auto)`}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                <div className="flex items-center gap-2 mb-2">
                  <Monitor className="text-blue-600" size={20} />
                  <h4 className="text-lg font-semibold text-blue-800">GUI Mode</h4>
                </div>
                <p className="text-blue-700 text-sm">
                  Processes one <code className="bg-blue-100 px-1 rounded">base_path</code> at a time with interactive
                  controls. Ideal for exploration and verifying settings.
                </p>
              </div>

              <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                <div className="flex items-center gap-2 mb-2">
                  <Terminal className="text-green-600" size={20} />
                  <h4 className="text-lg font-semibold text-green-800">CLI Mode</h4>
                </div>
                <p className="text-green-700 text-sm">
                  Transforms, merging, statistics, and video commands process
                  all <code className="bg-green-100 px-1 rounded">active_paths</code>. Configure once in the GUI,
                  then batch process via CLI.
                </p>
              </div>
            </div>
          </Section>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-soton-blue to-soton-darkblue rounded-xl p-8 text-white text-center"
          >
            <h3 className="text-3xl font-bold mb-4">Next: Transform Your Data</h3>
            <p className="text-gray-300 mb-6 text-lg">
              Rotate, flip, and scale your vector fields to correct camera orientations
              or convert between unit systems.
            </p>
            <Link
              href="/manual/transforms"
              className="inline-block bg-soton-gold text-soton-darkblue px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Continue to Transforms
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
