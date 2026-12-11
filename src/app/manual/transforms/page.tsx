'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import {
  RotateCw,
  FileText,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Move,
  Terminal,
  Monitor,
  Info,
  ArrowRight,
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

export default function TransformsPage() {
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
              Vector <span className="text-soton-gold">Transforms</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Rotate, flip, and scale PIV vector fields to correct camera orientations,
              align multi-camera setups, or convert between unit systems.
            </p>
          </motion.div>

          {/* Overview */}
          <Section title="Overview" icon={<RotateCw size={32} />} id="overview">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Transforms modify <code className="bg-gray-100 px-2 py-1 rounded text-sm">.mat</code> files directly.
              The original data is kept for undo as a sibling key inside the same file --
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">piv_result_original</code>,
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">ensemble_result_original</code>,
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">coordinates_original</code> -- not as a separate file.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h4>
                <FeatureList items={[
                  "Calibrated instantaneous, ensemble, or merged data",
                  "Not applicable to statistics output, uncalibrated data or stereo (3C) fields (not supported yet). The viewer disables Transforms on uncalibrated and stereo views and says why",
                ]} />
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Behaviours</h4>
                <FeatureList items={[
                  "Positions, velocities and Reynolds stresses move together, so the field is the same flow seen turned or mirrored",
                  "A rotation keeps the vorticity; a flip reverses its sign",
                  "Coordinates file updated alongside vector data",
                  "Redundant operations automatically simplified",
                ]} />
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="text-yellow-600" size={20} />
                <h4 className="text-lg font-semibold text-yellow-800">Transforms are Permanent</h4>
              </div>
              <p className="text-yellow-700 text-sm">
                Transforms write directly to your .mat files. Apply transforms <strong>before</strong> merging
                and statistics. After transforming, recalculate any existing statistics.
              </p>
            </div>
          </Section>

          {/* Operations */}
          <Section title="Operations" icon={<Move size={32} />} id="operations">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              A flip or rotation turns or mirrors the whole field about the coordinate origin (x = 0, y = 0). Every
              grid point moves to its new position, and the velocity at that point turns or mirrors with it, so the
              arrows on screen keep pointing along the flow. The Reynolds stresses follow the velocity: a quarter turn
              swaps UU and VV, and any flip or quarter turn changes the sign of UV. A half turn is exactly a vertical
              flip followed by a horizontal one.
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Operation</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Positions</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Velocity</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Stresses</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { op: 'flip_ud', desc: 'Mirror up-down', pos: '(x, y) becomes (x, -y)', vel: '(ux, uy) becomes (ux, -uy)', stress: 'UV changes sign' },
                    { op: 'flip_lr', desc: 'Mirror left-right', pos: '(x, y) becomes (-x, y)', vel: '(ux, uy) becomes (-ux, uy)', stress: 'UV changes sign' },
                    { op: 'rotate_90_cw', desc: 'Turn 90 degrees clockwise', pos: '(x, y) becomes (y, -x)', vel: '(ux, uy) becomes (uy, -ux)', stress: 'UU and VV swap; UV changes sign' },
                    { op: 'rotate_90_ccw', desc: 'Turn 90 degrees anticlockwise', pos: '(x, y) becomes (-y, x)', vel: '(ux, uy) becomes (-uy, ux)', stress: 'UU and VV swap; UV changes sign' },
                    { op: 'rotate_180', desc: 'Turn 180 degrees, the same as flip_ud then flip_lr', pos: '(x, y) becomes (-x, -y)', vel: '(ux, uy) becomes (-ux, -uy)', stress: 'Unchanged' },
                    { op: 'swap_ux_uy', desc: 'Swap the ux and uy components', pos: 'Unchanged', vel: '(ux, uy) becomes (uy, ux)', stress: 'UU and VV swap' },
                    { op: 'invert_ux_uy', desc: 'Negate ux and uy', pos: 'Unchanged', vel: '(ux, uy) becomes (-ux, -uy)', stress: 'Unchanged' },
                    { op: 'invert_ux', desc: 'Negate ux only', pos: 'Unchanged', vel: '(ux, uy) becomes (-ux, uy)', stress: 'UV changes sign' },
                    { op: 'invert_uy', desc: 'Negate uy only', pos: 'Unchanged', vel: '(ux, uy) becomes (ux, -uy)', stress: 'UV changes sign' },
                    { op: 'scale_velocity:<factor>', desc: 'Multiply velocities by factor', pos: 'Unchanged', vel: 'Multiplied by factor', stress: 'Multiplied by factor squared' },
                    { op: 'scale_coords:<factor>', desc: 'Multiply coordinates by factor', pos: 'Multiplied by factor', vel: 'Unchanged', stress: 'Unchanged' },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-mono text-soton-blue text-sm">{row.op}</td>
                      <td className="px-4 py-3 text-gray-700 text-sm">{row.desc}</td>
                      <td className="px-4 py-3 text-gray-600 text-sm">{row.pos}</td>
                      <td className="px-4 py-3 text-gray-600 text-sm">{row.vel}</td>
                      <td className="px-4 py-3 text-gray-600 text-sm">{row.stress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Simplification */}
            <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-400">
              <div className="flex items-center gap-2 mb-2">
                <Info className="text-blue-600" size={20} />
                <h4 className="text-lg font-semibold text-blue-800">Automatic Simplification</h4>
              </div>
              <p className="text-blue-700 mb-4">
                Redundant operations are reduced using algebraic group properties:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { from: "flip_ud + flip_ud", to: "(no operation)" },
                  { from: "rotate_90_cw x 4", to: "(no operation)" },
                  { from: "flip_ud + flip_lr", to: "rotate_180" },
                  { from: "scale_velocity:1000 + scale_velocity:0.5", to: "scale_velocity:500" },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-lg p-3">
                    <code className="text-gray-600 text-sm">{item.from}</code>
                    <ArrowRight className="inline mx-2 text-gray-400" size={16} />
                    <code className="text-green-600 text-sm">{item.to}</code>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* GUI Workflow */}
          <Section title="GUI Workflow" icon={<Monitor size={32} />} id="gui-workflow">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              In the Results Viewer, expand the Transforms panel to add, preview, and apply operations.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Step</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { step: "1", action: "Select a calibrated instantaneous, ensemble, or merged data source." },
                    { step: "2", action: "Expand the Transforms panel and click operation buttons to build a queue." },
                    { step: "3", action: "The current frame preview updates immediately. One frame holds a preview at a time: a preview started on a second frame while another frame holds one is refused, so apply it to all frames or clear it first." },
                    { step: "4", action: "Click \"Apply to All Frames\". The list on the frame on screen is applied once to every frame of each camera chosen, to the data each frame held before any preview. Each file records the list it now holds, counted from the data the run was made with, and each transformed camera's list in config.yaml is set to that list, so the CLI finds those files already transformed." },
                    { step: "5", action: "Use \"Clear Transforms\" to restore the original data and empty the pending queue." },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 text-sm font-bold text-soton-blue">{row.step}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 mb-3">A frame transformed by an older version</h4>
            <p className="text-gray-700 mb-4">
              A frame given two or more transformations by an older PIVTOOLs, and never applied to all frames, is
              refused when you open, transform or apply from it, because its queue cannot be read exactly. Press
              Clear Transforms on that frame, then build the queue and apply it again.
            </p>
            <CodeBlock title="Results Viewer" code={`C:\\data\\experiment\\calibrated_piv\\1000\\Cam1\\instantaneous\\00001.mat: pending_transformations is saved as a text array, which pads the shorter names with spaces, so the transformations applied to this frame cannot be read exactly. Press Clear Transforms on this frame in the vector viewer, then apply the transformations again.`} />
            <p className="text-gray-700 mt-6 mb-4">
              Runs transformed by an older version must be cleared and transformed again. Older versions moved the
              grid of a flip or rotation without turning the velocities and stresses with it, so the arrows did not
              follow the flow. A frame or coordinates file still holding transforms from an older version is refused,
              by the viewer and by the CLI, until you press Clear Transforms; then apply the transforms again. A run
              an older version already applied to all frames keeps no record of it: re-apply the calibration to
              rebuild the calibrated run, then transform it again.
            </p>
            <CodeBlock title="Results Viewer" code={`C:\\data\\experiment\\calibrated_piv\\1000\\Cam1\\instantaneous\\00001.mat: transformed by an older PIVTOOLs: clear the transforms and apply them again.`} />
          </Section>

          {/* CLI Usage */}
          <Section title="CLI Usage" icon={<Terminal size={32} />} id="cli-usage">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The CLI processes all <code className="bg-gray-100 px-2 py-1 rounded text-sm">active_paths</code> without
              preview. Test your configuration in the GUI first.
            </p>

            <CodeBlock
              title="Transform CLI"
              code={`# Apply transforms from config.yaml
pivtools-cli transform

# Override operations via command line
pivtools-cli transform -o flip_ud,rotate_90_cw

# Transform specific camera
pivtools-cli transform --camera 1

# Transform merged data (one list for the whole Merged tree)
pivtools-cli transform --source-endpoint merged -o flip_lr

# Process specific paths only
pivtools-cli transform -p 0,1`}
            />

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>Running it twice does not stack.</strong> The list is applied to the data the run was
                made with; a preview a frame holds is put back first. A file already transformed with the same
                list (after simplification) is left as it is, and the run reports how many. A file transformed
                with another list is refused, naming the file, the list it holds and the list asked for, and
                nothing in that tree is written: transform it further in the vector viewer, or re-run the step
                that made the run. Every file is checked before any is written.
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400 mb-6">
              <p className="text-blue-700 text-sm">
                <strong>The Merged tree takes one list.</strong> It is one tree for all cameras, so{' '}
                <code className="bg-blue-100 px-1 rounded">--source-endpoint merged</code> applies the one list the
                cameras share in config.yaml. When the cameras hold different lists it is refused, naming each
                camera&apos;s list; give the list with <code className="bg-blue-100 px-1 rounded">-o</code> instead.{' '}
                <code className="bg-blue-100 px-1 rounded">--camera</code> does not combine with the merged source
                and is refused. A source of <code className="bg-blue-100 px-1 rounded">stereo</code> is refused:
                stereo transforms are not supported yet.
              </p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="text-yellow-600" size={20} />
                <h4 className="text-lg font-semibold text-yellow-800">No Preview in CLI</h4>
              </div>
              <p className="text-yellow-700 text-sm">
                CLI transforms are applied immediately to all active paths.
                <strong> Always test on one dataset via the GUI first.</strong>
              </p>
            </div>
          </Section>

          {/* Config */}
          <Section title="Configuration" icon={<FileText size={32} />} id="config">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Transform operations are configured per-camera in config.yaml.
            </p>

            <YamlDropdown
              title="Transforms Configuration"
              defaultOpen={true}
              code={`transforms:
  base_path_idx: 0          # Which base_path (GUI only)
  type_name: instantaneous  # "instantaneous" or "ensemble"
  source_endpoint: regular  # "regular" or "merged" ("stereo" is refused)
  rules_version: 2          # written by PIVTOOLs with every list; do not edit
  cameras:
    1:
      operations:
        - flip_ud
        - rotate_90_cw
    2:
      operations:
        - flip_lr
        - scale_velocity:1000
        - scale_coords:0.001`}
            />

            <div className="mt-8 overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Parameter</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { param: 'base_path_idx', type: 'int', desc: 'Index into base_paths (0-indexed, GUI only)' },
                    { param: 'type_name', type: 'string', desc: '"instantaneous" or "ensemble"' },
                    { param: 'source_endpoint', type: 'string', desc: '"regular" (per-camera) or "merged". "stereo" is refused: stereo transforms are not supported yet' },
                    { param: 'rules_version', type: 'int', desc: 'The transform rules the lists were saved under, written whenever a list is saved. Lists without it, or with an older value, were saved by an older PIVTOOLs and are refused' },
                    { param: 'cameras.N.operations', type: 'list', desc: 'Ordered list of transforms for camera N' },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-mono text-soton-blue text-sm">{row.param}</td>
                      <td className="px-4 py-3 text-gray-600 text-sm">{row.type}</td>
                      <td className="px-4 py-3 text-gray-700 text-sm">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400 mt-6">
              <p className="text-yellow-700 text-sm">
                <strong>Lists saved by an older PIVTOOLs are refused.</strong> Older versions flipped and rotated
                only the arrays, so the same names now transform differently. A non-empty camera list in a
                config.yaml without <code className="bg-yellow-100 px-1 rounded">transforms.rules_version</code>, or
                with an older one, is refused by the viewer and the CLI, naming each list. Clear the list and set
                the transforms again; saving a list then records the current rules.
              </p>
            </div>
            <CodeBlock title="pivtools-cli transform" code={`config.yaml was refused: 1 problem.
  transforms.cameras.1.operations: this transform list was saved by an older PIVTOOLs, whose flips and rotations moved only the arrays: clear it and set the transforms again`} />
          </Section>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-soton-blue to-soton-darkblue rounded-xl p-8 text-white text-center"
          >
            <h3 className="text-3xl font-bold mb-4">Next: Merge Multi-Camera Data</h3>
            <p className="text-gray-300 mb-6 text-lg">
              Combine vector fields from multiple cameras into a single seamless field
              with blended overlaps.
            </p>
            <Link
              href="/manual/merging"
              className="inline-block bg-soton-gold text-soton-darkblue px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              Continue to Merging
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
