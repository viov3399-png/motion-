import {Composition} from 'remotion';
import {VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_FPS, DEFAULT_DURATION_IN_FRAMES} from './config';
import {TitleCard, titleCardSchema} from './compositions/TitleCard';
import {LowerThird, lowerThirdSchema} from './compositions/LowerThird';
import {KineticText, kineticTextSchema} from './compositions/KineticText';
import {TransparentOverlay, transparentOverlaySchema} from './compositions/TransparentOverlay';

// To add a new graphic:
// 1. Create src/compositions/YourGraphic.tsx exporting a component + a zod schema.
// 2. Register it below with a unique `id`, the schema, and defaultProps.
// 3. Override width/height/fps/durationInFrames per-composition if it needs to
//    differ from the shared defaults in src/config.ts.
export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="TitleCard"
				component={TitleCard}
				durationInFrames={DEFAULT_DURATION_IN_FRAMES}
				fps={VIDEO_FPS}
				width={VIDEO_WIDTH}
				height={VIDEO_HEIGHT}
				schema={titleCardSchema}
				defaultProps={{
					title: 'Your Title Here',
					subtitle: 'A subtitle goes here',
					backgroundColor: '#111318',
					textColor: '#ffffff',
					sfxSrc: '',
				}}
			/>
			<Composition
				id="LowerThird"
				component={LowerThird}
				durationInFrames={DEFAULT_DURATION_IN_FRAMES}
				fps={VIDEO_FPS}
				width={VIDEO_WIDTH}
				height={VIDEO_HEIGHT}
				schema={lowerThirdSchema}
				defaultProps={{
					name: 'Jane Doe',
					role: 'Creative Director',
					accentColor: '#5b8cff',
					textColor: '#ffffff',
				}}
			/>
			<Composition
				id="KineticText"
				component={KineticText}
				durationInFrames={DEFAULT_DURATION_IN_FRAMES}
				fps={VIDEO_FPS}
				width={VIDEO_WIDTH}
				height={VIDEO_HEIGHT}
				schema={kineticTextSchema}
				defaultProps={{
					words: ['Design', 'your', 'own', 'motion'],
					backgroundColor: '#111318',
					textColor: '#ffffff',
				}}
			/>
			<Composition
				id="TransparentOverlay"
				component={TransparentOverlay}
				durationInFrames={DEFAULT_DURATION_IN_FRAMES}
				fps={VIDEO_FPS}
				width={VIDEO_WIDTH}
				height={VIDEO_HEIGHT}
				schema={transparentOverlaySchema}
				defaultProps={{
					label: 'NEW',
					badgeColor: '#5b8cff',
					textColor: '#ffffff',
				}}
			/>
		</>
	);
};
