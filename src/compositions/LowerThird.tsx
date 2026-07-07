import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';

export const lowerThirdSchema = z.object({
	name: z.string(),
	role: z.string(),
	accentColor: zColor(),
	textColor: zColor(),
});

type LowerThirdProps = z.infer<typeof lowerThirdSchema>;

const EXIT_DURATION = 20;

export const LowerThird: React.FC<LowerThirdProps> = ({name, role, accentColor, textColor}) => {
	const frame = useCurrentFrame();
	const {durationInFrames, fps} = useVideoConfig();

	// Slide in from the left...
	const enter = spring({frame, fps, config: {damping: 200}});
	// ...and slide back out before the composition ends, so it never cuts mid-motion.
	const exit = spring({
		frame: frame - (durationInFrames - EXIT_DURATION),
		fps,
		config: {damping: 200},
	});

	const translateX = interpolate(enter - exit, [0, 1], [-60, 0]);
	const opacity = interpolate(enter - exit, [0, 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// Placed in the lower-third, inset from the edges to stay in the title-safe area.
	return (
		<AbsoluteFill style={{fontFamily}}>
			<div
				style={{
					position: 'absolute',
					left: 80,
					bottom: 120,
					opacity,
					transform: `translateX(${translateX}px)`,
					display: 'flex',
					alignItems: 'stretch',
				}}
			>
				<div style={{width: 8, backgroundColor: accentColor}} />
				<div
					style={{
						backgroundColor: 'rgba(0, 0, 0, 0.75)',
						padding: '18px 32px',
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
					}}
				>
					<div style={{color: textColor, fontSize: 34, fontWeight: 700}}>{name}</div>
					<div style={{color: accentColor, fontSize: 22, fontWeight: 500, marginTop: 4}}>
						{role}
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
