import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';

export const kineticTextSchema = z.object({
	words: z.array(z.string()),
	backgroundColor: zColor(),
	textColor: zColor(),
});

type KineticTextProps = z.infer<typeof kineticTextSchema>;

const STAGGER_FRAMES = 6;
const EXIT_DURATION = 20;

export const KineticText: React.FC<KineticTextProps> = ({words, backgroundColor, textColor}) => {
	const frame = useCurrentFrame();
	const {durationInFrames, fps} = useVideoConfig();

	// Whole group fades out together at the end so it never cuts mid-word.
	const groupExit = interpolate(
		frame,
		[durationInFrames - EXIT_DURATION, durationInFrames - 1],
		[1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return (
		<AbsoluteFill
			style={{
				backgroundColor,
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily,
			}}
		>
			<div
				style={{
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					maxWidth: '80%',
					opacity: groupExit,
				}}
			>
				{words.map((word, i) => {
					const wordEnter = spring({
						frame: frame - i * STAGGER_FRAMES,
						fps,
						config: {damping: 200},
					});

					return (
						<span
							key={`${word}-${i}`}
							style={{
								color: textColor,
								fontSize: 88,
								fontWeight: 700,
								margin: '0 16px',
								opacity: wordEnter,
								transform: `translateY(${(1 - wordEnter) * 30}px) scale(${0.9 + wordEnter * 0.1})`,
								display: 'inline-block',
							}}
						>
							{word}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
