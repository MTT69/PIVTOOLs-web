'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import {
  Eye,
  Camera,
  FileText,
  Grid3X3,
  Terminal,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Info,
  Box,
  Crosshair,
  Layers,
  CheckCircle,
} from 'lucide-react';
import Link from 'next/link';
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

export default function StereoCalibrationPage() {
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
              Stereo <span className="text-soton-gold">Calibration</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Calibrate stereo camera pairs for three-component (3C) velocity measurements.
              One Stereo tab for every board: a preset, a custom dot board (flat or stepped) or a
              ChArUco board.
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
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">1.</span><span>Note your configuration: <strong>same-side</strong> (both cameras on one side of the light sheet) or <strong>transmission</strong> (on opposite sides). If your setup is high-magnification or fragile at single-plane calibration, consider the <Link href="/manual/stepped-calibration" className="text-soton-blue font-semibold hover:underline">stepped board</Link> instead.</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">2.</span><span>Open the <strong>Stereo</strong> tab, configure images for both cameras, and pick the <strong>Calibration board</strong> (shared with the Planar tab). Shoot 5 or more tilted views for a good calibration. Detect, and click or skip the views that ask for it. Both cameras must be labelled by the board&apos;s fiducials (or ChArUco markers) at the views they pair, or by clicks on the same three dots in both cameras.</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">3.</span><span>Click <strong>Generate stereo model</strong>. Screening targets: stereo RMS &lt; 0.5 px, relative angle 30&ndash;60&deg;. RMS tells you the fit matched the corners, not that the parameters are determined, so verify the baseline against your physical setup (<Link href="/manual/calibration-quality#judging" className="underline">Calibration Quality</Link>).</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">4.</span><span>Run PIV on <em>both cameras</em> first (<code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">pivtools-cli instantaneous</code> or <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">ensemble</code>).</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">5.</span><span>Click <strong>Reconstruct 3D vectors</strong> (GUI) or run <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">pivtools-cli apply-stereo</code> to produce <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">ux</code>, <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">uy</code>, <code className="bg-white/60 px-1.5 py-0.5 rounded text-sm">uz</code>.</span></li>
              <li className="flex gap-3"><span className="font-bold text-soton-gold flex-shrink-0 w-5">6.</span><span>Recommended: run <strong>Self-Calibration</strong> afterwards to correct for laser-sheet Z-offset and tilt. Adds a few minutes, meaningfully improves accuracy.</span></li>
            </ol>
          </motion.div>

          {/* Overview */}
          <Section title="Overview" icon={<Eye size={32} />} id="overview">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                <strong>Calibration settings live beside your images, not in config.yaml.</strong> The{' '}
                <code className="bg-yellow-100 px-1 rounded">calibration:</code> block in{' '}
                <code className="bg-yellow-100 px-1 rounded">config.yaml</code> is a four-key pointer saying which
                source and which method are active. <code className="bg-yellow-100 px-1 rounded">calibration.active</code> is
                required and takes <code className="bg-yellow-100 px-1 rounded">planar</code>,{' '}
                <code className="bg-yellow-100 px-1 rounded">stereo</code> or{' '}
                <code className="bg-yellow-100 px-1 rounded">scale_factor</code>. A config without it, or with any
                other name, stops with an error naming the allowed values; an id from an older PIVTOOLs is refused
                with the new id to use.
                Image format, the board, and the rig{' '}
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
              Stereo calibration computes the geometric relationship between two cameras viewing the
              same measurement plane. The stereo model contains intrinsic parameters for each camera
              and extrinsic parameters (rotation and translation) describing their relative geometry.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Board</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Best For</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Target Required</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="bg-white">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Flat dot board (preset QR7)</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Standard stereo PIV setups</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Flat dot plate with fiducials, 10-20 positions</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">ChArUco board</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Partial target visibility, oblique angles</td>
                    <td className="px-6 py-4 text-sm text-gray-600">ChArUco board, multiple positions</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Stepped board (preset 309-15-3, Type 11 or Type 7)</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Transmission rigs where cameras image different board faces</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Dual-level (stepped) dot board, 1+ positions (3+ recommended)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <Info className="text-blue-600" size={18} />
                <strong className="text-blue-800">Stereo is pinhole only</strong>
              </div>
              <p className="text-blue-700 text-sm">
                The Stereo tab offers no polynomial camera model. A single-plane polynomial has no
                out-of-plane sensitivity, so it cannot recover the W component. The Camera model
                dropdown of the Planar tab is absent here. Shoot 5 or more tilted views for a good
                calibration. With 1 or 2 views,{' '}
                <code className="bg-blue-100 px-1 rounded">fit.fix_k2</code> pins the r^4 radial term (ticked
                by default; untick it to fit k2), as on the Planar tab.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Metrics</h3>
            <p className="text-gray-700 mb-4">
              After calibration, review these metrics to assess quality.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Metric</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { metric: "Stereo RMS Error", desc: "Joint reprojection error from the stereoCalibrate pose fit (pixels). Flat boards only; a stepped board composes the pose instead. A screening number: high is wrong, low is not yet proof", target: "< 0.5 px" },
                    { metric: "Stereo Views", desc: "Number of shared views used in the stereo pose fit (n_stereo_views)", target: "10+ typical" },
                    { metric: "Cam1 / Cam2 RMS Error", desc: "Per-camera reprojection error (pixels). Screening only; it does not show whether each camera's focal length is determined", target: "< 0.5 px each" },
                    { metric: "Relative Angle", desc: "Angle between camera optical axes (degrees)", target: "30-60 degrees typical" },
                    { metric: "Baseline Distance", desc: "Physical camera separation (mm)", target: "Verify against setup" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.metric}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.desc}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Stereo Model Outputs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Intrinsic Parameters (per camera)</h4>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li><strong>Camera Matrix:</strong> fx and fy (focal length, constrained equal by the default fix_aspect_ratio), cx, cy (principal point)</li>
                  <li><strong>Distortion:</strong> 4 coefficients -- k1, k2 radial and p1, p2 tangential, with k3 held at zero</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Extrinsic Parameters</h4>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li><strong>R_stereo:</strong> 3x3 rotation from Cam1 to Cam2</li>
                  <li><strong>T_stereo:</strong> Baseline translation (mm)</li>
                  <li><strong>self_cal block:</strong> Record of the self-calibration bake: total sheet offset and tilt, the last run&apos;s correction, and the number of runs (empty until run)</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Persistence</h3>
            <p className="text-gray-700 mb-2">
              The model record is written into the calibration <em>source</em> folder, not the
              output base path. Beside it, an <code className="bg-gray-100 px-1 rounded text-sm">inputs.mat</code>{' '}
              sidecar caches the detected points, the clicks, and the board geometry, so
              the model regenerates without re-detecting or re-clicking. Clicks and detections are
              never stored in <code className="bg-gray-100 px-1 rounded text-sm">config.yaml</code> -- config holds
              only the pointer; settings.yaml holds what you type or select before detecting (image settings, camera pair, dt, the board).
            </p>
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
              &lt;calibration_source&gt;/calibration/stereo_&lt;board&gt;_cam1_cam2/   (board = dotboard, charuco or stepped)<br />
              ├── model/stereo_model_pinhole.mat   (includes the self_cal block)<br />
              ├── model/inputs.mat                 (cached detections + clicks)<br />
              └── figures/                         (proof figures; self_cal/ subfolder after self-calibration)
            </div>
          </Section>

          {/* Calibration Image Setup */}
          <Section title="Calibration Image Setup" icon={<Camera size={32} />} id="image-setup">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Stereo calibration requires synchronised images from both cameras at each target position.
              Image settings are shared with planar calibration. The calibration holds only for PIV images
              in the same pixel frame (same camera, rotation and dark handling); PIVTOOLs does not compare them.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              The Calibration images location box works as on the Planar tab: pick the images and the tab fills its
              own image settings from the files, with no Undo, and a camera count that differs from Setup&apos;s is
              offered as <strong>Set camera count to N (also changes Setup)</strong> (see{' '}
              <a href="/manual/planar-calibration#picking-images" className="underline">Picking the images</a>).
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Directory Structure</h3>
            <p className="text-gray-700 mb-4">
              Each entry in <code className="bg-gray-100 px-1 rounded text-sm">calibration_sources</code> is a direct
              path to a folder of calibration images. Because a stereo pair has two cameras, each camera&apos;s images live in{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">Cam&lt;N&gt;/</code> under that folder, or in the folder
              named by an explicit <code className="bg-gray-100 px-1 rounded text-sm">image.camera_subfolders</code> entry.
              This is the same rule PIV processing uses, and{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">image.use_camera_subfolders</code> no longer applies to
              standard formats. <code className="bg-gray-100 px-1 rounded text-sm">.set</code> and{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">.cine</code> containers never use subfolders, and{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">.im7</code> uses them only when that switch is on.
              Zero-based indexing is refused for <code className="bg-gray-100 px-1 rounded text-sm">.set</code> and{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">.cine</code> sources. Set First Frame Number back to 1.
              There is no layout-ordering switch.
            </p>
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>Both cameras must have the same number of views.</strong> Views are paired by
                index, so with Number of Views blank each camera is counted and unequal counts stop
                validation and Detect with &quot;Camera 1 has 20 views, camera 2 has 19. Calibration
                pairs views by index, so the counts must match.&quot; Remove the unmatched image or enter
                the count explicitly (an explicit count applies to both cameras). When the counts match,
                the field shows the count and its source, e.g. &quot;auto: 20 (from files found)&quot;.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">Camera subfolders (standard formats)</h5>
                <div className="text-xs text-blue-600 font-mono bg-white rounded p-2">
                  &lt;calibration_source&gt;/<br />
                  ├── Cam1/<br />
                  │&nbsp;&nbsp;&nbsp;└── calib_001.tif<br />
                  └── Cam2/<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;└── calib_001.tif
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">IM7 container, one file for both cameras</h5>
                <div className="text-xs text-green-600 font-mono bg-white rounded p-2">
                  &lt;calibration_source&gt;/<br />
                  ├── calib_001.tif<br />
                  └── calib_002.tif<br />
                  <br />
                  (or one IM7 container holding both cameras)
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-purple-600" size={18} />
                <strong className="text-purple-800">IM7 Container Format</strong>
              </div>
              <p className="text-purple-700 text-sm">
                LaVision IM7 files can contain both stereo cameras in a single file.
                Leave <code className="bg-purple-100 px-1 rounded">use_camera_subfolders</code> off and
                PIVTools will extract each camera frame automatically.
              </p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="text-yellow-600" size={18} />
                <strong className="text-yellow-800">Image Synchronisation</strong>
              </div>
              <p className="text-yellow-700 text-sm">
                Each image index must show the target at the same position for both cameras.
                Misaligned images produce incorrect stereo geometry.
              </p>
            </div>

            <YamlDropdown
              title="Where the image settings live"
              code={`# config.yaml -- pointer only
calibration:
  calibration_sources:
    - /data/experiment/calibration
  source_idx: 0
  active: stereo

# <source>/calibration/settings.yaml
image:
  image_format: calib_%03d.tif  # must be set before reading images
  image_type: standard          # must be set before reading images
  n_views: 15                   # calibration views, NOT images.num_images
  zero_based_indexing: false
  use_camera_subfolders: false  # .im7 only
  camera_subfolders: []         # explicit names; empty means Cam1, Cam2`}
            />
          </Section>

          {/* Stereo tab */}
          <Section title="The Stereo Tab" icon={<Grid3X3 size={32} />} id="stereo-tab">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              One Stereo tab serves every board. Pick the two cameras (camera 1 sets the world frame),
              the calibration images and the <strong>Calibration board</strong>. The board is the same
              setting as on the Planar tab (see{' '}
              <a href="/manual/planar-calibration#boards" className="underline">Boards</a>), and the
              detector, the view status rows and the clicks work as described under{' '}
              <a href="/manual/planar-calibration#detection" className="underline">Detection and Clicks</a>.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Both cameras must number the dots the same way</h3>
            <p className="text-gray-700 mb-4">
              A stereo pair matches camera 1&apos;s dots to camera 2&apos;s by their labels. When the board
              labels both cameras (a preset&apos;s fiducials, or ChArUco marker ids), there is nothing to
              click. Where either camera&apos;s view needs clicks (a custom dot board, or a preset whose
              fiducials one camera misses), both cameras are clicked at that view, on the same three
              physical dots (origin, +X and +Y): at every view both cameras detect on a flat board, at the
              datum view on a stepped board. <strong>Click</strong> on either camera&apos;s row opens the two
              images side by side; click the dots in both, then <strong>Save clicks</strong> saves the pair
              together. Camera 2 is asked for clicks only where a view needs them: clicks camera 1 makes on a
              labelled datum view set the world frame only and ask nothing of camera 2. Refused by name
              before the solve:
            </p>
            <ul className="text-gray-700 space-y-2 mb-6 list-disc pl-6">
              <li>A paired view where one camera is labelled by its clicks and the other has no clicks there.</li>
              <li>Two click sets that cannot be the same three dots: another level, another number of pitches from the origin, opposite turns, or other board labels.</li>
              <li>A pair whose cameras see opposite faces of the board: no dot is seen by both, so clicks cannot tie them.</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mb-3">World Frame</h3>
            <p className="text-gray-700 mb-4">
              The world frame is resolved on camera 1&apos;s datum view, by the same precedence as the
              Planar tab: camera 1&apos;s clicks, then a preset&apos;s fiducials, then the ChArUco image
              default (see <a href="/manual/planar-calibration#world-frame" className="underline">World
              Frame</a>). On a ChArUco board only camera 1&apos;s datum view takes clicks, and they
              replace the image default. +Z leaves the board&apos;s front face, as in DaVis, so it points
              away from camera 1 when camera 1 sees the back face of a two-sided preset, and Z = 0 is
              then on the front face. Camera 2 sets no frame: it is placed in camera
              1&apos;s frame by its own labels. When the datum view has no clicks, type the
              origin&apos;s world X, Y in mm in the Frame section; blank is (0, 0). After
              generating, the Frame section draws +X and +Y on the model&apos;s own datum view, the
              camera and view the world frame was set on.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Model Fitting (flat boards)</h3>
            <p className="text-gray-700 mb-4">
              Each camera&apos;s intrinsics are fitted independently. The cross-camera pose then comes
              from{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">cv2.stereoCalibrate(CALIB_FIX_INTRINSIC)</code>{' '}
              over <em>all</em> shared views, with points matched across cameras by their labels. The
              fit reports the stereo RMS (px) and the shared-view count (n_stereo_views). Object-point
              release (<code className="bg-gray-100 px-1 rounded text-sm">calibrateCameraRO</code>) is
              off by default; <code className="bg-gray-100 px-1 rounded text-sm">fit.use_release_object: true</code>{' '}
              turns it on, and a camera whose views do not show identical points (partial boards)
              falls back to plain <code className="bg-gray-100 px-1 rounded text-sm">calibrateCamera</code>.
              Stepped boards compose the pose instead (see <a href="#stepped" className="underline">Stepped
              Boards</a>).
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Settings</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Setting</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Default</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { param: "rig.camera_pair", desc: "Camera numbers forming the stereo pair; the first sets the world frame", def: "[1, 2]" },
                    { param: "board", desc: "The board block, shared with the Planar tab", def: "none, pick one" },
                    { param: "rig.datum_frame", desc: "The view both cameras are tied at, where camera 1 sets the world frame (1-based)", def: "1" },
                    { param: "rig.dt", desc: "Time between frames (seconds)", def: "none, required" },
                    { param: "fit.fix_k2", desc: "Pin the r^4 radial term to zero; applies only with 1 or 2 views, where its switch is shown", def: "true" },
                    { param: "methods.charuco.min_corners", desc: "ChArUco corners a view needs to be used", def: "6" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-mono text-soton-blue">{row.param}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.desc}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.def}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Pick the base path and the two cameras (camera 1 sets the world frame)",
                "Configure calibration images (location, format, number of views)",
                "Pick the board, and set the datum view",
                "Detect both cameras; each camera's views get a status row. Click or skip the views that ask for it: both cameras are clicked side by side at that view",
                "Optionally click camera 1's datum view to place the frame, or type the origin in mm",
                "Set Δt and click \"Generate stereo model\"; a refused pair shows the reason",
                "Review stereo RMS error, shared-view count, relative angle, and baseline distance",
                "Click \"Reconstruct 3D vectors\" to apply calibration to PIV data; the completed card shows the dt used, where it came from, and the output folders. A cancelled job names the folders holding partial frames, and a provenance-stamp failure shows as a warning while the vectors are kept",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Output Directory</h3>
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
              &lt;calibration_source&gt;/calibration/stereo_&lt;board&gt;_cam1_cam2/   (board = dotboard, charuco or stepped)<br />
              ├── model/stereo_model_pinhole.mat<br />
              ├── model/inputs.mat<br />
              └── figures/
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <p className="text-yellow-700 text-sm">
                <strong>We recommend recalibrating after upgrading PIVTOOLs.</strong> A model made by an
                older PIVTOOLs is refused with a message asking you to regenerate it, and an{' '}
                <code className="bg-yellow-100 px-1 rounded">inputs.mat</code> made by one is replaced by
                the next detection, without its stored clicks. A ChArUco calibration made with OpenCV
                older than 4.14 is refused too.
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-4">
              <p className="text-blue-700 text-sm">
                <strong>Detection cache:</strong> detections persist in{' '}
                <code className="bg-blue-100 px-1 rounded">inputs.mat</code> beside the model, so a
                reopened tab repaints both cameras from that file without detecting again. Detecting
                writes both cameras as one set, so Generate solves from the dots you saw, and the
                pair is stored and restored together. If the board, image format, view count or
                detector version has changed since they were saved, the overlays stay blank and
                Generate asks you to detect again rather than solve from dots it would refuse to reuse.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">ChArUco</h3>
            <p className="text-gray-700 mb-4">
              ArUco markers identify which corners are visible, so detection works with partial
              occlusion and oblique viewing angles, and corners are matched across cameras by their
              global corner ids. Only camera 1&apos;s datum view takes clicks, to set the world frame;
              clicks on camera 2 are refused. A frame that fails detection names the
              likely cause: the dictionary the markers were actually printed with, a squares count too
              small for the marker ids seen, or no ArUco markers at all. ChArUco needs OpenCV 4.14 or
              newer, and 16-bit images are stretched to 8 bits by their 0.1st and 99.9th percentiles
              (see <a href="/manual/planar-calibration#boards" className="underline">Boards</a>).
            </p>

            <YamlDropdown
              title="Stereo settings"
              code={`# config.yaml
calibration:
  active: stereo
# <source>/calibration/settings.yaml
rig:
  camera_pair: [1, 2]
  dt: 0.0006                # must be set before generating a model; never defaulted
  datum_frame: 1
fit:
  fix_k2: true              # 1 or 2 views only
  use_release_object: false
board:                      # shared with the Planar tab; see Boards
  kind: charuco
  squares_h: 10
  squares_v: 7
  square_size: 0.03         # metres
  marker_ratio: 0.5
  aruco_dict: DICT_4X4_1000
methods:
  charuco:
    min_corners: 6`}
            />
          </Section>

          {/* Stepped boards */}
          <Section title="Stepped Boards" icon={<Layers size={32} />} id="stepped">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              A stepped (two-level) board carries dots on two Z planes, so a single view is
              non-coplanar and constrains depth on its own. The cameras may image different board
              faces (transmission rigs), which means they share no features and{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">cv2.stereoCalibrate</code> cannot
              run. Instead, two mono pinhole fits are composed into one rig. This composed pose is
              the DaVis-matching un-bundled method, not a weaker fallback. See{' '}
              <Link href="/manual/stepped-calibration" className="underline">Stepped Calibration</Link>{' '}
              for the board itself.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Model Fitting</h3>
            <p className="text-gray-700 mb-4">
              Each camera is fitted into the shared plate frame independently, then the rig pose is
              composed as
            </p>
            <div className="text-sm text-gray-700 font-mono bg-gray-50 rounded p-3 mb-4">
              R_stereo = R2 · R1&#7488;<br />
              T_stereo = t2 − R_stereo · t1
            </div>
            <p className="text-gray-700 mb-4">
              Because composition has no joint reprojection step, there is no stereo RMS for this
              board -- the model card shows the two per-camera RMS values, and the Self-Calibration panel
              shows the residual disparity. A stepped board is strictly a two-camera pair; there is no
              multi-camera stitching. The camera model is pinhole only.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Levels and Arrangement</h3>
            <p className="text-gray-700 mb-4">
              Nothing is labelled by hand. The detector puts every dot on the near level (nearer the
              camera) or the far level, and each pose reports its status and reason with the count on
              each level. The <strong>Stereo arrangement</strong> (
              <code className="bg-gray-100 px-1 rounded text-sm">methods.stereo.stereo_config</code>)
              is <strong>auto</strong> by default: same side or transmission is read from the
              detections. Setting it to same_side or transmission states it, and a stated arrangement
              the detections contradict is refused. A custom stepped board seen from behind is
              refused, because only its front is drawn; use a preset for a transmission rig.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex items-center gap-1 mb-1">
                <AlertTriangle className="text-yellow-600" size={18} />
                <strong className="text-yellow-800">Fewer than 3 poses: keep fix k2 on</strong>
              </div>
              <p className="text-yellow-700 text-sm">
                One near-planar view has no leverage on the r^4 radial term. A free k2 runs away into
                a degenerate basin, dragging focal length, principal point, stereo angle, and baseline
                with it. The switch is on by default below 3 poses. In-plane vectors stay usable either
                way, but W picks up a bias from the wrong angle -- use 3 or more views for
                quantitative 3C.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Configure calibration images and the camera pair (both cameras, same frame count)",
                "Pick the stepped board (a two-level preset, or a custom dot board with Two levels on) and the datum view",
                "Detect both cameras -- dots on both levels are found for every view of both cameras; the overlay draws near-level dots blue and far-level dots red",
                "Click or skip the views that need clicks, as on the Planar tab",
                "Leave Stereo arrangement on Auto, or state it",
                "Click \"Generate stereo model\" and review the per-camera RMS values",
                "Optionally run self-calibration, then \"Reconstruct 3D vectors\"",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <p className="text-yellow-700 text-sm">
                <strong>No 3D polynomial in stereo:</strong> a stepped stereo model is pinhole only. A
                per-camera polynomial pair builds no usable stereo baseline, so the tab offers no
                model choice and the backend refuses it.
              </p>
            </div>

            <YamlDropdown
              title="Stepped stereo settings"
              code={`# config.yaml
calibration:
  active: stereo
# <source>/calibration/settings.yaml
rig:
  camera_pair: [1, 2]
  dt: 0.0006                # must be set before generating a model; never defaulted
  datum_frame: 1
board:
  kind: preset
  preset: lavision-309-15-3 # a two-level preset
  geometry: { ... }
methods:
  stereo:
    stereo_config: auto     # auto | same_side | transmission`}
            />
          </Section>

          {/* 3D Reconstruction */}
          <Section title="3D Velocity Reconstruction" icon={<Box size={32} />} id="reconstruction">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              After computing the stereo model, reconstruction converts the 2D PIV velocity fields
              from each camera into 3C velocity vectors (u, v, w) in world coordinates. The solve is
              the Willert/Soloff method -- both cameras&apos; projection Jacobians are stacked into a
              4x3 least-squares system per grid point and solved for (U, V, W).
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
                <div className="text-2xl font-bold text-blue-600 mb-1">1</div>
                <h5 className="font-semibold text-gray-900 mb-1">2D PIV (Cam 1)</h5>
                <p className="text-gray-600 text-sm">ux, uy in image plane</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center border border-green-200">
                <div className="text-2xl font-bold text-green-600 mb-1">2</div>
                <h5 className="font-semibold text-gray-900 mb-1">2D PIV (Cam 2)</h5>
                <p className="text-gray-600 text-sm">ux, uy in image plane</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
                <div className="text-2xl font-bold text-purple-600 mb-1">3</div>
                <h5 className="font-semibold text-gray-900 mb-1">3D Velocity</h5>
                <p className="text-gray-600 text-sm">ux, uy, uz in world coords</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Requirements</h4>
                <ul className="text-gray-600 space-y-1 text-sm">
                  <li>Valid stereo calibration model</li>
                  <li>2D PIV vectors from Camera 1</li>
                  <li>2D PIV vectors from Camera 2</li>
                  <li>Overlapping camera views on the sheet plane (empty overlap raises)</li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-2">Output Variables</h4>
                <ul className="text-gray-600 space-y-1 text-sm">
                  <li><strong>ux:</strong> x-velocity (m/s)</li>
                  <li><strong>uy:</strong> y-velocity (m/s)</li>
                  <li><strong>uz:</strong> out-of-plane velocity (m/s)</li>
                  <li><strong>b_mask:</strong> validity mask (0 = valid, non-zero = excluded)</li>
                  <li><strong>x, y:</strong> world coordinates (mm)</li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Output Grid and Conventions</h3>
            <ul className="text-gray-700 space-y-2 mb-6 text-sm list-disc pl-6">
              <li>
                Output lands on a <strong>regular world-mm grid</strong> spanning the two
                cameras&apos; overlap on the sheet plane. Spacing is automatic -- the median
                world-space vector pitch of both PIV grids. To change the output resolution, change
                the PIV window/overlap and re-run.
              </li>
              <li>
                <strong>Row 0 is the top of camera 1&apos;s image</strong> and column 0 its left edge,
                laid out as camera 1 sees its image, matching every other calibrated product, while world
                +X runs within 45° of camera 1&apos;s horizontal. Whether y falls or rises down the rows
                follows the world frame. It falls when world +Y points up the image and rises when +Y
                points down it. When +X runs nearer camera 1&apos;s vertical, the field is laid out by the
                world axes instead (x ascending along the columns, row 0 at the largest y), so it plots
                as camera 1&apos;s picture turned 90°. At exactly 45° the image layout is kept.
              </li>
              <li>
                The frame is <strong>right-handed with +Z = +X x +Y</strong>, leaving the board&apos;s
                front face, so W shares its axis with the world z coordinate: toward camera 1, or away
                from it when camera 1 sees the back face of a two-sided preset. The legacy &quot;+w toward cameras&quot; flip
                (z_toward_cameras) has been removed.
              </li>
              <li>
                A point is masked in <code className="bg-gray-100 px-1 rounded">b_mask</code> where
                either camera&apos;s projection leaves its PIV grid or either camera flagged its
                contributing vector.
              </li>
            </ul>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="text-yellow-600" size={18} />
                <strong className="text-yellow-800">Old stereo files are rejected</strong>
              </div>
              <p className="text-yellow-700 text-sm">
                The vector reader requires <code className="bg-yellow-100 px-1 rounded">b_mask</code>.
                Stereo results written before it existed (ux/uy/uz only) raise on load and must be
                re-reconstructed.
              </p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="text-yellow-600" size={18} />
                <strong className="text-yellow-800">Stereo ensemble reconstructs mean flow only</strong>
              </div>
              <p className="text-yellow-700 text-sm">
                Applying stereo calibration to ensemble results reconstructs the mean velocity
                (ux/uy/uz/b_mask) per pass -- the 4x3 solve is linear in the displacements, so the
                ensemble mean reconstructs exactly. Reynolds stresses are <strong>not</strong>{' '}
                reconstructed through stereo (they transform quadratically and require a separate
                method).
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Ensure a stereo model has been generated on the Stereo tab",
                "Run PIV processing for both cameras",
                "Select data type (instantaneous or ensemble)",
                "Click \"Reconstruct 3D vectors\" to start reconstruction",
                "View reconstructed vectors in the Vector Viewer with the Stereo data source",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Output Directory</h3>
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
              base_path/stereo_calibrated/&#123;N&#125;/Cam1_Cam2/instantaneous/<br />
              ├── B00001.mat ... B0NNNN.mat   (ux, uy, uz, b_mask per frame)<br />
              └── coordinates.mat             (regular world-mm grid)<br />
              <br />
              base_path/stereo_calibrated/&#123;N&#125;/Cam1_Cam2/ensemble/<br />
              └── per-pass coordinates.mat + ensemble_result.mat (ux, uy, uz, b_mask)
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
              <p className="text-blue-700 text-sm">
                <strong>Note:</strong> Reconstruction quality depends on stereo calibration accuracy
                and proper overlap between the PIV fields from both cameras.
              </p>
            </div>
          </Section>

          {/* Self-Calibration */}
          <Section title="Self-Calibration (Wieneke 2005)" icon={<Crosshair size={32} />} id="self-calibration">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Self-calibration detects and corrects laser-sheet misalignment from the recorded
              particle images, not the calibration board. The laser sheet may be offset from the
              calibration plane (z_offset) or tilted relative to it (tilt_x, tilt_y).
              Self-calibration measures the disparity between camera views and iteratively refines
              the sheet parameters until the corrections stabilise. It is available on the Stereo
              tab for every board, for pinhole models only.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Algorithm Steps</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Dewarp both camera images to a common reference plane using the existing stereo model",
                "Cross-correlate Camera 1 vs Camera 2 (same time instant, different viewpoints)",
                "Extract the disparity field -- residual displacement between the two dewarped views",
                "Fit the disparity to a plane model, extracting Z-offset and tilt angles",
                "Update the dewarping maps and repeat until the per-iteration corrections (Z-offset and tilt) stabilise below threshold",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Parameters</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Parameter</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Default</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { param: "n_images", desc: "Number of image pairs used for disparity estimation", def: "20" },
                    { param: "window_size", desc: "Correlation window size (pixels)", def: "64" },
                    { param: "overlap", desc: "Window overlap percentage", def: "50.0" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-mono text-soton-blue">{row.param}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.desc}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.def}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Output Parameters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Estimated Parameters</h4>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li><strong>z_offset:</strong> Laser sheet Z-offset (mm)</li>
                  <li><strong>tilt_x:</strong> Tilt about X-axis (radians)</li>
                  <li><strong>tilt_y:</strong> Tilt about Y-axis (radians)</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Quality Metrics</h4>
                <ul className="text-green-700 space-y-1 text-sm">
                  <li><strong>RMS disparity:</strong> Residual disparity in dewarped pixels. Judge the drop from the first iteration to the last, not the value</li>
                  <li><strong>Iteration count:</strong> Refinement iterations, capped at 10</li>
                  <li><strong>Convergence status:</strong> A test on the per-iteration corrections (Z under 0.1 dewarped px, tilts under 0.01 degrees), never before iteration 2. It is not a test on the RMS</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>There is no pass/fail number, deliberately.</strong> Check three things:
                it converged inside the cap; the disparity fell substantially between the first
                and last iteration (<code className="bg-yellow-100 px-1 rounded">fig1_convergence.png</code>);
                and <code className="bg-yellow-100 px-1 rounded">z_offset</code> is physically
                plausible for your sheet. A run that converges after two iterations with an
                unchanged RMS has corrected nothing.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Complete stereo calibration on the Stereo tab",
                "Open the Self-Calibration panel below the stereo model results",
                "Select the PIV dataset (base path) providing the particle images",
                "Set number of images, window size, and overlap",
                "Click \"Run Self-Calibration\" to start the iterative process",
                "Review convergence history, final RMS disparity, and the diagnostic figures",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Storage and Application</h3>
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-4">
              <p className="text-blue-700 text-sm">
                The correction is baked into both cameras&apos; extrinsics: the recovered sheet becomes the
                model&apos;s Z = 0 plane and <code className="bg-blue-100 px-1 rounded">stereo_model_pinhole.mat</code> is
                overwritten in place. Its <code className="bg-blue-100 px-1 rounded">self_cal</code> block records the total
                sheet offset and tilt, the last run&apos;s correction, and how many runs have been baked --
                not a sidecar file and not <code className="bg-blue-100 px-1 rounded">config.yaml</code>. Running again refines the
                bake; the panel shows that run&apos;s correction and the total separately. Stereo
                reconstruction needs no extra step. Regenerating the stereo model clears the bake -- re-run
                self-calibration after recalibrating. There is one sheet per stereo model, so every
                dataset applied with that model uses it.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Diagnostic Output</h3>
            <p className="text-gray-700 mb-2">
              Up to seven diagnostic figures plus <code className="bg-gray-100 px-1 rounded text-sm">correlation_planes.mat</code>{' '}
              are written beside the model, shareable with the dataset. The first is always drawn; the others
              only when their data exists, and a re-run replaces the earlier set.
            </p>
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
              &lt;calibration_source&gt;/calibration/stereo_&lt;board&gt;_cam1_cam2/figures/self_cal/
            </div>
          </Section>

          {/* CLI */}
          <Section title="CLI Usage" icon={<Terminal size={32} />} id="cli">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Stereo calibration uses two CLI steps: <strong>detect</strong> targets to generate
              a stereo model, then <strong>apply-stereo</strong> to reconstruct 3D velocities. The
              board kind comes from the source&apos;s settings.yaml; there is no board flag.{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">detect-stereo</code> also takes{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--image-format</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--dt</code> and the ChArUco geometry overrides{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--squares-h</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--squares-v</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--square-size</code> (metres),{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--marker-ratio</code>,{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--aruco-dict</code> and{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">--min-corners</code>, which are refused on a
              dot board (see the <a href="/manual/cli-reference" className="underline">CLI Reference</a>).
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Step 1: Generate Stereo Model</h3>
            <CodeBlock
              title="Detection Commands"
              code={`# Stereo detection on the board in settings.yaml: ChArUco, or a flat
# dot board (a preset, or a custom board with the clicks saved by the
# GUI). The datum clicks the GUI saved on the pair's first camera,
# else the typed origin, place the frame. A stepped board is refused:
# use the GUI.
pivtools-cli detect-stereo

# Specify the camera pair explicitly
pivtools-cli detect-stereo --camera-pair 1,2`}
            />

            <h3 className="text-xl font-bold text-gray-900 mb-3">Step 2: Reconstruct 3D Velocity</h3>
            <CodeBlock
              title="Apply Stereo Calibration"
              code={`# Reconstruct every configured path (like the GUI)
pivtools-cli apply-stereo --all-paths

# Specify the camera pair explicitly
pivtools-cli apply-stereo --camera-pair 1,2 --all-paths

# Choose the resample kernel
pivtools-cli apply-stereo --interpolator lanczos --all-paths

# The same through apply-calibration
pivtools-cli apply-calibration --method stereo --all-paths`}
            />

            <h3 className="text-xl font-bold text-gray-900 mb-3">Step 3: Self-Calibration (Optional)</h3>
            <CodeBlock
              title="Self-Calibration Command"
              code={`# Run self-calibration to correct laser-sheet misalignment
# (--base-path-idx selects the PIV dataset providing particle images)
pivtools-cli self-calibrate --camera-pair 1,2 \\
  --base-path-idx 0 --n-images 20 --window-size 64 --overlap 50`}
            />

            <h3 className="text-xl font-bold text-gray-900 mb-4">apply-stereo Options</h3>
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
                    { flag: "--source", desc: "Calibration source dir (where the models live)", def: "From config" },
                    { flag: "--camera-pair", desc: "Camera pair as \"1,2\"", def: "rig.camera_pair in settings.yaml" },
                    { flag: "--dt", desc: "Time between frames (seconds)", def: "The dt stamped in the model" },
                    { flag: "--all-paths", desc: "Derive every base_path from config (like the GUI)", def: "off" },
                    { flag: "--type-name", desc: "PIV result type for --all-paths: instantaneous or ensemble", def: "rig.piv_type in settings.yaml" },
                    { flag: "--interpolator", desc: "Resample kernel: linear, cubic or lanczos", def: "rig.interpolator in settings.yaml" },
                    { flag: "--z-world, --tilt-x, --tilt-y", desc: "Light-sheet plane Z (mm) and tilts (rad)", def: "The stored self-calibration, else 0 (the world Z = 0 plane)" },
                    { flag: "--model-type", desc: "Which stereo record to load when several exist in the model dir", def: "pinhole" },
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

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>Apply refuses rather than continuing silently</strong> when the two cameras have different
                vector frame sets, when no vector files match, or when an ensemble pass has no coordinates entry.
                The error says which.
              </p>
              <p className="text-yellow-700 text-sm mt-2">
                Every apply reads the source&apos;s settings.yaml, which gives the interpolator, the camera pair and the
                result type, so a source with no settings.yaml is refused whatever the flags:
                &quot;apply-stereo: No calibration settings for source &apos;D:\data\calib&apos; (expected
                D:\data\calib\calibration\settings.yaml). Open this source in the GUI Calibration tab (which seeds and
                saves settings) or run &apos;pivtools-cli init-settings --source &quot;D:\data\calib&quot;&apos; and fill in
                the required fields.&quot;{' '}
                <code className="bg-yellow-100 px-1 rounded">apply-calibration --all-paths</code> with the stereo method
                is refused the same way, with &quot;apply-calibration:&quot; in front.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Complete Workflow</h3>
            <CodeBlock
              title="Full Stereo PIV Workflow"
              code={`# 1. Generate the stereo model (board from settings.yaml; stepped via GUI)
pivtools-cli detect-stereo

# 2. Run PIV processing for both cameras
pivtools-cli instantaneous

# 3. Reconstruct 3D velocities
pivtools-cli apply-stereo --camera-pair 1,2 --all-paths

# 4. Compute statistics on stereo data
pivtools-cli statistics --source-endpoint stereo`}
            />
          </Section>

          {/* YAML */}
          <Section title="Complete YAML Reference" icon={<FileText size={32} />} id="yaml">
            <YamlDropdown
              title="Full Stereo Calibration Configuration"
              defaultOpen={true}
              code={`# ============================================================
# config.yaml -- a four-key pointer, nothing more.
# Anything else under calibration: is refused at read.
# ============================================================
calibration:
  calibration_sources:
    - /data/experiment/calibration
  source_idx: 0
  active: stereo                # planar | stereo | scale_factor

# ============================================================
# <source>/calibration/settings.yaml
# Seed it with: pivtools-cli init-settings --source <dir>
# Excerpt: a file is refused unless it holds every key init-settings
# writes, and a file made by an older PIVTOOLs is refused (recalibrate).
# ============================================================
image:
  image_format: calib_%03d.tif  # must be set before reading images
  image_type: standard          # must be set before reading images
  n_views: 15                   # calibration views (NOT images.num_images)
  zero_based_indexing: false
  use_camera_subfolders: false  # .im7 only
  camera_subfolders: []         # explicit names; empty means Cam1, Cam2

rig:
  camera_pair: [1, 2]
  dt: 0.0006                    # must be set before generating a model; never defaulted
  datum_frame: 1                # 1-based
  interpolator: lanczos         # linear | cubic | lanczos
  piv_type: instantaneous

fit:
  distortion_model: standard
  fix_aspect_ratio: true        # forces fx == fy
  fix_k2: true                  # applies to 1 or 2 views only
  use_release_object: false     # calibrateCameraRO per camera
  self_cal_n_images: 20

# One board per source, shared by the Planar and Stereo tabs.
# null until picked: a preset, a custom dot board or a ChArUco board.
board:
  kind: preset
  preset: lavision-309-15-3
  geometry: { ... }             # the copied plate drawing

methods:
  stereo:
    stereo_config: auto         # stepped boards: auto | same_side | transmission
  charuco:
    min_corners: 6

# Clicks, skipped views, the typed origin, detections and
# self-calibration results are in neither file -- they live in the
# model record + inputs.mat sidecar.`}
            />

            <div className="mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">GUI to YAML Field Mapping</h4>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">GUI Control</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">YAML Field</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Values</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { gui: "Set as Active", yaml: "config.yaml -> calibration.active", values: "stereo; required (missing or unknown stops with an error)" },
                      { gui: "Camera 1", yaml: "settings.yaml -> rig.camera_pair[0]", values: "Integer (1-based); sets the world frame" },
                      { gui: "Camera 2", yaml: "settings.yaml -> rig.camera_pair[1]", values: "Integer (1-based)" },
                      { gui: "Δt (seconds)", yaml: "settings.yaml -> rig.dt", values: "Float (seconds); required, never defaulted" },
                      { gui: "Datum view", yaml: "settings.yaml -> rig.datum_frame", values: "Integer (1-based), 1 or more" },
                      { gui: "Calibration board", yaml: "settings.yaml -> board", values: "A preset, a custom dot board or a ChArUco board (see Boards on the Planar page)" },
                      { gui: "Minimum corners", yaml: "settings.yaml -> methods.charuco.min_corners", values: "Integer; default 6" },
                      { gui: "Hold k2 at 0 (the r⁴ radial distortion term)", yaml: "settings.yaml -> fit.fix_k2", values: "Boolean, default true; applies and is shown only below 3 views" },
                      { gui: "Stereo arrangement", yaml: "settings.yaml -> methods.stereo.stereo_config", values: "auto, same_side, or transmission (stepped boards)" },
                    ].map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 text-sm text-gray-900">{row.gui}</td>
                        <td className="px-6 py-4 text-sm font-mono text-soton-blue">{row.yaml}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{row.values}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
            <h3 className="text-3xl font-bold mb-4">Next: Create Visualisation Videos</h3>
            <p className="text-gray-300 mb-6 text-lg">
              Visualise your calibrated velocity fields with animated videos.
            </p>
            <a
              href="/manual/video-maker"
              className="inline-block bg-soton-gold text-soton-darkblue px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Continue to Video Maker
            </a>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
