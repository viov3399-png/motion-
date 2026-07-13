import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';

export const gradientWaveSchema = z.object({
	title: z.string(),
	colorA: zColor(),
	colorB: zColor(),
	colorC: zColor(),
	textColor: zColor(),
});

type GradientWaveProps = z.infer<typeof gradientWaveSchema>;

const EXIT_DURATION = 20;

export const GradientWave: React.FC<GradientWaveProps> = ({
	title,
	colorA,
	colorB,
	colorC,
	textColor,
}) => {
	const frame = useCurrentFrame();
	const {durationInFrames, fps} = useVideoConfig();

	const enter = spring({frame, fps, config: {damping: 200}});
	const exit = interpolate(
		frame,
		[durationInFrames - EXIT_DURATION, durationInFrames - 1],
		[1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);
	const progress = Math.min(enter, exit);

	// Three gradient blobs drifting on independent sine/cosine paths for a
	// continuously flowing (never-repeating-looking) background.
	const t = frame / fps;
	const blob1X = 50 + Math.sin(t * 0.5) * 25;
	const blob1Y = 40 + Math.cos(t * 0.4) * 20;
	const blob2X = 60 + Math.cos(t * 0.35) * 30;
	const blob2Y = 65 + Math.sin(t * 0.6) * 25;
	const blob3X = 30 + Math.sin(t * 0.45 + 1) * 20;
	const blob3Y = 55 + Math.cos(t * 0.3 + 1) * 25;

	const background = `
		radial-gradient(circle at ${blob1X}% ${blob1Y}%, ${colorA} 0%, transparent 55%),
		radial-gradient(circle at ${blob2X}% ${blob2Y}%, ${colorB} 0%, transparent 55%),
		radial-gradient(circle at ${blob3X}% ${blob3Y}%, ${colorC} 0%, transparent 55%),
		#0b0b12
	`;

	return (
		<AbsoluteFill style={{background, alignItems: 'center', justifyContent: 'center', fontFamily}}>
			<div
				style={{
					color: textColor,
					fontSize: 110,
					fontWeight: 800,
					textAlign: 'center',
					maxWidth: '85%',
					opacity: progress,
					transform: `scale(${0.85 + progress * 0.15})`,
					textShadow: `0 0 ${40 * progress}px rgba(255,255,255,0.5)`,
				}}
			>
				{title}
			</div>
		</AbsoluteFill>
	);
};
