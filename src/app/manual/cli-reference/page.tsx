'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import {
  Terminal,
  Play,
  RotateCw,
  Settings,
  Copy,
  CheckCircle,
  ArrowRight,
  ChevronDown,
  AlertTriangle,
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ManualNavigation from '@/components/ManualNavigation';
import { useState } from 'react';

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
      <div className="flex items-center gap-4 mb-6">
        {icon && <div className="text-soton-blue">{icon}</div>}
        <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
      </div>
      {children}
    </motion.section>
  );
};

interface CodeBlockProps {
  children: React.ReactNode;
  title?: string;
}

const CodeBlock = ({ children, title }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    const text = typeof children === 'string' ? children : '';
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      {title && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
          <span className="text-gray-400 text-sm font-medium">{title}</span>
          <button
            onClick={copyCode}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
          </button>
        </div>
      )}
      <pre className="p-4 text-green-400 text-sm font-mono overflow-x-auto">
        {children}
      </pre>
    </div>
  );
};

interface CommandCardProps {
  command: string;
  description: string;
  options?: { flag: string; short?: string; description: string }[];
  examples?: string[];
  link?: string;
}

const CommandCard = ({ command, description, options, examples, link }: CommandCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
      >
        <div className="text-left">
          <code className="text-lg font-mono font-semibold text-gray-900">{command}</code>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <ChevronDown
          className={`text-gray-400 transition-transform duration-200 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
          size={20}
        />
      </button>

      {isExpanded && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          {options && options.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Options</h4>
              <div className="space-y-2">
                {options.map((opt, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <code className="text-green-700 font-mono whitespace-nowrap">
                      {opt.flag}{opt.short ? `, ${opt.short}` : ''}
                    </code>
                    <span className="text-gray-600">{opt.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {examples && examples.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Examples</h4>
              <div className="space-y-2">
                {examples.map((ex, i) => (
                  <CodeBlock key={i}>{ex}</CodeBlock>
                ))}
              </div>
            </div>
          )}

          {link && (
            <Link
              href={link}
              className="inline-flex items-center gap-1 text-sm text-soton-blue hover:text-soton-darkblue font-medium"
            >
              Full documentation <ArrowRight size={14} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default function CLIReferencePage() {
  const commands: CommandCardProps[] = [
    {
      command: 'pivtools-cli init',
      description: 'Create default config.yaml in current directory',
      options: [
        { flag: '--force', short: '-f', description: 'Overwrite existing config.yaml' },
      ],
      examples: [
        'pivtools-cli init',
        'pivtools-cli init --force',
      ],
    },
    {
      command: 'pivtools-cli init-settings',
      description: 'Create the calibration settings sidecar for a source',
      options: [
        { flag: '--source', description: 'Calibration source directory. The sidecar is written to <source>/calibration/settings.yaml' },
      ],
      examples: [
        'pivtools-cli init-settings --source /data/experiment/calibration',
      ],
      link: '/manual/planar-calibration#cli',
    },
    {
      command: 'pivtools-cli instantaneous',
      description: 'Run instantaneous (per-frame) PIV processing',
      options: [
        { flag: '--active-paths', short: '-p', description: 'Comma-separated path indices (e.g., "0,1,2")' },
        { flag: '--camera', short: '-c', description: 'Camera number to process (default: all from config)' },
        { flag: '--overwrite', description: 'Clear every output folder this run writes before starting (the GUI overwrite dialog does the same), whichever PIVTOOLs version wrote it. A folder that a live run is still writing is never cleared, and the refusal names that process. Nor is a folder whose run manifest cannot be read: the refusal says to open the manifest, and to delete the folder by hand if no PIV run is writing it. Without the flag, a run into a folder that already holds results is refused before anything is written' },
      ],
      examples: [
        'pivtools-cli instantaneous',
        'pivtools-cli instantaneous -p 0,1',
        'pivtools-cli instantaneous --overwrite',
      ],
      link: '/manual/piv-processing#cli',
    },
    {
      command: 'pivtools-cli ensemble',
      description: 'Run ensemble PIV (time-averaged correlation)',
      options: [
        { flag: '--active-paths', short: '-p', description: 'Comma-separated path indices' },
        { flag: '--camera', short: '-c', description: 'Camera number to process (default: all from config)' },
        { flag: '--overwrite', description: 'Clear every output folder this run writes before starting, whichever PIVTOOLs version wrote it, except one a live run is still writing or whose run manifest cannot be read. Refused together with resume_from_pass > 0, since a resume needs the folder it would clear' },
        { flag: '--allow-code-change', description: 'Resume (resume_from_pass > 0) a folder that different code started (another PIVTOOLs version, or another git commit when run from a checkout). Without it such a resume is refused, because the earlier and later passes would come from different code' },
      ],
      examples: [
        'pivtools-cli ensemble',
        'pivtools-cli ensemble -p 0',
        'pivtools-cli ensemble --overwrite',
        'pivtools-cli ensemble --allow-code-change',
      ],
      link: '/manual/piv-processing#cli',
    },
    {
      command: 'pivtools-cli detect-charuco',
      description: "Detect the board in the source's settings.yaml (ChArUco or a flat dot board; the name is historic) and generate a mono camera model. It uses the clicks the GUI saved: a dot board's, and on either board the clicks on the camera's datum view, which set the world frame. A stepped board is refused: calibrate it in the GUI",
      options: [
        { flag: '--camera', description: "Camera number (default: rig.camera in the source's settings.yaml)" },
        { flag: '--source', description: 'Calibration source directory (model saved here)' },
        { flag: '--model-type', description: 'pinhole or polynomial (default: methods.planar.model_type)' },
        { flag: '--distortion', description: 'standard | rational | tilted' },
        { flag: '--n-views', description: 'Number of calibration views to use' },
        { flag: '--image-format', description: 'Calibration image format override' },
        { flag: '--squares-h / --squares-v / --square-size / --marker-ratio / --aruco-dict / --min-corners', description: 'ChArUco geometry overrides (square size in metres). Refused on a dot board, whose geometry comes from settings.yaml only' },
        { flag: '--dt', description: 'Frame dt stamped into the model (default: rig.dt)' },
        { flag: '--no-figures', description: 'Skip the archival proof figures saved beside the model' },
        { flag: '--force', description: 'Re-detect even when the stored detections match. The model is always re-solved. An inputs.mat made by an older PIVTOOLs or damaged, otherwise refused, is replaced and its clicks are not used' },
      ],
      examples: [
        'pivtools-cli detect-charuco',
        'pivtools-cli detect-charuco --camera 1',
      ],
      link: '/manual/planar-calibration#cli',
    },
    {
      command: 'pivtools-cli detect-stereo',
      description: "Detect the board in the source's settings.yaml across a stereo pair and generate a stereo model. The same-dot clicks the GUI saved in both cameras tie the views that need them. The datum clicks on the pair's first camera (camera 1 on most rigs), else the typed origin, place the frame. A stepped board is refused: calibrate it in the GUI",
      options: [
        { flag: '--camera-pair', description: 'Camera pair as "1,2" (default: rig.camera_pair in the source\'s settings.yaml, else 1,2)' },
        { flag: '--source', description: 'Calibration source directory' },
        { flag: '--model-type', description: 'pinhole only. Any other value is refused' },
        { flag: '--distortion', description: 'standard | rational | tilted' },
        { flag: '--n-views', description: 'Number of calibration views to use' },
        { flag: '--image-format', description: 'Calibration image format override' },
        { flag: '--squares-h / --squares-v / --square-size / --marker-ratio / --aruco-dict / --min-corners', description: 'ChArUco geometry overrides (square size in metres). Refused on a dot board, whose geometry comes from settings.yaml only' },
        { flag: '--dt', description: 'Frame dt stamped into the model (default: rig.dt)' },
        { flag: '--no-figures', description: 'Skip the archival proof figures' },
        { flag: '--force', description: 'Re-detect even when the stored detections match. The model is always re-solved. An inputs.mat made by an older PIVTOOLs or damaged, otherwise refused, is replaced and its clicks are not used' },
      ],
      examples: [
        'pivtools-cli detect-stereo',
        'pivtools-cli detect-stereo --camera-pair 1,2',
      ],
      link: '/manual/stereo-calibration#cli',
    },
    {
      command: 'pivtools-cli detect-joint',
      description: "Joint multi-camera shared-board solve (DaVis-equivalent) on the board in the source's settings.yaml. It labels the images from what the GUI saved in the joint inputs.mat: the datum clicks on the rig's lowest-numbered camera (camera 1 on most rigs), the ties, the placements and the skipped images, with the world frame on the Datum view (rig.datum_frame in settings.yaml). A ChArUco board, or a preset whose fiducials label every image, needs nothing saved. It lists the images it leaves out: refused images as not usable, and images that need clicks and have no tie or placement as not solved. The pinhole solve always fits the standard lens model with a fixed aspect ratio (fx = fy), as the GUI multi-camera solve does, whatever the settings.yaml fit block says. A stepped board is refused: solve a stepped rig in the GUI",
      options: [
        { flag: '--cameras', description: 'Comma-separated cameras, e.g. "1,2,3" (default: from config)' },
        { flag: '--source', description: 'Calibration source directory' },
        { flag: '--model-type', description: 'pinhole (shared released board) or polynomial' },
        { flag: '--n-views', description: 'Number of calibration views to use' },
        { flag: '--image-format', description: 'Calibration image format override' },
        { flag: '--squares-h / --squares-v / --square-size / --marker-ratio / --aruco-dict / --min-corners', description: 'ChArUco geometry overrides (square size in metres). Refused on a dot board, whose geometry comes from settings.yaml only' },
        { flag: '--dt', description: 'Frame dt stamped into the model (default: rig.dt)' },
        { flag: '--board-release', description: 'Released-board DOF: full3d | z_only | none (default: full3d)' },
        { flag: '--force', description: 'Replace an inputs.mat made by an older PIVTOOLs or damaged, which is otherwise refused. Its saved datum clicks, origin, ties, placements and skips are not used. Every view is always detected' },
      ],
      examples: [
        'pivtools-cli detect-joint',
        'pivtools-cli detect-joint --cameras 1,2,3',
      ],
      link: '/manual/global-coordinates#cli',
    },
    {
      command: 'pivtools-cli scale-factor',
      description: 'Build a scale-factor mono model (uniform pixel -> mm)',
      options: [
        { flag: '--px-per-mm', description: 'Pixels per millimetre (required)' },
        { flag: '--origin', description: 'World-origin pixel as "X Y", image-down (required)' },
        { flag: '--origin-mm', description: 'World (X, Y) mm assigned to the origin pixel (default: 0 0)' },
        { flag: '--camera', description: 'Camera number' },
        { flag: '--source', description: 'Calibration source directory (model saved here)' },
        { flag: '--frame', description: '1-based frame for the proof figure' },
        { flag: '--no-image', description: 'Skip loading a frame entirely (no proof figure), for sources with no calibration images on disk' },
        { flag: '--image-format', description: 'Calibration image filename pattern' },
        { flag: '--dt', description: 'Time between frames (s)' },
        { flag: '--x-dir', description: "Image direction of world +X: right | left | up | down (default: methods.scale_factor.x_dir in the source's settings.yaml)" },
        { flag: '--y-dir', description: "Image direction of world +Y: right | left | up | down (default: methods.scale_factor.y_dir in the source's settings.yaml). With +X it must be a right-handed pair: right/up, left/down, up/left or down/right. A mirrored pair is refused" },
        { flag: '--no-figures', description: 'Skip the proof figure' },
      ],
      examples: [
        'pivtools-cli scale-factor --px-per-mm 20.5 --origin 100 900',
        'pivtools-cli scale-factor --px-per-mm 20.5 --origin 100 900 --x-dir up --y-dir left',
        'pivtools-cli scale-factor --px-per-mm 20.5 --origin 100 900 --dt 0.0006',
        'pivtools-cli scale-factor --px-per-mm 20.5 --origin 100 900 --dt 0.0006 --no-image',
      ],
      link: '/manual/planar-calibration#cli',
    },
    {
      command: 'pivtools-cli apply-calibration',
      description: "Apply a mono model to vectors (pixels to m/s). Reads the source's settings.yaml and is refused without one, whatever the flags, except for a scale factor made without images, which then takes the result type and the camera from the flags only",
      options: [
        { flag: '--method', description: "planar | stereo | scale_factor (default: calibration.active, which must then be set). The board comes from the source's settings.yaml" },
        { flag: '--camera', description: "Camera whose model an explicit --uncalibrated-dir run applies (default: rig.camera in the source's settings.yaml). --all-paths applies every configured camera, so it takes no --camera" },
        { flag: '--source', description: 'Calibration source directory' },
        { flag: '--dt', description: 'Time between frames (s)' },
        { flag: '--z-world', description: 'Light-sheet plane Z in mm (default 0.0, the world Z = 0 plane)' },
        { flag: '--tilt-x / --tilt-y', description: 'Sheet tilt in radians, not degrees. The plane is Z = z_world + X*tan(tilt_y) + Y*tan(tilt_x)' },
        { flag: '--uncalibrated-dir / --calibrated-dir', description: 'Explicit input/output vector directories (instead of --all-paths)' },
        { flag: '--all-paths', description: 'Derive every base_path x camera from config (like the GUI). With the stereo method this applies the stereo model. For explicit directories use apply-stereo' },
        { flag: '--type-name', description: "PIV result type --all-paths calibrates, instantaneous or ensemble (default: rig.piv_type in the source's settings.yaml)" },
        { flag: '--model-type', description: 'pinhole | polynomial | polynomial3d | scale_factor (default: methods.planar.model_type in settings.yaml, polynomial3d on a stepped board; for a scale factor the single record present, refused if there are several)' },
      ],
      examples: [
        'pivtools-cli apply-calibration --method planar --all-paths',
        'pivtools-cli apply-calibration --method planar --uncalibrated-dir <dir> --calibrated-dir <dir>',
        'pivtools-cli apply-calibration --method scale_factor --all-paths',
      ],
      link: '/manual/planar-calibration#cli',
    },
    {
      command: 'pivtools-cli apply-stereo',
      description: "Stereo 3D reconstruction (ux, uy, uz). Reads the source's settings.yaml and is refused without one, whatever the flags",
      options: [
        { flag: '--camera-pair', description: 'Camera pair as "1,2", which picks the stereo model applied (default: rig.camera_pair in the source\'s settings.yaml)' },
        { flag: '--source', description: "Calibration source directory; the board comes from its settings.yaml" },
        { flag: '--dt', description: 'Time between frames (s) (default: the dt stamped in the model)' },
        { flag: '--interpolator', description: "Cam2 resample kernel: linear | cubic | lanczos (default: rig.interpolator in the source's settings.yaml, which apply-stereo always needs: it also gives the camera pair)" },
        { flag: '--uncalibrated-dir-cam1', description: 'Explicit camera-1 uncalibrated vector directory' },
        { flag: '--uncalibrated-dir-cam2', description: 'Explicit camera-2 uncalibrated vector directory' },
        { flag: '--calibrated-dir', description: 'Explicit calibrated vector directory (instead of --all-paths)' },
        { flag: '--all-paths', description: 'Derive every base_path from config (like the GUI)' },
        { flag: '--type-name', description: "PIV result type --all-paths calibrates, instantaneous or ensemble (default: rig.piv_type in the source's settings.yaml)" },
        { flag: '--model-type', description: 'pinhole or polynomial3d (default: pinhole)' },
        { flag: '--z-world', description: 'Light-sheet plane Z in mm (default: the self-calibration value stored in the record, else 0.0)' },
        { flag: '--tilt-x', description: 'Sheet tilt about X in radians, not degrees' },
        { flag: '--tilt-y', description: 'Sheet tilt about Y in radians, not degrees' },
      ],
      examples: [
        'pivtools-cli apply-stereo --camera-pair 1,2 --all-paths',
        'pivtools-cli apply-stereo --all-paths',
      ],
      link: '/manual/stereo-calibration#cli',
    },
    {
      command: 'pivtools-cli self-calibrate',
      description: 'Stereo self-calibration to correct laser-sheet misalignment (Wieneke disparity minimisation)',
      options: [
        { flag: '--camera-pair', description: 'Camera pair as "1,2" (default: rig.camera_pair in the source\'s settings.yaml, else 1,2)' },
        { flag: '--source', description: "Calibration source directory (stereo model location). The board comes from its settings.yaml; a stepped board is refused" },
        { flag: '--base-path-idx', description: 'Index into config.base_paths for the particle images (default: 0)' },
        { flag: '--n-images', description: "Number of frame pairs to correlate (default: fit.self_cal_n_images in the source's settings.yaml)" },
        { flag: '--window-size', description: 'Correlation window size (pixels) (default: 64)' },
        { flag: '--overlap', description: 'Window overlap percentage (default: 50)' },
        { flag: '--no-filters', description: 'Skip the PIV pre-filters on the particle frames' },
        { flag: '--no-figures', description: 'Skip writing diagnostic figures' },
        { flag: '--model-type', description: 'pinhole or polynomial3d (which stereo record to load)' },
      ],
      examples: [
        'pivtools-cli self-calibrate --camera-pair 1,2',
        'pivtools-cli self-calibrate --n-images 30 --window-size 128',
      ],
      link: '/manual/stereo-calibration#self-calibration',
    },
    {
      command: 'pivtools-cli global-frame',
      description: 'Bake the multi-camera global frame (datum + overlap from the calibration settings sidecar) into each model. Refused when the source has no settings.yaml',
      options: [
        { flag: '--method', description: 'planar | scale_factor (default: calibration.active, which must then be set); stereo is refused' },
        { flag: '--source', description: 'Calibration source directory (models live here)' },
        { flag: '--model-type', description: 'pinhole | polynomial | polynomial3d | scale_factor (default: methods.planar.model_type in settings.yaml, polynomial3d on a stepped board; for a scale factor the single record present, refused if there are several)' },
      ],
      examples: [
        'pivtools-cli global-frame --method scale_factor',
      ],
      link: '/manual/global-coordinates#cli',
    },
    {
      command: 'pivtools-cli transform',
      description: "Apply geometric transforms to vector fields. The list is applied to the data the run was made with; a file already transformed with that list is left as it is and reported, and one transformed with another list is refused by name, so running it twice does not stack",
      options: [
        { flag: '--camera', short: '-c', description: 'Camera number (default: all). Refused with the merged source, which is one tree for all cameras' },
        { flag: '--type-name', short: '-t', description: 'instantaneous | ensemble' },
        { flag: '--operations', short: '-o', description: 'Comma-separated transforms (see Transform Operations)' },
        { flag: '--source-endpoint', short: '-s', description: "regular | merged. Merged applies the one list the cameras share in config.yaml and is refused, naming each, when they differ: give the list with -o. Stereo transforms are not supported yet" },
        { flag: '--active-paths', short: '-p', description: 'Comma-separated path indices' },
      ],
      examples: [
        'pivtools-cli transform -o flip_ud,rotate_90_cw',
        'pivtools-cli transform --source-endpoint merged -o flip_lr',
      ],
      link: '/manual/transforms#cli-usage',
    },
    {
      command: 'pivtools-cli merge',
      description: 'Merge multi-camera vector fields with blended overlaps',
      options: [
        { flag: '--cameras', short: '-c', description: 'Comma-separated camera numbers' },
        { flag: '--type-name', short: '-t', description: 'instantaneous | ensemble' },
        { flag: '--active-paths', short: '-p', description: 'Comma-separated path indices' },
      ],
      examples: [
        'pivtools-cli merge',
        'pivtools-cli merge -c 1,2,3 -t ensemble',
      ],
      link: '/manual/merging#cli-usage',
    },
    {
      command: 'pivtools-cli statistics',
      description: 'Compute statistics (mean, Reynolds stresses, TKE, vorticity)',
      options: [
        { flag: '--camera', short: '-c', description: 'Camera number (default: all)' },
        { flag: '--type-name', short: '-t', description: 'instantaneous only. Ensemble PIV already writes means and Reynolds stresses directly, so the flag rejects it.' },
        { flag: '--source-endpoint', short: '-s', description: 'regular | merged | stereo' },
        { flag: '--workflow', short: '-w', description: 'per_camera | after_merge | both | stereo' },
        { flag: '--active-paths', short: '-p', description: 'Comma-separated path indices' },
      ],
      examples: [
        'pivtools-cli statistics',
        'pivtools-cli statistics --source-endpoint merged',
        'pivtools-cli statistics --source-endpoint stereo -w stereo',
      ],
      link: '/manual/statistics#cli-usage',
    },
    {
      command: 'pivtools-cli video',
      description: 'Create visualisation videos from PIV data',
      options: [
        { flag: '--camera', short: '-c', description: 'Camera number' },
        { flag: '--variable', short: '-v', description: 'ux | uy | uz | mag | vorticity | divergence | u_prime | ...' },
        { flag: '--run', short: '-r', description: 'Run number (default: 1)' },
        { flag: '--data-source', short: '-d', description: 'calibrated | uncalibrated | merged | stereo | inst_stats' },
        { flag: '--fps', description: 'Frame rate (default: 30)' },
        { flag: '--crf', description: 'Quality 0-51, lower=better (default: 15)' },
        { flag: '--resolution', description: 'WIDTHxHEIGHT or "4k" (default: 1920x1080)' },
        { flag: '--cmap', description: 'Colormap name' },
        { flag: '--lower', description: 'Lower color limit' },
        { flag: '--upper', description: 'Upper color limit' },
        { flag: '--test', description: 'Test mode: only 50 frames' },
        { flag: '--active-paths', short: '-p', description: 'Comma-separated path indices' },
      ],
      examples: [
        'pivtools-cli video -v mag',
        'pivtools-cli video --data-source stereo -v uz',
        'pivtools-cli video --resolution 4k --crf 10',
        'pivtools-cli video -v vorticity --lower -100 --upper 100',
      ],
      link: '/manual/video-maker#cli',
    },
  ];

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
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <Terminal className="text-soton-blue" size={40} />
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
                CLI <span className="text-soton-gold">Reference</span>
              </h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete command-line reference for <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">pivtools-cli</code>.
              All commands read from <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">config.yaml</code> in
              the current directory.
            </p>
          </motion.div>

          {/* Quick Reference */}
          <Section title="Quick Reference" icon={<Terminal size={28} />} id="quick-reference">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                <strong>Both apply commands need to be told which directories to work on.</strong>{' '}
                <code className="bg-yellow-100 px-1 rounded">apply-calibration</code> and{' '}
                <code className="bg-yellow-100 px-1 rounded">apply-stereo</code> exit with an error unless you pass
                either <code className="bg-yellow-100 px-1 rounded">--all-paths</code>, which derives every base path
                from the config the way the GUI does, or an explicit input and output directory pair. There is no
                default, so a bare invocation will not run.
              </p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <p className="text-blue-800 text-sm">
                <strong>Errors and removed keys.</strong> A failing command prints{' '}
                <code className="bg-blue-100 px-1 rounded">error: &lt;message&gt;</code> and exits with status 1. The
                traceback appears only under <code className="bg-blue-100 px-1 rounded">--debug</code> or{' '}
                <code className="bg-blue-100 px-1 rounded">PIVTOOLS_DEBUG=1</code>. The{' '}
                <code className="bg-blue-100 px-1 rounded">calibration.source</code> config key is no longer read. Use{' '}
                <code className="bg-blue-100 px-1 rounded">calibration_sources</code> with{' '}
                <code className="bg-blue-100 px-1 rounded">source_idx</code>. A config.yaml with an unknown, missing,
                mistyped or removed key is refused, with one line per problem: see{' '}
                <a href="#config-refused" className="underline font-medium">Config Refused</a>.
              </p>
            </div>
            <div className="bg-gray-900 rounded-xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-mono">
                <div>
                  <div className="text-gray-500 mb-2"># Init and Process</div>
                  <div className="text-green-400">pivtools-cli init</div>
                  <div className="text-green-400">pivtools-cli instantaneous</div>
                  <div className="text-green-400">pivtools-cli ensemble</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-2"># Calibration</div>
                  <div className="text-green-400">pivtools-cli init-settings</div>
                  <div className="text-green-400">pivtools-cli detect-charuco</div>
                  <div className="text-green-400">pivtools-cli detect-stereo</div>
                  <div className="text-green-400">pivtools-cli detect-joint</div>
                  <div className="text-green-400">pivtools-cli scale-factor</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-2"># Post-Processing</div>
                  <div className="text-green-400">pivtools-cli apply-calibration</div>
                  <div className="text-green-400">pivtools-cli apply-stereo</div>
                  <div className="text-green-400">pivtools-cli self-calibrate</div>
                  <div className="text-green-400">pivtools-cli global-frame</div>
                  <div className="text-green-400">pivtools-cli transform</div>
                  <div className="text-green-400">pivtools-cli merge</div>
                  <div className="text-green-400">pivtools-cli statistics</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-2"># Visualisation</div>
                  <div className="text-green-400">pivtools-cli video</div>
                </div>
              </div>
            </div>
          </Section>

          {/* Common Workflows */}
          <Section title="Common Workflows" icon={<Play size={28} />} id="workflows">
            <div className="space-y-4 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-3">2D PIV (Single or Multi-Camera)</h3>
                <CodeBlock>{`pivtools-cli init                          # Create config.yaml
# Edit config.yaml with your settings
pivtools-cli detect-charuco                 # Camera model on the settings.yaml board (stepped via GUI)
pivtools-cli instantaneous                  # Run PIV
pivtools-cli apply-calibration --method planar --all-paths   # Pixels to m/s
pivtools-cli transform -o flip_ud           # Geometric transform (optional)
pivtools-cli merge                          # Merge cameras (if multi-camera)
pivtools-cli statistics                     # Mean, TKE, vorticity, etc.
pivtools-cli video -v mag                   # Create video`}</CodeBlock>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Stereo PIV</h3>
                <CodeBlock>{`pivtools-cli detect-stereo                   # Stereo camera model on the settings.yaml board
pivtools-cli instantaneous                   # PIV for both cameras
pivtools-cli self-calibrate --camera-pair 1,2  # Correct laser-sheet misalignment (optional)
pivtools-cli apply-stereo --camera-pair 1,2 --all-paths  # 3D reconstruction (ux, uy, uz)
pivtools-cli statistics --source-endpoint stereo
pivtools-cli video --data-source stereo -v uz`}</CodeBlock>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Stepped Board Stereo PIV</h3>
                <CodeBlock>{`# Stepped-board detection is GUI-only: the detect commands refuse
# a stepped board. Calibrate on the Stereo tab, then continue from the CLI:
pivtools-cli instantaneous                        # PIV for both cameras
pivtools-cli apply-stereo --all-paths             # 3D reconstruction
pivtools-cli statistics --source-endpoint stereo`}</CodeBlock>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Batch Processing</h3>
                <CodeBlock>{`# PIV + post-processing accept --active-paths / -p
pivtools-cli instantaneous -p 0,1,2
pivtools-cli statistics -p 0,1,2

# Calibration applies across all configured paths
pivtools-cli apply-calibration --method planar --all-paths`}</CodeBlock>
              </div>
            </div>
          </Section>

          {/* All Commands */}
          <Section title="All Commands" icon={<Terminal size={28} />} id="commands">
            <p className="text-gray-700 mb-6">
              Click any command to expand options and examples.
              PIV and post-processing commands support <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">--active-paths / -p</code> for
              batch path selection; calibration commands instead use <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">--source</code> / <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">--all-paths</code>.
              Indices count from 0. An index the config does not have, or one that is not a whole number, stops the
              command with exit code 1 and a message naming the index and how many datasets the config has, before
              anything is processed. <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">paths.active_paths</code> in
              the config is checked the same way.
            </p>

            <div className="space-y-3">
              {commands.map((cmd, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                >
                  <CommandCard {...cmd} />
                </motion.div>
              ))}
            </div>
          </Section>

          {/* Transform Operations */}
          <Section title="Transform Operations" icon={<RotateCw size={28} />} id="transforms">
            <p className="text-gray-700 mb-4">
              Available for <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">pivtools-cli transform -o</code>.
              Comma-separate multiple operations. Every flip and rotation moves the positions, the velocities and
              the Reynolds stresses together; the{' '}
              <a href="/manual/transforms#operations" className="underline">Transforms</a> page tabulates what each
              operation does to each. Lists saved in config.yaml by an older PIVTOOLs are refused until cleared
              and set again (<code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">transforms.rules_version</code>).
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Operation</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { op: 'flip_ud', desc: 'Flip vertically (up-down)' },
                    { op: 'flip_lr', desc: 'Flip horizontally (left-right)' },
                    { op: 'rotate_90_cw', desc: 'Rotate 90 degrees clockwise' },
                    { op: 'rotate_90_ccw', desc: 'Rotate 90 degrees counter-clockwise' },
                    { op: 'rotate_180', desc: 'Rotate 180 degrees' },
                    { op: 'swap_ux_uy', desc: 'Swap velocity components' },
                    { op: 'invert_ux', desc: 'Negate ux only (also negates UV stress)' },
                    { op: 'invert_uy', desc: 'Negate uy only (also negates UV stress)' },
                    { op: 'invert_ux_uy', desc: 'Negate ux and uy' },
                    { op: 'scale_velocity:N', desc: 'Scale velocities by factor N' },
                    { op: 'scale_coords:N', desc: 'Scale coordinates by factor N' },
                  ].map((item, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-3 text-sm font-mono text-green-700">{item.op}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">{item.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Environment Variables */}
          <Section title="Environment Variables" icon={<Settings size={28} />} id="environment">
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Variable</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { var: 'PIV_ACTIVE_PATHS', desc: 'Override active paths (comma-separated indices)' },
                    { var: 'MALLOC_TRIM_THRESHOLD_', desc: 'Set to "0" automatically by the PIV pipelines (glibc memory trimming on Linux)' },
                    { var: 'OMP_NUM_THREADS', desc: 'Ignored by the instantaneous and ensemble pipelines, which overwrite it at import from processing.omp_threads. Set that config key instead. Still honoured by tools that do not go through those pipelines.' },
                    { var: 'PIV_CAMERA', desc: 'Restrict a run to one camera. Set by the --camera flag. Process-global, so it must never be set in the long-lived GUI server process, where every later request would silently flip to single-camera mode.' },
                  ].map((item, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-3 text-sm font-mono text-green-700">{item.var}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">{item.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <CodeBlock title="Example">{`PIV_ACTIVE_PATHS=0,1 pivtools-cli instantaneous

# To set the thread count, use the config key rather than the env var:
#   processing:
#     omp_threads: 4`}</CodeBlock>
          </Section>

          {/* Config refused */}
          <Section title="Config Refused" icon={<AlertTriangle size={28} />} id="config-refused">
            <p className="text-gray-700 mb-4">
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">config.yaml</code> is checked every
              time the CLI or the GUI reads it. The whole file is checked, including sections the command does not
              use. A file with any problem is refused: nothing runs and nothing is written. Every problem is listed at
              once, so one edit can fix them all.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">The rules</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Every key a fresh config holds is required. <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">pivtools-cli init</code> writes one.</li>
              <li>An unknown key is refused. The hint names the nearest valid key, or lists the keys allowed there.</li>
              <li>Each outlier test, infill method and filter entry carries every parameter of its method. A parameter that belongs to another method is refused.</li>
              <li>Numbers and <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">true</code> / <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">false</code> are written without quotes. <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">&quot;4&quot;</code> and <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">&quot;false&quot;</code> are text, and are refused.</li>
              <li>Removed keys and values are refused, and the hint names the replacement.</li>
              <li>Only the pointer keys live under <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">calibration:</code>. The board, <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">dt</code> and calibration image settings belong in <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">&lt;source&gt;/calibration/settings.yaml</code>.</li>
              <li>With <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">cluster_type: slurm</code>, <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">processing.slurm.nnodes</code> is required. It has no default.</li>
              <li>Option names (methods, kernels, window types) are accepted in any capitalisation.</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mb-3">What a refusal looks like</h3>
            <p className="text-gray-700 mb-4">
              The CLI prints the problems and exits with status 1. A misspelt <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">threshold</code> in
              the first outlier test gives two lines: the unknown key, and the key it should have been.
            </p>
            <div className="mb-6">
              <CodeBlock title="pivtools-cli instantaneous">{`config.yaml was refused: 2 problems.
  outlier_detection.methods[0].treshold: unknown key (did you mean 'threshold'?)
  outlier_detection.methods[0].threshold: required key is missing (add 'threshold: 0.2', the value a fresh config has)
How to fix each kind of problem: https://www.piv.tools/manual/cli-reference#config-refused`}</CodeBlock>
            </div>
            <p className="text-gray-700 mb-6">
              Each line is <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">path: message (hint)</code>.
              The path walks down from the top of the file. <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">methods[0]</code> is
              the first entry of the <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">methods</code> list,
              counting from 0. The message says what is wrong. The hint says what to write instead.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Fixing each kind of problem</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Message</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Cause</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { msg: "outlier_detection.methods[0].treshold: unknown key (did you mean 'threshold'?)", cause: 'A misspelt key', fix: 'Rename it to the key in the hint.' },
                    { msg: 'batches.batch_size: unknown key (allowed here: size)', cause: 'A key that does not exist there, or one that was renamed', fix: 'Delete it, or move its value to the right key from the list.' },
                    { msg: "batches.size: required key is missing (add 'size: 10', the value a fresh config has)", cause: 'A key the file never had, often from an older version', fix: 'Add the line the hint gives. For a named option the hint lists the allowed values. Or copy the key from a fresh config (pivtools-cli init in an empty folder).' },
                    { msg: "statistics.enabled_methods.reynolds_stress: was removed (renamed 'mean_stresses')", cause: 'A key or value that no longer exists', fix: 'Write the replacement the hint names, or delete the key.' },
                    { msg: "processing.omp_threads: must be a whole number, got str '4' (quoted in YAML? write it without quotes)", cause: 'A quoted number or true/false', fix: 'Remove the quotes: omp_threads: 4, debug: false.' },
                    { msg: "outlier_detection.methods[0].threshold: must be a finite number, got str '2e-1' (YAML reads it as text: write 2.0e-1)", cause: 'e-notation without a decimal point in the mantissa or a sign on the exponent (YAML 1.1)', fix: 'Write 2.0e-1 (and 1.0e+5, not 1e5 or 1.0e5).' },
                    { msg: "infilling.mid_pass.parameters.n_neighbors: unknown key ('nearest' takes no parameters; delete it)", cause: "A parameter left over from the entry's previous method", fix: 'Delete it. Each method lists its parameters on the PIV Processing and Preprocessing pages.' },
                    { msg: "infilling.final_pass.parameters.epsilon: must be set for kernel 'gaussian' (kernels multiquadric, inverse_multiquadric, inverse_quadratic, gaussian need a shape parameter, in 1/pixel since it scales the donor distance in pixels; set one, or use a kernel that needs none: linear, thin_plate_spline, cubic, quintic)", cause: 'An rbf_local infill whose kernel needs epsilon, with epsilon null', fix: 'Set epsilon, or change the kernel to one the hint lists.' },
                    { msg: 'calibration.dt: unknown key (calibration settings live in the per-source settings sidecar, <source>/calibration/settings.yaml; config.yaml holds only calibration_sources, source_idx and active, so delete this key)', cause: 'Calibration settings written in config.yaml', fix: 'Move the value into <source>/calibration/settings.yaml and delete it here.' },
                    { msg: 'C:\\data\\experiment\\config.yaml: line 14, column 15: not valid YAML: mapping values are not allowed here', cause: 'A syntax error, such as a missing colon or bad indentation', fix: 'Fix the line. The parser reports where it stopped, which is often the line after the mistake.' },
                    { msg: 'C:\\data\\experiment\\config.yaml changed on disk since it was read; the change was not saved. Reload and try again.', cause: 'config.yaml was edited by hand, or saved by another GUI or CLI, after this one read it', fix: 'Reload the GUI page (or run the command again), then repeat the change. config.yaml keeps the edit made on disk.' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-mono text-xs text-red-700">{row.msg}</td>
                      <td className="px-4 py-3 text-gray-600">{row.cause}</td>
                      <td className="px-4 py-3 text-gray-600">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                A file that is not valid YAML has no keys to check, so the refusal is one line naming the file and
                where the parser stopped.
              </p>
              <CodeBlock title="A YAML syntax error (num_images 100, colon missing, on line 13)">{`C:\\data\\experiment\\config.yaml: line 14, column 15: not valid YAML: mapping values are not allowed here`}</CodeBlock>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">When to start from a clean config</h3>
            <p className="text-gray-700 mb-4">
              Above 5 problems a fresh config is faster than editing, and the refusal says so. Move config.yaml
              aside and restart the GUI, or run <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">pivtools-cli init</code> in
              the workspace folder. Either writes a fresh config.yaml. Then copy your settings across from the old file.
            </p>
            <div className="mb-6">
              <CodeBlock title="A config from an older version">{`config.yaml was refused: 7 problems.
  processing.debug: must be true or false, got str 'false' (quoted in YAML? write it without quotes)
  outlier_detection.methods[0].treshold: unknown key (did you mean 'threshold'?)
  outlier_detection.methods[0].threshold: required key is missing (add 'threshold: 0.2', the value a fresh config has)
  infilling.mid_pass.parameters.n_neighbors: unknown key ('nearest' takes no parameters; delete it)
  infilling.final_pass.method: 'biharmonic' is not one of nearest, harmonic, knn, griddata_linear, rbf_local (removed: it amplified donor noise and its unbounded fill gave negative Reynolds stresses in the ensemble final pass; 'harmonic' is the final-pass default)
  statistics.enabled_methods.reynolds_stress: was removed (renamed 'mean_stresses')
  calibration.dt: unknown key (calibration settings live in the per-source settings sidecar, <source>/calibration/settings.yaml; config.yaml holds only calibration_sources, source_idx and active, so delete this key)
How to fix each kind of problem: https://www.piv.tools/manual/cli-reference#config-refused
With this many problems, starting from a clean default config is faster than editing: move config.yaml aside and restart the GUI, or run \`pivtools-cli init\` in the workspace folder; either writes a fresh config.yaml. Then copy your settings across.`}</CodeBlock>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">In the GUI</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>
                Opening a refused config shows <strong>Configuration Refused</strong> with the same lines and the
                link to this section, then: &quot;Edit config.yaml in the workspace folder, then press Retry. The GUI
                does not need restarting.&quot; The workspace folder is the one you started the GUI from.
              </li>
              <li>
                A change the rules refuse is not saved, and the file is left as it was. A message names the setting
                and lists the problems:
              </li>
            </ul>
            <div className="mb-4">
              <CodeBlock title="Refused save">{`The change was not saved (config.yaml is unchanged): 1 problem.
  instantaneous_piv.overlap[3]: overlap 100% out of range (0-95%)
How to fix each kind of problem: https://www.piv.tools/manual/cli-reference#config-refused`}</CodeBlock>
            </div>
            <p className="text-gray-700 mb-4">
              A run started from the GUI on a refused file fails before it starts, and Run PIV shows the same lines.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">A save refused because config.yaml changed</h3>
            <p className="text-gray-700 mb-4">
              A GUI or CLI save is refused when config.yaml changed on disk after it was read: edited by hand, or saved
              by another GUI or CLI. Nothing is written, so the edit on disk is kept. Reload the GUI page, or run the
              command again, then repeat the change. The CLI saves config.yaml only for{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">transform --source-endpoint</code>, and for{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">statistics</code> given a merged or
              stereo <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">--source-endpoint</code> or{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">--workflow</code>.
            </p>
            <CodeBlock title="pivtools-cli transform --source-endpoint regular, with config.yaml edited meanwhile">{`C:\\data\\experiment\\config.yaml changed on disk since it was read; the change was not saved. Reload and try again.`}</CodeBlock>
          </Section>

          {/* Calibration settings refused */}
          <Section title="Calibration Settings Refused" icon={<AlertTriangle size={28} />} id="calibration-settings-refused">
            <p className="text-gray-700 mb-4">
              Each calibration source keeps its settings in{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">&lt;source&gt;/calibration/settings.yaml</code>.
              The file is checked every time the CLI or the GUI reads it, and before every save. A file with any
              problem is refused: the calibration command prints the problems and exits with status 1, and nothing is
              written. Every problem is listed at once.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">The rules</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Every key a new settings.yaml holds is required. <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">pivtools-cli init-settings --source &lt;source&gt;</code> writes one, and so does the GUI Calibration tab the first time it saves a source.</li>
              <li>An unknown key is refused, with the nearest valid name. A removed key is refused, with what replaced it.</li>
              <li>Each value has the type, names and range its reader needs: <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">rig.dt</code> above 0, ChArUco squares at least 2 a side, <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">marker_ratio</code> between 0 and 1. Numbers are written without quotes.</li>
              <li><code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">image.image_format</code> and <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">image.image_type</code> may be <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">null</code>, so a new file opens. Reading calibration images with either unset is refused: &quot;Calibration settings &lt;file&gt; has image.image_type unset. Set it in the GUI Calibration tab or in the file.&quot; The <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">board</code>, a custom board&apos;s sizes and <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">rig.dt</code> may be <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">null</code> until you detect or generate a model.</li>
              <li>Every calibration apply (<code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">apply-calibration</code>, <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">apply-stereo</code>, <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">global-frame</code> and the GUI&apos;s apply) reads the file, and a missing one is refused whatever the flags: &quot;global-frame: No calibration settings for source &apos;&lt;source&gt;&apos; (expected &lt;source&gt;/calibration/settings.yaml). ...&quot;. The one exception is a scale factor made without images. The result type and the explicit camera come from the flag, else from <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">rig.piv_type</code> and <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">rig.camera</code>.</li>
            </ul>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <p className="text-yellow-800 text-sm mb-3">
                <strong>A settings.yaml made by an older PIVTOOLs is refused, so recalibrate after upgrading.</strong>{' '}
                It is refused whole, with one line, rather than key by key. Open the source on the GUI Calibration
                tab, which shows a popup, and press <strong>Reset settings</strong>, then pick the board and calibrate
                again. Calibration models made by an older PIVTOOLs are refused the same way.
              </p>
              <p className="text-yellow-800 text-sm mb-3">
                Reset settings keeps the old file beside your models as{' '}
                <code className="bg-yellow-100 px-1 rounded">settings.refused-&lt;date&gt;.yaml</code> and rebuilds the
                form from the calibration models in the source that this version reads; the tab lists any it could not
                read. The models and images are not touched. The board, the camera model, dt, the Datum view, the
                number of views and the cameras come back from the newest models (on ChArUco the minimum corner count
                too). Everything else goes back to its default: the other image settings, the fit settings, the
                interpolator, the data type and the Global Coordinates picks. Pick the calibration images again, check
                the board (a preset comes back as a custom board of its geometry: pick the preset again), then save.
                Show problems lists the lines below; Cancel leaves a
                banner with Reset settings and Retry, for a file you fix by hand.
              </p>
              <p className="text-yellow-800 text-sm">
                A save from the GUI does not repair a refused file. The save is refused with the same problems until
                the file is fixed or reset.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">What a refusal looks like</h3>
            <div className="mb-6">
              <CodeBlock title="pivtools-cli detect-charuco, on a settings.yaml made by an older PIVTOOLs">{`Calibration settings C:\\data\\calib\\calibration\\settings.yaml were refused: 1 problem.
  schema_version: is 1: this settings.yaml was made by an older PIVTOOLs, please recalibrate
Fix the file in a text editor, or press Reset settings on the GUI Calibration tab, which keeps it as settings.refused-<date>.yaml and rebuilds the form from the model records on disk (\`pivtools-cli init-settings --source <source>\` writes a blank one).
How to fix each kind of problem: https://www.piv.tools/manual/cli-reference#calibration-settings-refused`}</CodeBlock>
            </div>
            <p className="text-gray-700 mb-6">
              The lines read as for config.yaml: <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">path: message (hint)</code>,
              the path walking down from the top of settings.yaml.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">Fixing each kind of problem</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Message</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Cause</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900">Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { msg: "rig.dtt: unknown key (did you mean 'dt'?)", cause: 'A misspelt key', fix: 'Rename it to the key in the hint.' },
                    { msg: "rig.dt: required key is missing (add 'dt: null', the value a new settings.yaml has)", cause: 'A key the file never had, often from an older version', fix: 'Add the line the hint gives, then set its value.' },
                    { msg: 'fit.world_frame: was removed (delete it: the world-frame clicks are stored with the model, in the inputs.mat beside it; click them in the GUI Calibration tab)', cause: 'A headless world-frame key (fit.world_frame, world_frame_cam2, world_frame_grid or world_frame_grid_cam2). The clicks now live with the model', fix: 'Delete the key, and make the clicks in the GUI Calibration tab. The CLI reads them from inputs.mat.' },
                    { msg: 'image.start_index: was removed (delete it: calibration frames are numbered 1..N; set image.zero_based_indexing: true when the first file is numbered 0)', cause: 'A key that no longer exists', fix: 'Do what the hint says.' },
                    { msg: "rig.dt: must be a finite number, got str '0.0057' (quoted in YAML? write it without quotes)", cause: 'A quoted number or true/false', fix: 'Remove the quotes: dt: 0.0057.' },
                    { msg: "rig.dt: must be a finite number, got str '1e-5' (YAML reads it as text: write 1.0e-5)", cause: 'e-notation without a decimal point in the mantissa or a sign on the exponent (YAML 1.1)', fix: 'Write 1.0e-5 (and 1.0e+5, not 1e5 or 1.0e5).' },
                    { msg: "rig.interpolator: 'bicubic' is not one of linear, cubic, lanczos (did you mean 'cubic'?)", cause: 'A name the reader does not know', fix: 'Write one of the names listed.' },
                    { msg: 'board.marker_ratio: must be < 1, got 1.2', cause: 'A value outside the range its reader accepts', fix: 'Write a value inside the range.' },
                    { msg: 'global_coordinates: required section is missing (every settings.yaml written today has it; see the fix line at the end of this message)', cause: 'A whole section missing', fix: 'Press Reset settings on the GUI Calibration tab, or copy the section from a blank file: pivtools-cli init-settings --source <an empty folder>.' },
                    { msg: 'schema_version: is 1: this settings.yaml was made by an older PIVTOOLs, please recalibrate', cause: 'A file made by an older PIVTOOLs. It is refused whole, with this one line', fix: 'Press Reset settings on the GUI Calibration tab, pick the board and calibrate again.' },
                    { msg: 'schema_version: is 3: this settings.yaml was made by a newer PIVTOOLs; update PIVTOOLs to read it', cause: 'A file made by a newer PIVTOOLs', fix: 'Update PIVTOOLs.' },
                    { msg: "<root>: line 4, column 1: not valid YAML: could not find expected ':'", cause: 'A syntax error, such as a missing colon', fix: 'Fix the line. The parser reports where it stopped, which is often the line after the mistake.' },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-4 py-3 font-mono text-xs text-red-700">{row.msg}</td>
                      <td className="px-4 py-3 text-gray-600">{row.cause}</td>
                      <td className="px-4 py-3 text-gray-600">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">In the GUI</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>
                A refused settings.yaml shows <strong>Calibration Settings Refused</strong> above the calibration tabs
                while its source is the one selected on the open tab, with the same lines and then &quot;Once the file
                is fixed, press Retry. The GUI does not need restarting.&quot; Retry reads the file again in place. The
                tabs stay usable for another source.
              </li>
              <li>
                A change the rules refuse is not saved, and the file is left as it was. The message lists the problems.
                When the source has no settings.yaml yet, the first line reads &quot;The change was not saved (nothing
                was written to &lt;path&gt;): 1 problem.&quot; instead:
              </li>
            </ul>
            <div className="mb-4">
              <CodeBlock title="Refused save (dt -1)">{`The change was not saved (C:\\data\\calib\\calibration\\settings.yaml is unchanged): 1 problem.
  rig.dt: must be > 0, got -1
How to fix each kind of problem: https://www.piv.tools/manual/cli-reference#calibration-settings-refused`}</CodeBlock>
            </div>
          </Section>

          {/* Help */}
          <Section title="Getting Help" icon={<Terminal size={28} />} id="help">
            <p className="text-gray-700 mb-4">
              A command that fails exits non-zero, the PIV commands included, so scripts and batch schedulers see the
              failure. A refusal (a missing key or file, a run that cannot be paired) prints{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">error: &lt;message&gt;</code> and exits with status 1.
              A refused config.yaml prints its problems instead (<a href="#config-refused" className="underline">Config Refused</a>).{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">--debug</code> (before the command) or{' '}
              <code className="text-green-700 bg-green-50 px-2 py-0.5 rounded">PIVTOOLS_DEBUG=1</code> shows the full traceback.
            </p>
            <CodeBlock>{`pivtools-cli --help                    # All commands
pivtools-cli instantaneous --help      # Command-specific help
pivtools-cli video --help
pivtools-cli --debug instantaneous     # Full traceback on error`}</CodeBlock>
          </Section>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-soton-blue to-soton-darkblue rounded-xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Need More Detail?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Each command has detailed documentation in its respective manual section.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/manual/quick-start"
                className="inline-block bg-soton-gold text-soton-darkblue px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
              >
                Quick Start Guide
              </Link>
              <Link
                href="/manual/piv-processing#cli"
                className="inline-block bg-white/10 text-white border border-white/30 px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
              >
                PIV Processing CLI
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
