'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import {
  Target,
  Camera,
  FileText,
  Ruler,
  Grid3X3,
  QrCode,
  FileCode,
  Terminal,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Info,
  Crosshair,
  Database,
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ManualNavigation from '@/components/ManualNavigation';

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

interface CodeBlockProps {
  code: string;
  title?: string;
}

const CodeBlock = ({ code, title }: CodeBlockProps) => (
  <div className="mb-6">
    {title && (
      <div className="bg-gray-800 text-gray-300 px-4 py-2 rounded-t-lg text-sm font-mono">
        {title}
      </div>
    )}
    <div className={`bg-gray-900 ${title ? 'rounded-b-lg' : 'rounded-lg'} p-6 overflow-x-auto`}>
      <code className="text-green-400 font-mono text-sm whitespace-pre-wrap">
        {code}
      </code>
    </div>
  </div>
);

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

export default function PlanarCalibrationPage() {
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
              Planar <span className="text-soton-gold">Calibration</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Convert pixel displacements to physical velocity units (m/s).
              The Planar tab calibrates one camera from views of a board (a shipped preset, a
              custom dot board or a ChArUco board) with a polynomial or pinhole model. The Scale
              factor tab needs no board.
            </p>
          </motion.div>

          {/* Quick Recipe */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-soton-gold/40 rounded-xl p-6 mb-16"
          >
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <CheckCircle className="text-soton-gold" size={22} />
              <h3 className="text-xl font-bold text-gray-900">Quick Recipe</h3>
              <span className="text-sm text-gray-500 italic sm:ml-auto">opinionated defaults -- full reference below</span>
            </div>
            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">1.</span><span>Point <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">calibration_sources</code> at the folder holding your calibration images. With several cameras, each camera&apos;s images live in <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">Cam&lt;N&gt;/</code> under that folder. Seed the settings sidecar with <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">pivtools-cli init-settings</code> or fill in the calibration tab.</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">2.</span><span>Open the <strong>Planar</strong> tab (or <strong>Scale factor</strong> if you only have a known px/mm). Pick the <strong>Calibration board</strong>: a preset (LaVision 309-15-3, Type 11, Type 7 or QR7), a <strong>Custom dot board</strong> or a <strong>Custom ChArUco board</strong>. A preset needs nothing typed. Set <strong>Δt</strong> (<code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">rig.dt</code>), the time between laser pulses in seconds. It is required before a model can be calibrated and is never defaulted.</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">3.</span><span>Click <strong>Detect dots</strong> (<strong>Detect markers</strong> on ChArUco). Every view gets a status: labelled, needs 3 clicks, or refused, each with its reason. Click the origin, +X and +Y dots only on the views that ask for it, or skip them. With two or more cameras, tie, place or skip them instead (see <a href="#multi-camera" className="underline">Two or More Cameras</a>).</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">4.</span><span>Keep the default <strong>Polynomial</strong> model, or choose <strong>Pinhole</strong> and shoot 5 or more tilted views for it.</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">5.</span><span>Click <strong>Calibrate camera N</strong>. Screen on RMS reprojection error below <strong>0.5 px</strong>; a higher value means something is wrong, a lower one does not prove the parameters are determined (see <a href="/manual/calibration-quality#judging" className="underline">Calibration Quality</a>).</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">6.</span><span>Under <strong>Apply</strong>, choose the data type (Instantaneous or Ensemble) in <strong>Calibrate vectors</strong>, press the apply button that fits (<strong>Apply</strong> with one dataset, else <strong>Apply to this dataset</strong> or <strong>Apply to all N datasets</strong>), then <strong>Set as Active</strong>. Set as Active is the only thing that changes the active method -- opening or editing a tab never does; the tab list marks the active one. A running apply job keeps going if you switch tab and can be cancelled from its progress bar (frames already written stay on disk). The completed card shows the dt used, where it came from, and the output folders. A cancelled job names the folders holding partial frames. If stamping the calibration provenance onto the vectors fails, the job shows a warning and the vectors are kept. On a multi-camera planar rig the buttons read &quot;Apply to all N cameras&quot; (one dataset), &quot;Apply to this dataset (all N cameras)&quot; or &quot;Apply to all M datasets (all N cameras)&quot;, and the apply is refused, naming the camera, if any configured camera has no model. The joint solve already puts every camera in one world frame; only the Scale factor tab needs <a href="/manual/global-coordinates#global-frame" className="underline">Global Coordinates</a>.</span></li>
            </ol>
          </motion.div>

          {/* Overview */}
          <Section title="Overview" icon={<Target size={32} />} id="overview">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                <strong>Calibration settings live beside your images, not in config.yaml.</strong> The{' '}
                <code className="bg-yellow-100 px-1 rounded">calibration:</code> block in{' '}
                <code className="bg-yellow-100 px-1 rounded">config.yaml</code> is a four-key pointer saying which
                source and which method are active. <code className="bg-yellow-100 px-1 rounded">calibration.active</code> is
                required and takes <code className="bg-yellow-100 px-1 rounded">planar</code>,{' '}
                <code className="bg-yellow-100 px-1 rounded">stereo</code> or{' '}
                <code className="bg-yellow-100 px-1 rounded">scale_factor</code>, the three tabs. A config without it,
                or with any other name, stops with an error naming the allowed values; an id from an older PIVTOOLs
                is refused with the new id to use.
                The board is not part of the id: it comes from the source&apos;s settings.yaml. Image format, the
                board, and the rig{' '}
                <code className="bg-yellow-100 px-1 rounded">dt</code> live in a per-source sidecar at{' '}
                <code className="bg-yellow-100 px-1 rounded">&lt;source&gt;/calibration/settings.yaml</code>. A <code className="bg-yellow-100 px-1 rounded">.set</code> or <code className="bg-yellow-100 px-1 rounded">.cine</code> source is a single file, so its calibration
                gets its own folder beside it, <code className="bg-yellow-100 px-1 rounded">&lt;parent&gt;/calibration/&lt;file name&gt;/</code>, and several such files in one
                folder never share settings or models. Create one
                with <code className="bg-yellow-100 px-1 rounded">pivtools-cli init-settings --source &lt;dir&gt;</code>{' '}
                or by filling in the calibration tab. The image format is required when the settings are read and{' '}
                <code className="bg-yellow-100 px-1 rounded">rig.dt</code> when a model is generated (it must be greater than zero), so a missing
                value stops the run instead of quietly defaulting. We recommend recalibrating after upgrading PIVTOOLs (a
                settings.yaml or model made by an older PIVTOOLs is refused with a message asking you to recalibrate).
              </p>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Calibration converts raw PIV results from pixel displacements to physical units.
              Calibration Setup has three tabs: <strong>Planar</strong>, <strong>Stereo</strong> and{' '}
              <strong>Scale factor</strong>. On Planar and Stereo, the board you pick decides how the
              views are detected.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tab and board</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Best For</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">What you supply</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { method: "Scale factor", type: "Uniform", best: "Telecentric lenses, quick analysis", target: "Known px/mm ratio, no board" },
                    { method: "Planar, preset dot board", type: "Spatially-varying", best: "LaVision 309-15-3, Type 11, Type 7 or QR7 plates", target: "Nothing typed: the plate's fiducial marks label the dots" },
                    { method: "Planar, custom dot board", type: "Spatially-varying", best: "Any other dot board, flat or stepped", target: "Spacing and dot diameter, and 3 clicks per view" },
                    { method: "Planar, ChArUco", type: "Spatially-varying", best: "Partial occlusion, oblique angles", target: "Squares, square size, marker ratio, dictionary" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.method}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.type}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.best}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>Uniform calibration</strong> (Scale Factor) applies the same conversion everywhere:
              {' '}<code className="bg-gray-100 px-2 py-1 rounded text-sm">velocity = (pixels / px_per_mm) / (dt * 1000)</code>.
              {' '}<strong>Spatially-varying</strong> calibrations (the Planar tab) compute different
              conversion factors across the image to correct for lens distortion.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Camera Model Choice</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              The Planar tab&apos;s <strong>Camera model</strong> has two choices.{' '}
              <strong>Polynomial</strong> (default) is a cubic image-to-world map: 2D on a flat board,
              3D on a stepped board. <strong>Pinhole</strong> is the DaVis-matching PinholeOpenCV
              model, available at any view count; give it 5 or more views. See{' '}
              <a href="#model" className="underline">Camera Model</a> below. Scale factor is its own
              tab and involves no camera model fit.
            </p>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
              <p className="text-blue-700 text-sm">
                <strong>Multi-camera is automatic.</strong> With two or more cameras configured, the
                Planar tab runs a joint multi-camera solve on any board -- there is no toggle. A single
                camera is a mono solve in the same tab. See{' '}
                <a href="#multi-camera" className="underline font-medium">Two or More Cameras</a> below
                for labelling the rig, and the{' '}
                <a href="/manual/global-coordinates#joint" className="underline font-medium">Global
                Coordinates</a> page for the joint model.
              </p>
            </div>
          </Section>

          {/* Calibration Image Setup */}
          <Section title="Calibration Image Setup" icon={<Camera size={32} />} id="image-setup">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The Planar and Stereo tabs need images of the calibration board. Configure the image
              source before running detection.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4" id="picking-images">Picking the images</h3>
            <p className="text-gray-700 mb-4">
              The Calibration Images Location box on each tab is the same picker as the Setup source box: type for
              suggestions, or press Browse (<a href="/manual/image-configuration#picker" className="underline">Picking a path</a>).
              When you pick a path, or type one and leave the box, the tab fills its own image settings from the
              files: image type, filename pattern, camera folders, the .im7 one-folder-per-camera switch and the
              first frame number (zero-based indexing). They are saved in that folder&apos;s settings file, and the line
              under the box says what was set. There is no Undo on the calibration tabs, so pick again or edit a
              setting to change it. Pairing is never set. A folder holding several recordings lists them to pick from,
              and files numbered from anything other than 0 or 1 are not filled, because calibration reads files
              numbered from 0 or 1. A path that gives nothing to fill reads &quot;The image settings were not
              changed:&quot; and the reason. A fill that stops part-way says what landed: &quot;The detected settings
              were saved only in part. Saved: the calibration source path. Not saved: the image settings
              (settings.yaml): &quot; and the reason.
            </p>
            <p className="text-gray-700 mb-6">
              The cameras belong to Setup, so the fill never changes them. When the images hold a different number of
              cameras from Setup, the line says so (&quot;These calibration images have 2 cameras; Setup has 1.&quot;)
              with a button, <strong>Set camera count to 2 (also changes Setup)</strong>. Nothing changes in Setup
              until you click it.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Directory Structure</h3>
            <p className="text-gray-700 mb-4">
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">calibration_sources</code> holds
              direct paths to the calibration image locations (the &quot;Calibration Images
              Location&quot; input on each tab). When{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">use_camera_subfolders</code> does not
              apply to standard image formats. Calibration follows the same camera-subfolder rule as PIV
              processing. With more than one camera, each camera&apos;s images live in{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">Cam&lt;N&gt;/</code> under the source
              path, or in the folder named by the explicit{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">camera_subfolders</code> entry. A single
              camera never uses a subfolder, and any leftover subfolder names from an earlier multi-camera
              session are removed when the settings are saved. <code className="bg-gray-100 px-2 py-1 rounded text-sm">.set</code> and{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">.cine</code> containers never use subfolders, and{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">.im7</code> uses them only when{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">use_camera_subfolders</code> is on.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">Single camera</h5>
                <div className="text-xs text-blue-600 font-mono bg-white rounded p-2">
                  calibration_source/<br />
                  ├── calib00001.tif<br />
                  ├── calib00002.tif<br />
                  └── ...
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">Several cameras</h5>
                <div className="text-xs text-green-600 font-mono bg-white rounded p-2">
                  calibration_source/<br />
                  ├── Cam1/<br />
                  │   └── calib00001.tif<br />
                  └── Cam2/<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;└── calib00001.tif
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Image Settings</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Setting</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">YAML Key</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { setting: "Calibration Sources", yaml: "calibration_sources", desc: "Direct paths to calibration image locations" },
                    { setting: "Image Format", yaml: "image_format", desc: "Filename pattern (e.g. calib%05d.tif)" },
                    { setting: "Number of Views", yaml: "n_views", desc: "Calibration images (board poses) to process. Leave blank to use every image found. The tab then shows the count and where it came from, e.g. \"auto: 19 (from files found)\" (or .set index, .cine header, saved detections)" },
                    { setting: "Image Type", yaml: "image_type", desc: "standard, cine, lavision_set, lavision_im7. Required: set from the files when you pick the images, or written in settings.yaml" },
                    { setting: "Zero-Based Indexing", yaml: "zero_based_indexing", desc: "Start image numbering from 0. Set from the files when you pick the images; change it with First Frame Number (0 or 1) on the tab, or in settings.yaml. Refused for .set and .cine sources, whose entries are numbered by the reader; set First Frame Number back to 1" },
                    { setting: "Camera Subfolders", yaml: "use_camera_subfolders", desc: "Used only by .im7 (one camera per file in subfolders). Standard formats ignore it, and the subfolder rule above applies instead" },
                    { setting: "Subfolder Names", yaml: "camera_subfolders", desc: "Explicit folder names for a multi-camera rig (default Cam1, Cam2, ...)" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.setting}</td>
                      <td className="px-6 py-4 text-sm font-mono text-soton-blue">{row.yaml}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <h5 className="font-semibold text-blue-800 mb-2">What Validation Tells You</h5>
              <ul className="text-blue-700 text-sm space-y-1">
                <li><strong>Did you mean:</strong> when the format matches no file, the suggestion is built from the files in the folder. The frame number is the one number that changes from file to file, and its zero padding is copied exactly (<code className="bg-blue-100 px-1 rounded">Cam1_00001.tif</code> suggests <code className="bg-blue-100 px-1 rounded">Cam1_%05d.tif</code>). If no single number can be identified, there is no suggestion and the message says why (&quot;could not tell which number is the frame index&quot;).</li>
                <li><strong>Start index:</strong> files numbered from 0 under a 1-based setting (or the reverse) give &quot;Files start at 0 but the start index is 1 — switch to 0-based indexing&quot;. Its <strong>Switch to 0-based</strong> (or <strong>Switch to 1-based</strong>) button sets <code className="bg-blue-100 px-1 rounded">zero_based_indexing</code>. Picking the images sets it from the files too, and First Frame Number on the tab or the settings sidecar changes it by hand.</li>
                <li><strong>Only on a failure:</strong> the 0 versus 1 hint shows when a file is missing, not after a successful validation. Zero-based indexing is refused for <code className="bg-blue-100 px-1 rounded">.set</code> and <code className="bg-blue-100 px-1 rounded">.cine</code> sources, with a message to set First Frame Number back to 1.</li>
                <li><strong>Every view is checked:</strong> with Number of Views blank, validation checks the whole range detection will read, not just the first file.</li>
                <li><strong>Unreadable containers:</strong> a <code className="bg-blue-100 px-1 rounded">.set</code> or <code className="bg-blue-100 px-1 rounded">.cine</code> whose image count cannot be read fails validation with the file name and the reason.</li>
                <li><strong>Unknown frame count:</strong> if the viewer cannot count the frames it still shows them, as <code className="bg-blue-100 px-1 rounded">N / ?</code> with the reason underneath.</li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <h5 className="font-semibold text-blue-800 mb-2">Image Viewer Tools</h5>
              <p className="text-blue-700 text-sm mb-2">
                The Calibration Image Viewer opens as soon as the images validate; the button above it hides and shows it. It includes interactive tools for verifying your setup:
              </p>
              <ul className="text-blue-700 text-sm space-y-1">
                <li><strong>Measure Tool:</strong> Click two points on the image to measure distance in pixels (dx, dy, and total length). Useful for verifying dot spacing and image scale.</li>
                <li><strong>Grid Overlay:</strong> Toggleable grid with configurable size (8x8 to 64x64) and adjustable line thickness. Helps verify alignment and spacing.</li>
                <li><strong>Magnifier:</strong> 2.5x circular zoom lens following the cursor for precise feature inspection.</li>
                <li><strong>Contrast Controls:</strong> Dual-slider for manual min/max adjustment, with auto-scale toggle.</li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-purple-600" size={18} />
                <strong className="text-purple-800">IM7 Container Format</strong>
              </div>
              <p className="text-purple-700 text-sm">
                LaVision IM7 files can contain multiple cameras in a single file.
                Leave <code className="bg-purple-100 px-1 rounded">use_camera_subfolders</code> off for
                multi-camera IM7 containers, and turn it on only for one camera per file in subfolders. PIVTools extracts each camera frame automatically.
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-400 p-4">
              <div className="flex items-center gap-2 mb-1">
                <Info className="text-green-600" size={18} />
                <strong className="text-green-800">Platform Note</strong>
              </div>
              <p className="text-green-700 text-sm">
                LaVision formats (.im7, .set) are read by a pure-Python, cross-platform reader.
                No lvpyio dependency -- they work on macOS, Linux, and Windows alike.
              </p>
            </div>

            <YamlDropdown
              title="Where the image settings live"
              code={`# config.yaml -- the pointer only
calibration:
  calibration_sources:
    - /data/experiment/calibration
  source_idx: 0

# <source>/calibration/settings.yaml -- everything else
image:
  image_format: calib%05d.tif   # must be set before reading images
  image_type: standard          # must be set before reading images
  n_views: 19
  zero_based_indexing: false
  use_camera_subfolders: true
  camera_subfolders: ["Cam1", "Cam2"]`}
            />
          </Section>

          {/* Scale Factor */}
          <Section title="Scale Factor" icon={<Ruler size={32} />} id="scale-factor">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Uniform px-to-mm conversion. No board and no detection -- enter the known
              pixel-to-mm ratio and the time between laser pulses, then pick the world origin
              and axis directions on the image. World mm = (pixel - origin) / px_per_mm;
              velocity = displacement / px_per_mm / dt / 1000.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Parameters</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Parameter</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-6 py-4 text-sm font-mono text-soton-blue">px_per_mm</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Pixels per millimetre</td>
                    <td className="px-6 py-4 text-sm text-gray-600">3.41</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-mono text-soton-blue">dt</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Time between frames (seconds)</td>
                    <td className="px-6 py-4 text-sm text-gray-600">0.56</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-sm font-mono text-soton-blue">Origin (px / mm)</td>
                    <td className="px-6 py-4 text-sm text-gray-600">World-origin pixel + its world position in mm (picked/typed in the GUI, stored in the model, not config)</td>
                    <td className="px-6 py-4 text-sm text-gray-600">click, (0, 0)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-mono text-soton-blue">Axes</td>
                    <td className="px-6 py-4 text-sm text-gray-600">The image directions of world +X and +Y, one of four right-handed pairs: (right, up), (left, down), (up, left), (down, right). +Z = +X × +Y points toward the camera. The mirrored pairs are not offered, and a mirrored camera is handled here, not by a velocity flip. Stored in the source&apos;s settings.yaml as methods.scale_factor.x_dir and y_dir</td>
                    <td className="px-6 py-4 text-sm text-gray-600">+X right, +Y up</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Set the Calibration Images Location (one reference image is enough); its image settings fill from the files as on the other tabs. The px_per_mm, dt and Axes fields stay blank, and the Use calibration images switch stays disabled, until the source's settings load. With no images on disk, switch \"Use calibration images\" off and set the Calibration Folder instead (a folder box, with no fill) -- the model is saved there and the origin is typed in px. No image is read, so the model stores no datum view (no frame the origin was picked on) and its origin is drawn on no image",
                "Enter dt (seconds) and px_per_mm -- the two-point measure helper can fill px_per_mm from a known distance",
                "Click \"Pick Origin\" and click the world origin on the image (or type Origin X/Y in px); optionally type the origin's world position in mm",
                "Pick the Axes, one of the four right-handed pairs (default +X right, +Y up). The pick is saved to the source's settings.yaml, and the CLI scale-factor command uses the same pair",
                "Click \"Generate Model\" -- the model and a proof figure are saved into the calibration source folder (no proof figure with images off). A saved model that carries no dt shows \"dt missing — regenerate\" in its results card",
                "Choose Instantaneous or Ensemble in \"Calibrate vectors\", then press the Apply button that fits (\"Apply\", \"Apply to this dataset\" or \"Apply to all N datasets\")",
                "Click \"Set as Active\" to make this the active method",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-4">
              <p className="text-blue-700 text-sm">
                <strong>Multiple cameras?</strong> Each camera gets its own scale-factor model.
                To place them all in one shared frame, use the datum + overlap-pair chain on the{' '}
                <a href="/manual/global-coordinates" className="underline font-medium">Global
                Coordinates</a> page (&quot;Compute + Save Global Frame&quot;).
              </p>
            </div>

            <YamlDropdown
              title="Scale Factor settings"
              code={`# config.yaml
calibration:
  active: scale_factor

# <source>/calibration/settings.yaml
rig:
  dt: 0.56                # must be set before generating a model
methods:
  scale_factor:
    px_per_mm: 3.41
    use_images: true
    x_dir: right          # image direction of world +X
    y_dir: up             # image direction of world +Y
# x_dir/y_dir is one of the right-handed pairs right/up (the default),
# left/down, up/left or down/right. The picked origin (px + mm) is
# stored in the model .mat record in the calibration source folder.`}
            />
          </Section>

          {/* Boards */}
          <Section title="Boards" icon={<Grid3X3 size={32} />} id="boards">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Pick the board in the Board section of the Planar or Stereo tab. It is one setting per
              calibration source, shared by both tabs, and stored in the{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">board</code> block of the
              source&apos;s settings.yaml. The board decides how every view is detected and labelled.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Board</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">What you set</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">How each view is labelled</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { board: "Preset: LaVision 309-15-3", set: "Nothing. Two-level plate, 15 mm spacing, 3 mm step", label: "From the plate drawing and its fiducial marks" },
                    { board: "Preset: LaVision Type 11", set: "Nothing. Two-level plate, 10 mm spacing, 2 mm step", label: "From the triangle and the square near its centre; both must be in view" },
                    { board: "Preset: LaVision Type 7", set: "Nothing. Two-level plate, 5 mm spacing, 1 mm step. It looks like a half-size Type 11: check the name printed on the plate, because the wrong one of the two scales every distance by two", label: "From the triangle and the square near its centre; both must be in view" },
                    { board: "Preset: QR7-560-21.2", set: "Nothing. Flat plate, 21.2 mm spacing", label: "From its three open-circle fiducials" },
                    { board: "Custom dot board", set: "Dot spacing and dot diameter (mm). With Two levels on: step height, level offset and plate thickness (mm)", label: "It has no fiducials, so each view needs 3 clicks" },
                    { board: "Custom ChArUco board", set: "Squares across and down, square size (m), marker ratio, ArUco dictionary", label: "From the marker ids. Clicks on the datum view (on a rig, the frame camera's) set the world frame only" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.board}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.set}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 mb-4">
              Picking a preset copies its drawing into settings.yaml, so a calibration keeps the
              drawing it was made with. A custom board starts with its sizes blank, and detection
              waits until they are set. Every custom dot board needs its dot diameter, and a stepped
              one also needs its step height and level offset. Nothing is guessed from the dot
              spacing. The plate thickness is used only for a camera that sees the board from
              behind. Every default the tab shows (marker ratio 0.5, dictionary DICT_4X4_1000, at
              least 6 ChArUco corners per view) is the value a new settings.yaml is written with; a
              control stays blank until the settings load.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">ChArUco boards</h3>
            <p className="text-gray-700 mb-3">
              Detection uses OpenCV&apos;s{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">cv2.CharucoDetector</code>; the
              markers identify which corners are visible, so a partly hidden or oblique board still
              detects. <strong>Minimum corners per view</strong> leaves out a view showing fewer
              corners. Dictionaries: <code className="bg-gray-100 px-1 rounded text-sm">DICT_4X4</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">DICT_5X5</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">DICT_6X6</code> -- each with 50, 100,
              250, or 1000 markers.
            </p>
            <p className="text-gray-700 mb-3">
              When one frame fails to detect, the error says why. With no markers in the chosen
              dictionary it tries all twelve and names the one the board was printed with, e.g.
              &quot;board not detected — no markers with DICT_4X4_1000; 48 found with DICT_5X5_100 —
              check the dictionary&quot;. Marker ids larger than the board can hold give &quot;… check
              the squares count&quot;, and an image with no ArUco markers at all says so. A full
              detection does not try every dictionary on every view, because that repeats detection
              for each one.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>ChArUco needs OpenCV 4.14 or newer.</strong> PIVTOOLs installs{' '}
                <code className="bg-yellow-100 px-1 rounded">opencv-python&gt;=4.14,&lt;5</code>, and
                detection stops with an error naming the installed version if an older one is found:
                older versions place every corner 0.5 px off. A ChArUco calibration made with an older
                PIVTOOLs is refused, so recalibrate it. Images deeper than 8 bits (16-bit cameras)
                are stretched to 8 bits between their 0.1st and 99.9th percentiles before the markers
                are found, so a dim board or a few hot pixels do not hide them.
              </p>
            </div>

            <YamlDropdown
              title="The board block in settings.yaml"
              code={`# <source>/calibration/settings.yaml -- one of these three

# A preset: picked in the GUI, which copies the whole plate drawing
board:
  kind: preset
  preset: lavision-309-15-3      # | lavision-type-11 | lavision-type-7 | lavision-qr7-560-21.2
  geometry: { ... }              # the copied drawing; do not edit

# A custom dot board
board:
  kind: custom_dot
  pitch_mm: 5.0                  # dot spacing; must be set before detecting
  dot_diameter_mm: 1.0           # must be set before detecting
  stepped: false                 # true for a two-level board
  step_mm: null                  # stepped only, required: height between the levels
  level_offset_mm: null          # stepped only, required: shift of the far level's dots
  thickness_mm: null             # stepped only: for a camera behind the board

# A ChArUco board
board:
  kind: charuco
  squares_h: 10                  # must be set before detecting
  squares_v: 7                   # must be set before detecting
  square_size: 0.03              # metres; must be set before detecting
  marker_ratio: 0.5
  aruco_dict: DICT_4X4_1000
methods:
  charuco:
    min_corners: 6`}
            />
          </Section>

          {/* Detection and clicks */}
          <Section title="Detection and Clicks" icon={<QrCode size={32} />} id="detection">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Press <strong>Detect dots</strong> (<strong>Detect markers</strong> on ChArUco). One
              dot detector serves every dot board: it finds the dots, labels each from the board
              drawing, measures its centre, and refuses a view rather than mislabel it. The grid size
              is never typed. Every camera and view then gets one status row with its reason.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">When</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">What to do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { status: "N dots labelled", when: "The view was labelled from the board (a preset's fiducials, or ChArUco marker ids)", todo: "Nothing" },
                    { status: "needs 3 clicks", when: "A custom dot board, or a preset view where the fiducials are not seen", todo: "Click the origin, +X and +Y dots, or Skip the view" },
                    { status: "refused", when: "The view cannot be labelled safely; the reason says why", todo: "Nothing to click. It is left out of the fit" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.status}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.when}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.todo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 mb-4">
              Click only the views that need it. A skipped view is left out of the fit with its
              reason shown, and <strong>Undo skip</strong> brings it back. Calibrate waits until every
              view that needs clicks is clicked or skipped. <strong>Remove clicks</strong> clears a
              view&apos;s stored clicks. A removal that is refused, for example because the
              view&apos;s image cannot be read, leaves the clicks in place and the row reads
              &quot;clicks not removed:&quot; with the reason.
            </p>
            <p className="text-gray-700 mb-4">
              A detection reads the clicks stored in the model folder&apos;s inputs.mat. When that file
              was made by an older PIVTOOLs or is damaged, the detection runs without its clicks,
              replaces the file, and a note above the views says &quot;The stored clicks were not
              used, because …&quot; with the reason. Click those views again.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">The three clicks</h3>
            <p className="text-gray-700 mb-4">
              Press <strong>Click</strong> on a view&apos;s row, then click the <strong>origin</strong>,{' '}
              <strong>+X</strong> and <strong>+Y</strong> dots, with +Y up the board&apos;s front face:
              counter-clockwise from +X on the screen when the camera sees the front face, clockwise
              when it sees the back face. Each click snaps to its dot; a click more than half the dot spacing from any dot is
              refused. On a stepped board, say which level the origin dot is on (near or far). Type
              the origin&apos;s world X, Y in mm, or leave them blank to put the world origin on that
              dot. Then press <strong>Save clicks</strong>.
            </p>
            <ul className="text-gray-700 space-y-2 mb-6 list-disc pl-6">
              <li>A mirrored set of clicks, or one whose turn on the screen disagrees with the face the camera sees, is refused with the reason on the view&apos;s row.</li>
              <li>The clicks are stored with the label of the dot each one snapped to. If a later detection would give a clicked pixel a different dot, it is refused, naming the click, rather than moving your frame.</li>
              <li>On the datum view (on a rig, the <a href="#multi-camera" className="underline">frame camera</a>&apos;s), the clicks also set the world frame (see <a href="#world-frame" className="underline">World Frame</a>). That view can be clicked even when it is labelled.</li>
              <li>On a ChArUco board the marker ids label every corner, so only the datum view (on a rig, the frame camera&apos;s) takes clicks. Click the origin, +X and +Y corners, each snapped to a detected corner, to set the world frame in place of the image-anchored default; <strong>Remove clicks</strong> returns to the default.</li>
            </ul>

            <p className="text-gray-700 mb-6">
              With two or more cameras the views are labelled across the rig instead: see{' '}
              <a href="#multi-camera" className="underline">Two or More Cameras</a>.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Output Directory</h3>
            <p className="text-gray-700 mb-2">
              Written into the <strong>calibration source folder</strong> (with the images), not the
              PIV base path. The folder is named after the detector the board uses:{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">dotboard</code> (a flat dot board),{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">stepped</code> or{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">charuco</code>.
            </p>
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
              &lt;source&gt;/calibration/Cam1/dotboard_planar/<br />
              ├── model/model_polynomial.mat   (or model_pinhole.mat, model_polynomial3d.mat)<br />
              ├── model/inputs.mat   (detections, clicks and typed origin)<br />
              └── figures/
            </div>
          </Section>

          {/* Two or more cameras */}
          <Section title="Two or More Cameras" icon={<Camera size={32} />} id="multi-camera">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              With two or more cameras configured, the Planar tab solves the whole rig jointly: one shared
              board, one shared world frame, no toggle. It works with every board -- a preset, a custom dot
              board, flat or stepped, and ChArUco. The tab has the single-camera sections: Detect lists every
              camera&apos;s views, the <strong>Datum view</strong> box sits beside <strong>Detect dots on every
              camera</strong>, the Frame section holds the typed origin, and{' '}
              <strong>Calibrate cameras 1, 2, 3</strong> runs the solve. The model itself is described on the{' '}
              <a href="/manual/global-coordinates#joint" className="underline">Global Coordinates</a> page.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">The datum view</h3>
            <p className="text-gray-700 mb-4">
              The <strong>Datum view</strong> box names the board position that holds the world frame, on the
              rig&apos;s lowest-numbered camera (camera 1 on most rigs), the <strong>frame camera</strong>. With the
              pinhole model only the frame camera must see the board there: the other cameras join through
              the images they share with it, directly or along a chain. The polynomial model fits each camera on
              its own image at the Datum view and on no other, so every camera must see the board there and that
              image must be labelled (by the fiducials, a tie or a placement); a camera without one is refused.
              The frame camera&apos;s datum image must be labelled, by the
              board&apos;s fiducials or by your clicks, and it cannot be skipped. Press <strong>Click</strong> on
              the frame camera&apos;s datum row and click the origin, +X and +Y dots to set the frame yourself; a custom
              dot board always needs this. Without clicks the frame is the board&apos;s own (a preset&apos;s
              drawing, the ChArUco image default), and the world X, Y of its origin is typed in the{' '}
              <strong>Origin (mm)</strong> boxes of the Frame section and stored with{' '}
              <strong>Save origin</strong>; blank is (0, 0).
            </p>
            <p className="text-gray-700 mb-6">
              Datum clicks belong to the image they were made on. If the Datum view box is changed afterwards,
              the clicks are not moved: the datum row says &quot;The datum clicks were made on image 1, the
              Datum view is now 3: clear them or click again.&quot; and Calibrate waits. Press{' '}
              <strong>Clear the datum clicks</strong>, or set the box back. They belong to their camera too,
              the frame camera when they were made: if the cameras calibrated change so that another
              camera is the lowest, the datum row says &quot;The datum clicks were made on camera 2, and the datum
              image is now camera 1&apos;s (the lowest camera calibrated): clear them or click again.&quot;
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Labelling every image</h3>
            <p className="text-gray-700 mb-4">
              Every image the board&apos;s fiducials label is placed from the drawing with no clicks. Every
              other image reads &quot;not labelled yet&quot; and takes one of three actions on its row:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">What you do</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Use it when</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { action: "Tie", what: "Pick a partner from the list of labelled images, from any camera and any board position. The image and its partner show side by side; click the same origin, +X and +Y dots in both, then Save tie", when: "You can find the same three dots in a labelled image" },
                    { action: "Place", what: "Click the origin, +X and +Y dots on this image alone, then type the clicked origin dot's Column (along +X) and Row (along +Y): whole dot spacings counted from the world origin dot, negative before it. On a stepped board, count within that dot's own level lattice. Then Save placement", when: "You know where the clicked dot sits on the board, but no labelled image shares it" },
                    { action: "Skip", what: "Leave the image out of the solve; Undo skip brings it back", when: "The image is not worth labelling" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.action}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.what}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 mb-6">
              A tied or placed image counts as labelled at once, so it can be the partner of the next tie. The
              order is yours. <strong>Saved ties and placements</strong> lists each one with{' '}
              <strong>Remove</strong>. Calibrate waits until every image is labelled or skipped, naming the
              rest (&quot;Tie, place or skip camera 2 image 3 first&quot;). Removing a placement also removes the
              ties that labelled an image only through it.
            </p>
            <p className="text-gray-700 mb-4">
              A tie is refused, saying why, when the clicks in the two images cannot be the same three dots:
            </p>
            <ul className="text-gray-700 space-y-2 mb-6 list-disc pl-6">
              <li>the two images see opposite faces of the board;</li>
              <li>the origin is on a different level in the two images (stepped boards);</li>
              <li>the +X and +Y dots are not along a row and a column from the origin, or are a different number of dot spacings out in the two images;</li>
              <li>the clicks turn opposite ways on the board;</li>
              <li>both images are already labelled and the clicks land on dots with different labels;</li>
              <li>the clicked image&apos;s dots fall off the board once its labels are laid on the partner&apos;s;</li>
              <li>either image has no labelled dots.</li>
            </ul>
            <p className="text-gray-700 mb-4">A placement is refused, saying why, when:</p>
            <ul className="text-gray-700 space-y-2 mb-6 list-disc pl-6">
              <li>the board&apos;s fiducials label the image already;</li>
              <li>the image is the frame camera&apos;s datum image and has datum clicks, which set the frame its index would count from;</li>
              <li>a tie also labels the image from an image labelled without it, so two things would label it;</li>
              <li>the +X and +Y dots are not along a row and a column, or turn the other way from the world&apos;s +X and +Y;</li>
              <li>the world origin is on no dot of the face the image sees;</li>
              <li>the index puts the image&apos;s dots off the board.</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Two kinds of tie</h3>
            <ul className="text-gray-700 space-y-2 mb-4 list-disc pl-6">
              <li><strong>Another camera, the same board position.</strong> Both images show the board where it stood at that moment, so the three dots must be seen by both cameras: their fields of view must overlap.</li>
              <li><strong>Another board position, from any camera</strong> (marked <strong>moved board</strong>). The board moved between the two images, so you must recognise the same three physical dots in both, for example by counting from a board edge.</li>
            </ul>
            <p className="text-gray-700 mb-6">
              Side-by-side rigs whose cameras share no dots cannot use the first kind. Tie each camera along its
              own images with moved-board ties, or Place them.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>Check your picks.</strong> A tie to the wrong dots at the same board position shows as a
                large RMS on every image in the results, not only on the image you clicked. A wrong Place index
                shows as a rise in every image&apos;s RMS, not on the placed image alone, so the RMS does not say
                which placement is wrong. The RMS is not a check on a moved-board tie: a wrong one can leave it
                unchanged, so count carefully.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Boards</h3>
            <ul className="text-gray-700 space-y-2 mb-6 list-disc pl-6">
              <li><strong>Preset dot boards:</strong> images the fiducials label need nothing; the rest are tied, placed or skipped.</li>
              <li><strong>Custom dot boards:</strong> they have no fiducials, so the frame camera&apos;s datum image is clicked and every other image is tied or placed.</li>
              <li><strong>ChArUco:</strong> the corner ids label every image, so there is nothing to tie or place.</li>
              <li><strong>Stepped boards:</strong> supported with two or more cameras, with the pinhole model only. The Model section offers only Pinhole, because the multi-camera polynomial maps one plane per camera and a stepped board&apos;s dots lie on two levels; with the polynomial stored it says so, and Calibrate waits until Pinhole is chosen. Every origin click, for the datum, a tie or a placement, says which level its dot is on (<strong>Origin dot is on the</strong> near level or far level). A placement counts within the clicked dot&apos;s level. On a two-sided stepped board the turn of the three clicks also says which face the image sees, so a placement whose clicks are turned the wrong way is read as the other face and placed there rather than refused; nothing catches it, and it shows only as a raised reprojection RMS on that image in the Per image table. The labelled dots are drawn in their level&apos;s colour, <strong>blue near</strong> and <strong>red far</strong>, with each level&apos;s grid drawn on its own. The CLI&apos;s <code className="bg-gray-100 px-1 rounded text-sm">detect-joint</code> refuses a stepped board: solve the rig in the GUI.</li>
              <li><strong>Flat boards need at least 3 images per camera.</strong> A camera with fewer is refused by name. On a stepped board a camera with one or two labelled images is accepted, with k2 held at 0 by default (see <a href="#model" className="underline">Camera Model</a>).</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Results</h3>
            <p className="text-gray-700 mb-4">
              After Calibrate, the results card and the saved record carry a <strong>Per image</strong> table,
              one row per camera and image:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Column</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Shows</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { col: "Camera, Image", shows: "Which image" },
                    { col: "Labelled by", shows: "fiducials, datum clicks, tied to camera c image f, placed at column i, row j, or skipped. A moved board badge marks a tie to an image at another board position, from any camera" },
                    { col: "Dots", shows: "Dots (corners on ChArUco) the image gave the solve" },
                    { col: "RMS", shows: "The image's reprojection RMS in px (pinhole), or the in-plane fit RMS in mm (polynomial)" },
                    { col: "Left out because", shows: "Why an image is not in the solve, blank when it is" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.col}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.shows}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 mb-4">
              A pinhole solve that held k2 names the cameras (&quot;Radial k2 held fixed, not fitted, for camera
              2: too few labelled images to fit it (the Hold k2 at 0 switch).&quot;), and their distortion reads
              &quot;(k2 fixed)&quot;.
            </p>
            <p className="text-gray-700 mb-6">
              One camera or several, the tab has one <strong>Apply</strong> section and one{' '}
              <strong>Set as Active</strong>, and the data type chosen in <strong>Calibrate vectors</strong> is
              saved to settings.yaml.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>A folder calibrated by an older PIVTOOLs must be clicked again.</strong> Its joint{' '}
                <code className="bg-yellow-100 px-1 rounded">inputs.mat</code> is refused: &quot;… was made by an
                older PIVTOOLs, please click the views again; a Detect, or a Clear of the datum clicks, replaces
                it&quot;. Detect, then click, tie or place the images again.
              </p>
            </div>
          </Section>

          {/* World frame */}
          <Section title="World Frame" icon={<Target size={32} />} id="world-frame">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The world frame is read from the frame camera&apos;s datum view (the <strong>Datum view</strong>{' '}
              box in the Detect section), with one camera or several and on every board. With one camera the
              frame camera is the camera calibrated; on a rig it is the lowest-numbered camera (see{' '}
              <a href="#multi-camera" className="underline">Two or More Cameras</a>). The first source that
              applies wins:
            </p>
            <ol className="space-y-2 mb-6">
              {[
                "Your 3 clicks on the frame camera's datum view, when it has them, on any board including ChArUco",
                "A preset's fiducials: the plate's own frame, as DaVis defines it, from either face",
                "ChArUco: +X is the board axis nearest image-right, +Y the axis nearest image-up, and the origin is the board's bottom-left corner, read from the corner ids so a partial view keeps it",
                "Otherwise (a custom dot board) the view needs clicks",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <FeatureList items={[
              "Every frame is right-handed. +Z = +X × +Y leaves the board's front face, as in DaVis: toward the frame camera when it sees the front face, away from it when it sees the back face of a two-sided preset",
              "Z = 0 is the origin's plane: the clicked origin dot's level, the board face on ChArUco, and on a preset without clicks the plate's own origin level on its front face, even when the frame camera sees the back. Seen from the back, the levels it sees sit at Z = -14.8 and -11.8 mm on the 309-15-3, -11.8 and -9.8 mm on the Type 11, and -5.8 and -4.8 mm on the Type 7, so set the light-sheet Z (--z-world when applying) to the face your sheet is on",
              "When the datum view has no clicks, type the origin's world X, Y in the Origin (mm) boxes of the Calibrate section (the Frame section with two or more cameras); blank is (0, 0). The value is stored with the model's inputs. With datum clicks, the clicks carry the origin",
              "After calibrating, the Frame section says where the frame came from and draws the origin, +X (red) and +Y (blue) on the model's own datum view. That is the camera and view the world frame was set on, as the model records them, even if the Datum view box has changed since",
              "Saved arrays are laid out as the run's camera sees its image (row 0 at the top) while world +X runs within 45° of that camera's horizontal. When +X runs nearer its vertical, they are laid out by the world axes instead (x ascending along the columns, row 0 at the largest y), so a plot shows the camera picture turned 90°. At exactly 45° the image layout is kept. Each camera's run is judged in its own image",
              "Uncalibrated vectors keep the image's own layout, so a mono output laid out by the world axes is no longer index-for-index with its uncalibrated arrays",
            ]} />
          </Section>

          {/* Camera model */}
          <Section title="Camera Model" icon={<Camera size={32} />} id="model">
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Model</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">What it is</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { model: "Polynomial (default)", what: "Cubic image-to-world map: 2D on a flat board, 3D on a stepped board. See Polynomial below", views: "Fitted on the datum view" },
                    { model: "Pinhole", what: "DaVis-matching PinholeOpenCV: focal length (fx = fy), principal point, distortion k1, k2, p1, p2 with k3 fixed at 0, and one pose per view", views: "Any count; 5 or more tilted views for a good calibration" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.model}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.what}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.views}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>Hold k2 at 0 on one or two views.</strong> With one or two views of a plane the
                r^4 radial term is unconstrained and runs away, dragging the focal length with it. So k2
                is held at 0 by default for any camera whose pinhole fit has 2 or fewer views: a single
                camera, either camera of a stereo pair, and a camera with 1 or 2 labelled images on a
                multi-camera rig with a stepped board. The <strong>Hold k2 at 0 (the r⁴ radial distortion
                term)</strong> switch in the Model section (the same switch on the Stereo tab) shows once a
                detection, or the saved detections restored on opening the tab, says how
                many views enter the fit; on a multi-camera rig, once some camera has 1 or 2 labelled
                images. It is ticked by default (<code className="bg-blue-100 px-1 rounded">fit.fix_k2:
                true</code>); untick it to fit k2 anyway. From 3 views on, k2 is always fitted and the
                switch is hidden. A multi-camera rig on a flat board refuses a camera with fewer than 3
                images instead. The one stored value serves the Planar and Stereo pinhole fits alike.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Configure the calibration images (location, format, number of views)",
                "Pick the board, and set its sizes if it is a custom board",
                "Press Detect dots (Detect markers on ChArUco); click or skip every view that needs clicks",
                "Choose the camera model (Polynomial by default, or Pinhole)",
                "Set Δt and, if the datum view has no clicks, the origin in mm",
                "Click \"Calibrate camera N\" (disabled until every view that needs clicks is clicked or skipped)",
                "Review the RMS (screening target: < 0.5 px; low RMS alone does not prove the intrinsics are determined), the Frame section and the proof figures",
                "Choose the data type in \"Calibrate vectors\", press the Apply button that fits, then \"Set as Active\"",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Pinhole Outputs</h3>
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
              <ul className="text-gray-600 space-y-1 text-sm">
                <li><strong>Camera Matrix:</strong> focal length f (fx == fy, fixed aspect ratio), cx, cy</li>
                <li><strong>Distortion:</strong> 4 coefficients (k1, k2, p1, p2; k3 fixed at 0)</li>
                <li><strong>Extrinsics:</strong> Rotation + translation per view</li>
                <li><strong>RMS Error:</strong> Reprojection quality metric</li>
              </ul>
            </div>

            <YamlDropdown
              title="Planar settings"
              code={`# config.yaml
calibration:
  active: planar

# <source>/calibration/settings.yaml
rig:
  dt: 0.0057553          # must be set before calibrating; shared by every tab on this source
  datum_frame: 1
fit:
  fix_k2: true           # pinhole fits of 1 or 2 views (images, multi-camera) only
methods:
  planar:
    model_type: polynomial  # polynomial | pinhole
# The board is the board block (see Boards above). World-frame clicks
# and the typed origin are NOT stored in either file -- they live in the
# model's inputs.mat sidecar (see Persistence & Caching below).`}
            />
          </Section>

          {/* Polynomial */}
          <Section title="Polynomial" icon={<FileCode size={32} />} id="polynomial">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The default camera model on the Planar tab (the Stereo tab is pinhole-only). On a
              flat board it is a direct single-plane 3rd-order map from image pixels to world mm,
              fitted from the datum view&apos;s detected features in the resolved world frame -- 10
              coefficients per axis, per camera. The polynomial absorbs strong lens distortion and
              oblique perspective that a pinhole model cannot. It is fitted output, not an imported
              file: there is no XML and no DaVis import.
            </p>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>On a stepped board it is 3D.</strong> The same choice fits the DaVis-style
                3rd-order 3D polynomial instead, saved as{' '}
                <code className="bg-blue-100 px-1 rounded">model_polynomial3d.mat</code>. It maps
                world (X, Y, Z) mm to image pixels, cubic in X, Y and linear in Z, 20 terms per image
                axis, fitted on the datum view&apos;s two levels. It needs at least 20 labelled dots.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">The Polynomial Model</h3>
            <p className="text-gray-700 mb-4">
              Pixel coordinates are normalised about the image centre and scaled by the image
              half-dimensions (so s, t span roughly [-1, 1]), then mapped to world mm by a 10-term
              cubic basis per axis:
              {' '}<code className="text-xs bg-gray-100 px-1 rounded">1, s, s2, s3, t, t2, t3, st, s2t, st2</code>.
              The world frame (origin, +X, +Y and the origin in mm) is baked into the coefficients exactly as for
              pinhole. Everything is produced by the fit -- the user enters none of it. Fit quality
              is reported as the per-axis RMS residual in mm
              (<code className="bg-gray-100 px-1 rounded text-sm">rms_x_mm</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">rms_y_mm</code>), over the
              datum view&apos;s detected points only.
            </p>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>There is no fixed mm target, because the residual scales with
                magnification.</strong> Convert the pinhole rule instead: each axis below
                0.5 x your mm-per-pixel (0.05 mm at 0.1 mm/px). One trap: the fit raises below
                10 points, and at exactly 10 the cubic interpolates them, so the RMS is near
                zero and means nothing. Use a board with many more detected dots than terms.
              </p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>Two deliberate differences from pinhole:</strong> the fit uses only the
                datum view (it is a single-plane map), and it <strong>extrapolates silently</strong>{' '}
                outside the fitted region -- values stay finite but are unconstrained beyond the
                board. Keep the board covering the measurement region.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "On the Planar tab, keep \"Polynomial\" in the Camera model dropdown (the default)",
                "Detect, and click or skip every view that needs clicks, as usual",
                "Click \"Calibrate camera N\" -- the two least-squares fits run on the datum view",
                "Review the per-axis RMS in mm on the results card (it shows coefficients + RMS instead of intrinsics); target each axis below 0.5 x your mm-per-pixel",
                "Choose the data type in \"Calibrate vectors\", press the Apply button that fits, then \"Set as Active\"",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-purple-800 mb-2">CLI, Single Camera</h4>
                <p className="text-purple-700 text-sm">
                  Run <code className="bg-purple-100 px-1 rounded">detect-charuco --model-type polynomial</code>{' '}
                  (the default when <code className="bg-purple-100 px-1 rounded">methods.planar.model_type</code>{' '}
                  is polynomial). It reads the board from settings.yaml and works for ChArUco and flat
                  dot boards; a dot board&apos;s clicks come from the ones the GUI saved. A stepped
                  board is calibrated in the GUI.
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-purple-800 mb-2">CLI, Multi-Camera (joint)</h4>
                <p className="text-purple-700 text-sm">
                  Run <code className="bg-purple-100 px-1 rounded">detect-joint --model-type polynomial</code>.
                  Fits each camera on its own image at the Datum view, and on no other image, with
                  the targets read from the shared world grid, producing per-camera polynomial
                  records in one frame. So every camera must see the board at the Datum view, with
                  that image labelled by the fiducials, a tie or a placement; a camera without one is
                  refused. Only the pinhole model lets a camera miss the Datum view.
                </p>
              </div>
            </div>

            <YamlDropdown
              title="config.yaml - Polynomial (a model type, not a separate block)"
              code={`# config.yaml
calibration:
  active: planar

# <source>/calibration/settings.yaml
methods:
  planar:
    model_type: polynomial  # <- the default; pinhole or polynomial only.
                            # On a stepped board polynomial is fitted as
                            # the 3D polynomial (still stored as polynomial).
# The fitted coefficients, normalisation, and per-axis RMS live in
# model_polynomial.mat (model_polynomial3d.mat on a stepped board) in the
# calibration source folder, not in either file.`}
            />
          </Section>

          {/* Persistence & Caching */}
          <Section title="Persistence & Caching" icon={<Database size={32} />} id="persistence">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Everything needed to reproduce a model is saved beside it in the calibration source
              folder. You never re-detect or re-click to regenerate.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">The inputs.mat Sidecar</h3>
            <p className="text-gray-700 mb-6">
              The fitted model record (.mat) is written to{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">&lt;source&gt;/calibration/Cam&#123;N&#125;/&lt;board&gt;_planar/model/</code>.
              Beside it, an <code className="bg-gray-100 px-1 rounded text-sm">inputs.mat</code>{' '}
              sidecar stores the detected points, the clicks, the skipped views, the typed origin, and the board geometry.
              Calibrate re-solves from the sidecar with no re-detecting and no re-clicking -- even
              after deleting the model file, one Calibrate press rebuilds it. The model is also
              self-describing: the board geometry that produced it is stamped inside, and the GUI
              seeds its parameter panel from the loaded model.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Where each thing lives</h3>
            <p className="text-gray-700 mb-6">
              There are three homes, and it is worth knowing which is which.{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">config.yaml</code> holds only a four-key pointer
              saying which source and which method are active. The per-source{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">settings.yaml</code> sidecar holds everything you
              type before detecting: image settings, the rig <code className="bg-gray-100 px-1 rounded text-sm">dt</code>,
              the board block, model-type selections, and the global-coordinates block. The model&apos;s{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">inputs.mat</code> sidecar holds everything you click.
            </p>
            <p className="text-gray-700 mb-6">
              Writing board geometry under <code className="bg-gray-100 px-1 rounded text-sm">calibration:</code> in
              config.yaml is refused when the config is read. The error names each key and says to move it to the
              sidecar (see <a href="/manual/cli-reference#config-refused" className="underline">Config Refused</a>).
              The settings.yaml sidecar is itself checked when it is read and before every save (see{' '}
              <a href="/manual/cli-reference#calibration-settings-refused" className="underline">Calibration Settings Refused</a>).
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Detection Caching</h3>
            <p className="text-gray-700 mb-4">
              Detections are persisted on disk in the{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">inputs.mat</code> sidecar, so
              previews and re-opens are instant. <strong>Detect dots</strong> writes what it draws
              into that sidecar, so the next Calibrate solves from exactly the detections you saw.
              A single-frame preview never does: it is a partial set. Press{' '}
              <strong>Detect dots</strong> again after the images on disk change; the stored clicks
              are kept and re-checked against the new detection.
            </p>
            <p className="text-gray-700 mb-4">
              Re-opening a tab <strong>reads</strong> those stored dots rather than detecting
              again. Nothing runs the detector on its own: only <strong>Detect dots</strong> does.
              When Calibrate finds the stored detections no longer match the settings, it stops and
              shows the reason with a <strong>Detect again</strong> button.
            </p>
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>When the overlay comes back empty.</strong> The stored dots are tied to
                the settings that produced them -- the board, image format and type, the
                number of views, and the detector version. Change any of those and the saved set
                no longer applies, so the overlay stays blank and a line under the Detect button says
                what changed (on one camera or a multi-camera rig alike). That is deliberate: drawing dots the
                solve would refuse to reuse would misrepresent what Calibrate is about to do. Press{' '}
                <strong>Detect dots</strong> to rebuild the set. Frames beyond the configured
                number of views are also blank, because they were never part of the calibration.
              </p>
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>Only a detection replaces a damaged inputs.mat.</strong> If the file exists
                but cannot be read, the tab shows &quot;Could not read saved detections: …&quot; with the
                file path, and Calibrate refuses it. Press <strong>Detect dots</strong>, which runs
                without the stored clicks and replaces the file. A file the disk will not give
                up is never replaced.
              </p>
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>We recommend recalibrating after upgrading PIVTOOLs.</strong> A settings.yaml
                or model made by an older PIVTOOLs is refused with a message asking you to recalibrate
                or regenerate it, and an <code className="bg-yellow-100 px-1 rounded">inputs.mat</code> made
                by one is replaced by the next detection. A ChArUco calibration made with OpenCV older
                than 4.14 is refused the same way.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Tolerant Detection</h3>
            <p className="text-gray-700 mb-6">
              A view that fails detection is dropped and reported per-view -- it never aborts the
              solve. A camera only fails if <em>no</em> image detects (almost always a wrong path,
              format, or board parameter). With several cameras, the result reads &quot;N of M cameras
              succeeded&quot; and lists each camera&apos;s RMS or error.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Image Caching</h3>
            <p className="text-gray-700 mb-4">
              Calibration frames are cached twice, and both caches exist because the images are
              large and often live on a slow disk or a synced folder.
            </p>
            <p className="text-gray-700 mb-4">
              The <strong>server</strong> keeps recently decoded frames in memory, so the second
              request for a frame costs no disk read. Entries are checked against the file&apos;s
              modification time and size on every use: re-export an image and the next view shows
              the new one. The budget defaults to 512 MB and can be changed with the{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">PIV_CALIB_FRAME_CACHE_MB</code>{' '}
              environment variable.
            </p>
            <p className="text-gray-700 mb-6">
              The <strong>browser</strong> keeps the frames it has displayed. As soon as an image
              source validates, the first few frames of <em>every</em> camera are fetched in the
              background -- the camera you are looking at first -- so opening the viewer and
              switching camera are both immediate rather than a fresh round trip. Changing the
              source path, image format, image type or camera subfolders replaces that cache,
              because those settings change what a frame contains.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Auto-Load</h3>
            <p className="text-gray-700 mb-6">
              Visiting a tab restores its saved model automatically -- the origin/+X/+Y markers,
              detection overlay, and results card all repaint. There is no &quot;Load Saved&quot;
              button.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Setting the Datum Afterwards</h3>
            <p className="text-gray-700 mb-4">
              After applying any calibration, the vector viewer&apos;s <strong>Set Datum</strong>{' '}
              control shifts a dataset&apos;s coordinate grid in place -- x/y offsets applied to
              the coordinates of all runs in the selected data type. Velocities are untouched.
            </p>
          </Section>

          {/* CLI */}
          <Section title="CLI Usage" icon={<Terminal size={32} />} id="cli">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Planar calibration uses two CLI steps: <strong>detect</strong> the board to generate a
              camera model, then <strong>apply</strong> the calibration to PIV vectors. The detect
              commands read the board from the source&apos;s settings.yaml, so pick it in the GUI or
              write the <code className="bg-gray-100 px-1 rounded text-sm">board</code> block first.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Step 1: Generate Camera Model</h3>
            <CodeBlock
              title="Detection Commands"
              code={`# One camera, on the board in settings.yaml (ChArUco or a flat dot board;
# the name is historic). A dot board uses the clicks saved by the GUI.
pivtools-cli detect-charuco

# A specific camera (default: rig.camera in settings.yaml)
pivtools-cli detect-charuco --camera 1

# Choose the camera model and distortion model
# (default: methods.planar.model_type)
pivtools-cli detect-charuco --model-type polynomial
pivtools-cli detect-charuco --model-type pinhole --distortion rational

# Joint multi-camera solve from what the GUI saved (datum clicks, ties,
# placements, skips) and the Datum view in settings.yaml
pivtools-cli detect-joint --cameras 1,2,3

# Every detect command, detect-joint included, refuses a stepped
# board: calibrate it in the GUI, one camera or a multi-camera rig.

# detect-charuco always re-solves. --force also re-detects instead of
# reusing the stored detections; the GUI's saved clicks still apply,
# unless the inputs.mat was made by an older PIVTOOLs or is damaged,
# which --force replaces with its clicks unused.
# detect-joint always detects every view. Its --force only replaces an
# old or damaged inputs.mat, and that drops the saved datum clicks,
# ties and placements.`}
            />

            <h3 className="text-xl font-bold text-gray-900 mb-3">Step 2: Apply Calibration</h3>
            <CodeBlock
              title="Apply Calibration"
              code={`# Use the active method from config.yaml
pivtools-cli apply-calibration --all-paths

# Choose the method
pivtools-cli apply-calibration --method planar --all-paths
pivtools-cli apply-calibration --method scale_factor --all-paths

# Ensemble data type
pivtools-cli apply-calibration --type-name ensemble --all-paths

# One camera needs explicit directories (--camera cannot be combined with --all-paths)
pivtools-cli apply-calibration --camera 1 --uncalibrated-dir <dir> --calibrated-dir <dir>`}
            />

            <h3 className="text-xl font-bold text-gray-900 mb-4">apply-calibration Options</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Flag</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Default</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { flag: "--method", desc: "planar, stereo or scale_factor. stereo runs the stereo apply (--all-paths only). The board comes from settings.yaml", def: "calibration.active (must be set)" },
                    { flag: "--camera", desc: "Camera whose model an explicit --uncalibrated-dir run applies. --all-paths applies every configured camera, so it takes no --camera", def: "rig.camera in settings.yaml" },
                    { flag: "--source", desc: "Calibration source dir (where the models live)", def: "From config" },
                    { flag: "--type-name", desc: "PIV result type --all-paths calibrates: instantaneous or ensemble", def: "rig.piv_type in settings.yaml" },
                    { flag: "--model-type", desc: "Which record to load when several exist: pinhole, polynomial, polynomial3d, scale_factor", def: "methods.planar.model_type in settings.yaml (polynomial3d on a stepped board); for a scale factor the single record present, refused if there are several" },
                    { flag: "--dt", desc: "Time between frames (seconds)", def: "dt stamped in the model" },
                    { flag: "--z-world, --tilt-x, --tilt-y", desc: "Light-sheet plane Z (mm) and tilts (rad)", def: "0 (the world Z = 0 plane)" },
                    { flag: "--all-paths", desc: "Apply to all source paths", def: "Off" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-mono text-soton-blue">{row.flag}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.desc}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.def}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 mb-6">
              Apply refuses rather than continuing silently when no vector files match, or when an
              ensemble pass has no coordinates entry. The error says which.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Complete Workflow</h3>
            <CodeBlock
              title="Full Planar Calibration Workflow"
              code={`# 1. Detect and solve (board from settings.yaml)
pivtools-cli detect-charuco

# 2. Run PIV processing
pivtools-cli instantaneous

# 3. Apply calibration to vectors
pivtools-cli apply-calibration --method planar --all-paths`}
            />
          </Section>

          {/* YAML */}
          <Section title="Complete YAML Reference" icon={<FileText size={32} />} id="yaml">
            <YamlDropdown
              title="Full Planar Calibration Configuration"
              defaultOpen={true}
              code={`# ============================================================
# config.yaml -- a four-key pointer, nothing more.
# Anything else written under calibration: is refused at read.
# ============================================================
calibration:
  calibration_sources:
    - /data/experiment/calibration
  source_idx: 0
  active: planar              # planar | stereo | scale_factor

# ============================================================
# <source>/calibration/settings.yaml -- everything else.
# Seed it with: pivtools-cli init-settings --source <dir>
# Excerpt: a file is refused unless it holds every key init-settings
# writes, and a file made by an older PIVTOOLs is refused (recalibrate).
# ============================================================
image:
  image_format: calib%05d.tif # must be set before reading images
  image_type: standard        # must be set before reading images; standard | cine | lavision_set | lavision_im7
  n_views: 19                 # null = every image found
  zero_based_indexing: false
  use_camera_subfolders: false # .im7 only
  camera_subfolders: []        # explicit names; empty means Cam1, Cam2, ...

rig:
  camera: 1
  dt: 0.0057553               # must be set before generating a model; never defaulted
  datum_frame: 1              # 1-based
  interpolator: lanczos
  piv_type: instantaneous     # data type chosen in Calibrate vectors

fit:
  distortion_model: standard
  fix_aspect_ratio: true      # forces fx == fy
  fix_k2: true                # pinhole fits of 1 or 2 views (images, multi-camera) only
  use_release_object: false
  self_cal_n_images: 20

# One board per source, shared by the Planar and Stereo tabs.
# null until picked; see Boards above for the three kinds.
board:
  kind: preset
  preset: lavision-309-15-3
  geometry: { ... }           # the copied plate drawing

methods:
  planar:
    model_type: polynomial    # polynomial | pinhole
  stereo:
    stereo_config: auto
  charuco:
    min_corners: 6
  scale_factor:
    px_per_mm: null           # must be set before generating a model
    use_images: true
    x_dir: right              # image direction of world +X
    y_dir: up                 # image direction of world +Y; a right-handed pair:
                              # right/up, left/down, up/left or down/right

# Multi-camera global frame (scale-factor path -- see Global Coordinates)
global_coordinates:
  enabled: false
  datum_camera: 1
  datum_pixel: null
  datum_physical: [0.0, 0.0]
  datum_frame: 1
  overlap_pairs: []

# Clicks, skipped views, the typed origin and detections are in neither
# file -- they persist in the model's inputs.mat sidecar in the
# calibration source folder.`}
            />
          </Section>

          {/* Measure Tool */}
          <Section title="Measure Tool" icon={<Crosshair size={32} />} id="measure-tool">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The calibration image viewer includes a pixel measurement tool for determining distances
              in your images. This is useful for verifying dot spacing or estimating{' '}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">px_per_mm</code> for the Scale
              Factor method.
            </p>

            <FeatureList items={[
              "Toggle measure mode with the ruler button in the viewer toolbar",
              "Click two points on the image to define start and end",
              "A line is drawn between the points showing the pixel distance",
              "Displays dx, dy, and total Euclidean length in pixels",
              "Click again to start a new measurement",
            ]} />

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-blue-600" size={20} />
                <h4 className="text-lg font-semibold text-blue-800">Calculating px_per_mm</h4>
              </div>
              <p className="text-blue-700 text-sm">
                If you know a physical distance in your image (e.g., a ruler or known feature),
                measure it in pixels with this tool, then divide by the known length in mm
                to get your <code className="bg-blue-100 px-1 rounded">px_per_mm</code> value for
                Scale Factor calibration.
              </p>
            </div>
          </Section>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-soton-blue to-soton-darkblue rounded-xl p-8 text-white text-center"
          >
            <h3 className="text-3xl font-bold mb-4">Next: Stereo Calibration</h3>
            <p className="text-gray-300 mb-6 text-lg">
              For three-component velocity measurements using stereo camera pairs.
            </p>
            <a
              href="/manual/stereo-calibration"
              className="inline-block bg-soton-gold text-soton-darkblue px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Continue to Stereo Calibration
            </a>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
