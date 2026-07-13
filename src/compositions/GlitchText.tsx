import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';

export const glitchTextSchema = z.object({
	text: z.string(),
	backgroundColor: zColor(),
	textColor: zColor(),
});

type GlitchTextProps = z.infer<typeof glitchTextSchema>;

const SETTLE_DURATION = 24;
const EXIT_DURATION = 20;

export const GlitchText: React.FC<GlitchTextProps> = ({text, backgroundColor, textColor}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	// Glitch intensity decays from 1 to 0 over the first SETTLE_DURATION frames,
	// so the text starts chaotic and snaps into a clean, readable hold.
	const settle = interpolate(frame, [0, SETTLE_DURATION], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const groupExit = interpolate(
		frame,
		[durationInFrames - EXIT_DURATION, durationInFrames - 1],
		[1, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	const bucket = Math.floor(frame / 2);
	const isGlitching = random(`glitch-jump-${bucket}`) < 0.35 * settle;
	const glitchX = isGlitching ? (random(`glitch-x-${bucket}`) - 0.5) * 40 * settle : 0;
	const chromaOffset = 6 * settle + (isGlitching ? 10 * settle : 0);

	const layerStyle: React.CSSProperties = {
		position: 'absolute',
		inset: 0,
		fontSize: 100,
		fontWeight: 800,
		fontFamily,
		whiteSpace: 'nowrap',
		mixBlendMode: 'screen',
	};

	return (
		<AbsoluteFill
			style={{
				backgroundColor,
				alignItems: 'center',
				justifyContent: 'center',
				overflow: 'hidden',
				opacity: groupExit,
			}}
		>
			<div style={{position: 'relative', display: 'inline-block', transform: `translateX(${glitchX}px)`}}>
				<div
					style={{
						fontSize: 100,
						fontWeight: 800,
						fontFamily,
						whiteSpace: 'nowrap',
						color: textColor,
					}}
				>
					{text}
				</div>
				<div style={{...layerStyle, color: '#ff2b4d', opacity: 0.8, transform: `translateX(${-chromaOffset}px)`}}>
					{text}
				</div>
				<div style={{...layerStyle, color: '#2bd9ff', opacity: 0.8, transform: `translateX(${chromaOffset}px)`}}>
					{text}
				</div>
			</div>
		</AbsoluteFill>
	);
};
