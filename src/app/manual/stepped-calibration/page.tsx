'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import {
  Box,
  FileText,
  Grid3X3,
  Terminal,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Info,
  Crosshair,
  Eye,
  Wrench,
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

export default function SteppedCalibrationPage() {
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
              Stepped Board <span className="text-soton-gold">Calibration</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Calibrate stereo or single-camera setups using a stepped board -- a physical
              target with two Z-levels that provides genuine depth information for robust 3D camera models.
            </p>
          </motion.div>

          {/* Overview */}
          <Section title="Overview" icon={<Box size={32} />} id="overview">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              A stepped calibration board is a physical target with dots on two levels at
              different Z heights, separated by a known step (typically 1&ndash;5 mm). When a
              camera images this board, it sees dots at two distinct depths in a single frame --
              giving genuine 3D point correspondences that break the focal-length / translation
              ambiguity that plagues single-plane calibration at PIV magnification.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              A stepped board is picked like any other board, and both calibration tabs use it:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Tab</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">calibration.active</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Best For</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Output</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="bg-white">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Planar</td>
                    <td className="px-6 py-4 text-sm font-mono text-soton-blue">planar</td>
                    <td className="px-6 py-4 text-sm text-gray-600">One camera, or a multi-camera rig solved jointly; 2C vectors</td>
                    <td className="px-6 py-4 text-sm text-gray-600">3D polynomial (default) or pinhole, per camera; pinhole only on two or more cameras</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">Stereo</td>
                    <td className="px-6 py-4 text-sm font-mono text-soton-blue">stereo</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Two-camera 3D velocity (transmission or same-side)</td>
                    <td className="px-6 py-4 text-sm text-gray-600">Stereo model + per-camera pinhole</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Metrics</h3>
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
                    { metric: "Per-camera RMS", desc: "Reprojection error per camera (pixels). In stereo the two cameras are fitted separately and the stereo pose is composed from them, so these are the only reprojection numbers it produces. Screening only: a low value does not show the parameters are determined", target: "< 0.5 px" },
                    { metric: "Dots per level", desc: "How many dots the detector put on the near and the far level, per view and camera", target: "Both levels well populated" },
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
            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-purple-600" size={18} />
                <strong className="text-purple-800">Why Stepped Boards?</strong>
              </div>
              <p className="text-purple-700 text-sm">
                At PIV magnification, a standard single-plane calibration board provides very weak
                depth information -- the camera sees an almost perfectly flat field. This creates a
                mathematical ambiguity between focal length (fx) and Z-translation (tz) that can cause
                calibration errors of 3% or more. The stepped board solves this by presenting dots at
                two known Z-levels in every frame, providing real depth variation that constrains
                all camera parameters simultaneously.
              </p>
            </div>
          </Section>

          {/* Board Geometry */}
          <Section title="Board Geometry" icon={<Grid3X3 size={32} />} id="board-geometry">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Pick the board in the Board section of the Planar or Stereo tab. The two-level
              LaVision presets need nothing typed: picking one copies its plate drawing into
              settings.yaml. Any other stepped board is a <strong>Custom dot board</strong> with{' '}
              <strong>Two levels (stepped board)</strong> switched on.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Board</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Dot spacing</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Step height</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Plate thickness</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { board: "LaVision 309-15-3 (preset)", pitch: "15 mm", step: "3 mm", thick: "14.8 mm" },
                    { board: "LaVision Type 11 (preset)", pitch: "10 mm", step: "2 mm", thick: "11.8 mm" },
                    { board: "LaVision Type 7 (preset)", pitch: "5 mm", step: "1 mm", thick: "5.8 mm" },
                    { board: "Custom dot board, Two levels on", pitch: "Dot spacing (mm)", step: "Step height (mm)", thick: "Plate thickness (mm), only for a camera behind the board" },
                  ].map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.board}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.pitch}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.step}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row.thick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 mb-4">
              A custom stepped board also needs the dot diameter and a <strong>Level offset (mm)</strong>,
              the in-plane shift of the far level&apos;s dots from the near level&apos;s. Both are
              required. Nothing is guessed from the dot spacing, so measure the offset on the plate.
            </p>
            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-blue-600" size={18} />
                <strong className="text-blue-800">Measurement Precision</strong>
              </div>
              <p className="text-blue-700 text-sm">
                The step height is critical for accuracy. Measure a custom board with a micrometer, not
                calipers. A 0.1 mm error in the step propagates into all Z-depth estimates and affects
                stereo reconstruction quality.
              </p>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">How Z-Levels Are Computed</h3>
            <p className="text-gray-700 mb-4">
              The detector puts every dot on the <strong>near level</strong> (nearer the camera) or
              the <strong>far level</strong>, read from the board drawing; nothing is labelled by
              hand. World Z comes from the drawing: the world origin sits on a dot, Z = 0 is that
              dot&apos;s level, and the other level is one step away. +Z leaves the board&apos;s front face,
              as in DaVis. On a preset with no clicks the origin is the plate&apos;s own origin dot on its
              front level, even when camera 1 sees the back face; with clicks it is the clicked origin
              dot. In a <strong>transmission</strong>{' '}
              rig camera 2 views the back face, so its levels are placed through the plate
              thickness.
            </p>
            <YamlDropdown
              title="<source>/calibration/settings.yaml - a custom stepped board"
              code={`rig:
  dt: 5.0e-06                   # must be set before generating a model
  camera_pair: [1, 2]
  datum_frame: 1                # 1-based
board:
  kind: custom_dot
  pitch_mm: 5.0
  dot_diameter_mm: 1.0
  stepped: true
  step_mm: 3.0
  level_offset_mm: 2.5          # required: shift of the far level's dots
  thickness_mm: 14.8            # only for a camera behind the board
methods:
  stereo:
    stereo_config: auto         # auto | same_side | transmission`}
            />
          </Section>

          {/* Labelling and clicks */}
          <Section title="Labelling and Clicks" icon={<Crosshair size={32} />} id="fiducials">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              A preset&apos;s fiducial marks label every view the detector can see them in; those
              views need no clicks. A view where they are not seen, and every view of a custom board
              (which has no fiducials), shows <strong>needs 3 clicks</strong> in its status row.
              Click only those views, or skip them. On the Type 11 and Type 7 plates the marks are a
              triangle and a square side by side near the middle: keep both in view and in focus,
              with at least 45 pixels between neighbouring dots of a row.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
                <div className="text-2xl font-bold text-blue-600 mb-1">1</div>
                <h5 className="font-semibold text-gray-900 mb-1">Origin</h5>
                <p className="text-gray-600 text-sm">The dot that becomes the world origin; say whether it is on the near or the far level</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center border border-green-200">
                <div className="text-2xl font-bold text-green-600 mb-1">2</div>
                <h5 className="font-semibold text-gray-900 mb-1">+X</h5>
                <p className="text-gray-600 text-sm">A dot along one grid line from the origin, on the origin&apos;s level</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
                <div className="text-2xl font-bold text-purple-600 mb-1">3</div>
                <h5 className="font-semibold text-gray-900 mb-1">+Y</h5>
                <p className="text-gray-600 text-sm">A dot up the board&apos;s front face along the other grid line, on the origin&apos;s level: counter-clockwise from +X on the screen when the camera sees the front face, clockwise when it sees the back face</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              Each click snaps to its dot, so you don&apos;t need pixel-perfect accuracy; a click
              more than half the dot spacing from any dot is refused. The clicks are stored with
              the drawing label of each dot in the model&apos;s{' '}
              <code className="bg-gray-100 px-1 rounded text-sm">inputs.mat</code> sidecar, never in
              YAML, so reopening the tab restores them.
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="text-yellow-600" size={18} />
                <strong className="text-yellow-800">Clicks that are refused</strong>
              </div>
              <p className="text-yellow-700 text-sm">
                A +X or +Y click on the other level; +X and +Y along the same grid line; a mirrored
                set (+X × +Y pointing into the board&apos;s front face); and a set whose turn on the
                screen disagrees with the face the camera sees. Each is refused with the reason on the view&apos;s row, so
                click again.
              </p>
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-700 text-sm">
                <strong>Camera 1 behind a two-sided preset.</strong> Without clicks the datum view takes
                the plate&apos;s own frame, as DaVis does: +Z leaves the front face, so it points away
                from camera 1, and Z = 0 is the front face&apos;s origin level. The levels camera 1 sees
                sit at Z = -14.8 and -11.8 mm on the 309-15-3, -11.8 and -9.8 mm on the Type 11, and -5.8 and -4.8 mm on the Type 7, so
                set the light-sheet Z (--z-world when applying) to the face your sheet is on. A custom stepped board seen from behind is refused, because only
                its front is drawn.
              </p>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Detection Overlay</h3>
            <p className="text-gray-700 mb-4">
              The calibration image viewer shows detected dots on every view, coloured by level:{' '}
              <strong>blue = near</strong>, <strong>red = far</strong>. On the datum view the origin,
              +X and +Y markers are also shown.
            </p>
          </Section>

          {/* Stereo Workflow */}
          <Section title="Stereo Workflow" icon={<Eye size={32} />} id="stereo-workflow">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Stepped stereo calibration builds a complete stereo model from two cameras viewing a
              stepped board at one or more poses, on the Stereo tab. It works with both{' '}
              <strong>same-side</strong> (cameras on the same side) and <strong>transmission</strong>{' '}
              (cameras on opposite sides) setups. The two cameras are tied at the datum view. Where
              either camera needs clicks there, click the same three physical dots (origin, +X and +Y)
              in both cameras. A transmission pair sees opposite faces, so it can be tied only by the
              plate&apos;s fiducials (see <a href="/manual/stereo-calibration#stereo-tab" className="underline">The Stereo Tab</a>).
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-4">GUI Workflow</h3>
            <ol className="space-y-2 mb-6">
              {[
                "Pick the camera pair (camera 1 sets the world frame) and configure the calibration images (see Picking the images on the planar calibration page)",
                "Pick the stepped board and the datum view",
                "Detect both cameras; each view gets a status row with its dots per level",
                "Click or skip any view that needs clicks",
                "Leave Stereo arrangement on Auto, or state same side or transmission",
                "Set Δt and click \"Generate stereo model\"",
                "Review per-camera RMS error, relative angle, and baseline distance (there is no joint stereo RMS: the pose is composed, not refitted)",
                "Click \"Reconstruct 3D vectors\" to apply stereo calibration to PIV data; the progress bar shows the dt used and where it came from",
                "Click \"Set as Active\" to make stereo the active calibration method",
              ].map((step, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-soton-blue text-white text-sm flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Stereo Arrangement</h3>
            <p className="text-gray-700 mb-4">
              With <code className="bg-gray-100 px-1 rounded text-sm">methods.stereo.stereo_config: auto</code>{' '}
              (the default), same side or transmission is read from the detections: which face of the
              plate each camera sees. Setting <code className="bg-gray-100 px-1 rounded text-sm">same_side</code>{' '}
              or <code className="bg-gray-100 px-1 rounded text-sm">transmission</code> states it, and a stated
              arrangement the detections contradict is refused rather than overridden.
            </p>
            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-400 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-purple-600" size={18} />
                <strong className="text-purple-800">Why Not cv2.stereoCalibrate?</strong>
              </div>
              <p className="text-purple-700 text-sm">
                In a transmission setup, each camera sees a different face of the board at a different
                Z-plane -- there are no common 3D points visible to both cameras. OpenCV&apos;s{' '}
                <code className="bg-purple-100 px-1 rounded">stereoCalibrate</code> requires common
                points. Instead, PIVTools derives the stereo pose from each camera&apos;s own pose in the
                shared plate frame and computes R_stereo = R2 @ R1.T, T_stereo = t2 - R_stereo @ t1.
              </p>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Output Directory</h3>
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
&lt;calibration_source&gt;/calibration/stereo_&lt;board&gt;_cam1_cam2/   (board = stepped)<br />
              ├── model/stereo_model_pinhole.mat<br />
              ├── model/inputs.mat&nbsp;&nbsp;&nbsp;&nbsp;# detections, clicks and skipped views<br />
              └── figures/
            </div>
          </Section>

          {/* Planar Workflow */}
          <Section title="Planar Workflow" icon={<Box size={32} />} id="planar-workflow">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The steps below are for one camera. The default model is the 3D polynomial, fitted on the
              datum view&apos;s two levels (at least 20 labelled dots); pinhole is the alternative, with
              5 or more views suggested. With two or more cameras the Planar tab solves the rig jointly on
              a stepped board too, with the pinhole model only (the multi-camera polynomial maps one plane per
              camera), and a camera with 1 or 2 labelled images holds k2 at 0 unless you untick{' '}
              <strong>Hold k2 at 0 (the r⁴ radial distortion term)</strong>: see{' '}
              <a href="/manual/planar-calibration#multi-camera" className="underline">Two or More Cameras</a>.
            </p>
            <ol className="space-y-2 mb-6">
              {[
                "Configure the calibration images and pick the stepped board",
                "Pick the camera and the datum view, then press Detect dots",
                "Click or skip any view that needs clicks",
                "Keep Polynomial (a 3D polynomial on this board) or choose Pinhole",
                "Set Δt and, if the datum view has no clicks, the origin in mm; click \"Calibrate camera N\"",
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
            <div className="text-xs text-gray-600 font-mono bg-gray-50 rounded p-3 mb-4">
              &lt;calibration_source&gt;/calibration/Cam1/stepped_planar/<br />
              └── model/model_polynomial3d.mat   (or model_pinhole.mat)
            </div>
          </Section>

          {/* CLI */}
          <Section title="CLI Usage" icon={<Terminal size={32} />} id="cli">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                <strong>Stepped-board detection has no command-line equivalent.</strong> The detect
                commands, <code className="bg-yellow-100 px-1 rounded">detect-joint</code> included, read
                the board from settings.yaml and refuse a stepped board with &quot;calibrate a stepped board
                in the GUI&quot;. Calibrate on the Planar tab (one camera or a multi-camera rig) or the Stereo
                tab.
                Once a model is saved, the CLI can apply it like any other.
              </p>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              After the model exists, the rest of the pipeline is ordinary CLI work:
            </p>
            <CodeBlock
              title="End-to-End Stepped Stereo"
              code={`# 1. Calibrate on the Stereo tab in the GUI, then:
pivtools-cli instantaneous                 # PIV for both cameras
pivtools-cli apply-stereo --all-paths      # 3D reconstruction
pivtools-cli statistics --source-endpoint stereo

# A planar stepped model applies with
pivtools-cli apply-calibration --method planar --all-paths`}
            />
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <p className="text-blue-800 text-sm">
                <code className="bg-blue-100 px-1 rounded">apply-stereo</code> takes no board flag: the
                board comes from settings.yaml. It exits with an error unless you give it{' '}
                <code className="bg-blue-100 px-1 rounded">--all-paths</code> or an explicit directory set.
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Self-calibration is available for stepped models on the Stereo tab, but{' '}
              <code className="bg-gray-100 px-1 rounded">pivtools-cli self-calibrate</code> refuses a
              stepped board, so there is no headless route to it here either.
            </p>
          </Section>

          {/* YAML Reference */}
          <Section title="Configuration Reference" icon={<FileText size={32} />} id="yaml">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                <strong>Almost nothing lives in config.yaml.</strong> The <code className="bg-yellow-100 px-1 rounded">calibration:</code> block
                is a four-key pointer, and anything else written under it is refused when the config is read. The
                board, the rig <code className="bg-yellow-100 px-1 rounded">dt</code>, and the image
                settings all live in a per-source sidecar at <code className="bg-yellow-100 px-1 rounded">&lt;source&gt;/calibration/settings.yaml</code>.
                Create one with <code className="bg-yellow-100 px-1 rounded">pivtools-cli init-settings --source &lt;dir&gt;</code> or
                by filling in the calibration tab in the GUI. We recommend recalibrating after upgrading PIVTOOLs (a settings.yaml
                or model made by an older PIVTOOLs is refused with a message asking you to recalibrate).
              </p>
            </div>
            <YamlDropdown
              title="config.yaml - the pointer block"
              defaultOpen={true}
              code={`calibration:
  calibration_sources:
    - /data/experiment/calibration
  source_idx: 0
  active: stereo                # or planar`}
            />
            <YamlDropdown
              title="<source>/calibration/settings.yaml - stepped stereo"
              defaultOpen={true}
              code={`# Excerpt: a file is refused unless it holds every key init-settings writes.
image:
  image_format: calib%05d.tif   # must be set before reading images
  image_type: standard          # must be set before reading images
  n_views: 19
rig:
  camera_pair: [1, 2]
  dt: 0.0006                    # must be set before generating a model
  datum_frame: 1                # 1-based
  interpolator: lanczos
board:
  kind: preset
  preset: lavision-309-15-3     # or lavision-type-11, lavision-type-7, or a custom_dot board
  geometry: { ... }             # the copied plate drawing
methods:
  planar:
    model_type: polynomial      # a 3D polynomial on a stepped board; or pinhole
  stereo:
    stereo_config: auto         # auto reads it from the detections`}
            />
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-6">
              <p className="text-blue-800 text-sm">
                <strong>Your clicks are not stored in YAML.</strong> Clicks, the origin level and the
                skipped views are written to an <code className="bg-blue-100 px-1 rounded">inputs.mat</code> sidecar
                next to the saved model, so reopening the tab restores exactly what you picked.
              </p>
            </div>
          </Section>

          {/* Troubleshooting */}
          <Section title="Troubleshooting" icon={<Wrench size={32} />} id="troubleshooting">
            <div className="space-y-4">
              {[
                {
                  problem: "A view is refused",
                  solution: "Read the reason on its status row. The detector refuses a view rather than mislabel it. Check the board picked matches the plate, that illumination is even across both levels, and that the board surface is clean. Poses with strong foreshortening (> 18 degrees rotation) may lose dots at the edges."
                },
                {
                  problem: "One level recovers far fewer dots than the other",
                  solution: "Check the focus and lighting on that level, and on a custom board check the step height and level offset against the plate."
                },
                {
                  problem: "Calibrate stays disabled",
                  solution: "A view still needs clicks. Click it or skip it: every view that needs clicks must be resolved before the fit."
                },
                {
                  problem: "Per-camera RMS error > 1.0 px",
                  solution: "On a custom board the step height may be wrong -- verify with a micrometer. Also check that both cameras can resolve individual dots clearly. Blurred or underexposed images increase RMS. If both per-camera values are low but the baseline or relative angle disagrees with the rig, the pose set is the problem, not the fit."
                },
                {
                  problem: "Focal length (fx) error is large",
                  solution: "Too few poses. Use at least 5-6 different target positions with varied angles. The multi-image Zhang initialization needs multiple homographies to robustly estimate intrinsics."
                },
                {
                  problem: "The stereo pair is refused for its labelling",
                  solution: "At the datum view both cameras must name the same dots: by the plate's fiducials, or by clicks on the same three dots (origin, +X and +Y) in both cameras. The refusal names the view and the reason. Cameras that see opposite faces can be tied only by the fiducials."
                },
                {
                  problem: "The stated stereo arrangement is refused",
                  solution: "The detections show the other arrangement. Set methods.stereo.stereo_config back to auto, or check which face each camera really sees."
                },
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <h4 className="font-semibold text-gray-900 mb-2">{item.problem}</h4>
                  <p className="text-gray-600 text-sm">{item.solution}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-soton-blue to-soton-darkblue rounded-xl p-8 text-white text-center"
          >
            <h3 className="text-3xl font-bold mb-4">Next: View Your Results</h3>
            <p className="text-gray-300 mb-6 text-lg">
              After calibration, visualise your velocity fields and compute statistics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/manual/stereo-calibration#reconstruction"
                className="inline-block bg-soton-gold text-soton-darkblue px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
              >
                3D Reconstruction
              </a>
              <a
                href="/manual/results-viewer"
                className="inline-block bg-white/10 text-white border border-white/30 px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors duration-200"
              >
                Results Viewer
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
