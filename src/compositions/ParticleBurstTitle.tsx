import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';

export const particleBurstTitleSchema = z.object({
	title: z.string(),
	subtitle: z.string(),
	backgroundColor: zColor(),
	textColor: zColor(),
	particleColor: zColor(),
});

type ParticleBurstTitleProps = z.infer<typeof particleBurstTitleSchema>;

const PARTICLE_COUNT = 36;
const BURST_DURATION = 40;
const EXIT_DURATION = 20;

// random() from remotion is seeded and deterministic (same output every render),
// unlike Math.random() which would make frames inconsistent between renders.
export const ParticleBurstTitle: React.FC<ParticleBurstTitleProps> = ({
	title,
	subtitle,
	backgroundColor,
	textColor,
	particleColor,
}) => {
	const frame = useCurrentFrame();
	const {durationInFrames, fps} = useVideoConfig();

	const textEnter = spring({frame, fps, config: {damping: 200}});
	const groupExit = interpolate(
		frame,
		[durationInFrames - EXIT_DURATION, durationInFrames - 1],
		[1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	const particles = new Array(PARTICLE_COUNT).fill(0).map((_, i) => {
		const angle = random(`angle-${i}`) * Math.PI * 2;
		const distance = 120 + random(`distance-${i}`) * 380;
		const size = 3 + random(`size-${i}`) * 6;
		const delay = random(`delay-${i}`) * 8;

		const travel = spring({frame: frame - delay, fps, config: {damping: 200, mass: 0.6}});
		const opacity = interpolate(
			frame - delay,
			[0, BURST_DURATION * 0.4, BURST_DURATION],
			[0, 1, 0],
			{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
		);

		return {
			x: Math.cos(angle) * distance * travel,
			y: Math.sin(angle) * distance * travel,
			size,
			opacity,
		};
	});

	return (
		<AbsoluteFill
			style={{
				backgroundColor,
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily,
				opacity: groupExit,
			}}
		>
			{particles.map((p, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						width: p.size,
						height: p.size,
						borderRadius: '50%',
						backgroundColor: particleColor,
						opacity: p.opacity,
						transform: `translate(${p.x}px, ${p.y}px)`,
					}}
				/>
			))}
			<div
				style={{
					textAlign: 'center',
					maxWidth: '85%',
					opacity: textEnter,
					transform: `scale(${0.7 + textEnter * 0.3})`,
				}}
			>
				<div style={{color: textColor, fontSize: 100, fontWeight: 800, lineHeight: 1.1}}>
					{title}
				</div>
				<div style={{color: textColor, opacity: 0.75, fontSize: 34, marginTop: 16}}>
					{subtitle}
				</div>
			</div>
		</AbsoluteFill>
	);
};
