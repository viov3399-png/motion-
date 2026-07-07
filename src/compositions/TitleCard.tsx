import {zColor} from '@remotion/zod-types';
import {z} from 'zod';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {useEnterExitProgress} from '../animations';
import {fontFamily} from '../fonts';

export const titleCardSchema = z.object({
	title: z.string(),
	subtitle: z.string(),
	backgroundColor: zColor(),
	textColor: zColor(),
	// Optional sound effect. Drop a file in public/audio/ and set this to its
	// path, e.g. "audio/whoosh.mp3". Leave empty to render silent.
	sfxSrc: z.string(),
});

type TitleCardProps = z.infer<typeof titleCardSchema>;

export const TitleCard: React.FC<TitleCardProps> = ({
	title,
	subtitle,
	backgroundColor,
	textColor,
	sfxSrc,
}) => {
	const progress = useEnterExitProgress();

	// Title-safe area: keep text within ~90% of the frame, centered.
	return (
		<AbsoluteFill
			style={{
				backgroundColor,
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily,
			}}
		>
			{sfxSrc ? (
				<Sequence from={0} durationInFrames={45}>
					<Audio src={staticFile(sfxSrc)} />
				</Sequence>
			) : null}
			<div
				style={{
					opacity: progress,
					transform: `translateY(${(1 - progress) * 40}px) scale(${0.96 + progress * 0.04})`,
					textAlign: 'center',
					maxWidth: '85%',
				}}
			>
				<div
					style={{
						color: textColor,
						fontSize: 96,
						fontWeight: 700,
						lineHeight: 1.1,
					}}
				>
					{title}
				</div>
				<div
					style={{
						color: textColor,
						opacity: 0.75,
						fontSize: 36,
						fontWeight: 400,
						marginTop: 20,
					}}
				>
					{subtitle}
				</div>
			</div>
		</AbsoluteFill>
	);
};
