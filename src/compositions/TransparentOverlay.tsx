import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill} from 'remotion';
import {useEnterExitProgress} from '../animations';
import {fontFamily} from '../fonts';

export const transparentOverlaySchema = z.object({
	label: z.string(),
	badgeColor: zColor(),
	textColor: zColor(),
});

type TransparentOverlayProps = z.infer<typeof transparentOverlaySchema>;

// No full-frame background is set anywhere below, so the composition keeps a
// real alpha channel. See README for the --pixel-format=yuva444p10le render command.
export const TransparentOverlay: React.FC<TransparentOverlayProps> = ({
	label,
	badgeColor,
	textColor,
}) => {
	const progress = useEnterExitProgress();

	return (
		<AbsoluteFill
			style={{
				alignItems: 'flex-start',
				justifyContent: 'flex-start',
				fontFamily,
			}}
		>
			<div
				style={{
					margin: 80,
					padding: '16px 32px',
					borderRadius: 999,
					backgroundColor: badgeColor,
					opacity: progress,
					transform: `scale(${0.85 + progress * 0.15})`,
					transformOrigin: 'left center',
				}}
			>
				<span style={{color: textColor, fontSize: 32, fontWeight: 700, letterSpacing: 1}}>
					{label}
				</span>
			</div>
		</AbsoluteFill>
	);
};
