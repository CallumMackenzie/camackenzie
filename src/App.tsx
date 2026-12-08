import React from 'react';

import { createTheme } from '@mui/material/styles';

import './App.scss';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { ThemeProvider } from '@emotion/react';
import { TitleCard } from './TitleCard';
import { AboutCard } from './AboutCard';
import { Container, CssBaseline } from '@mui/material';
import { BottomCard } from './BottomCard';
import { EmploymentRole, Project } from './Experience';
import { NavigationBar } from './NavigationBar';
import { ExperienceCard } from './ExperienceCard';
import { ResumeCard } from './ResumeCard';
import { isPrerendering, isPrerenderValidation } from './prerender';

const firebaseConfig = {
	apiKey: process.env.REACT_APP_apiKey,
	authDomain: process.env.REACT_APP_authDomain,
	projectId: process.env.REACT_APP_projectId,
	storageBucket: process.env.REACT_APP_storageBucket,
	messagingSenderId: process.env.REACT_APP_messagingSenderId,
	appId: process.env.REACT_APP_appId,
	measurementId: process.env.REACT_APP_measurementId
};


const app = initializeApp(firebaseConfig);
if (!isPrerendering() && !isPrerenderValidation()) {
	getAnalytics(app);
}

export const theme = createTheme({
	palette: {
		primary: {
			light: "#b4befe",
			main: "#89b4fa",
			dark: "#74c7ec",
		},
		secondary: {
			main: "#a6e3a1",
		},
		background: {
			default: "#11111b",
			paper: "#1e1e2e"
		},
		text: {
			primary: "#cdd6f4",
			secondary: "#a6adc8",
			disabled: "#7f849c"
		}
	},
	shape: {
		borderRadius: 4,
	},
	components: {
		MuiAppBar: {
			styleOverrides: {
				root: {
					backgroundImage: "none",
					backgroundColor: "#181825",
					borderBottom: "1px solid #45475a",
					boxShadow: "none",
				},
			},
		},
		MuiPaper: {
			styleOverrides: {
				root: {
					backgroundImage: "none",
					backgroundColor: "#1e1e2e",
					border: "1px solid #45475a",
					boxShadow: "none",
				},
			},
		},
		MuiButton: {
			styleOverrides: {
				root: {
					borderRadius: 2,
					letterSpacing: 0,
					fontWeight: 600,
					color: "#cdd6f4",
					"&:hover": {
						backgroundColor: "#313244",
					},
				},
			},
		},
		MuiIconButton: {
			styleOverrides: {
				root: {
					color: "#89b4fa",
					"&:hover": {
						backgroundColor: "#313244",
					},
				},
			},
		},
		MuiDivider: {
			styleOverrides: {
				root: {
					borderColor: "#45475a",
				},
			},
		},
		MuiAvatarGroup: {
			styleOverrides: {
				root: {
					".MuiAvatar-root": {
						border: 'none'
					}
				},
			}
		}
	}
});

export type ProjectRefs = Map<Project, React.RefObject<HTMLDivElement>>;
export type EmploymentRoleRefs = Map<EmploymentRole, React.RefObject<HTMLDivElement>>;

const App = () => {

	const titleCardRef = React.createRef<HTMLDivElement>();
	const aboutCardRef = React.createRef<HTMLDivElement>();
	const experienceCardRef = React.createRef<HTMLDivElement>();
	const resumeCardRef = React.createRef<HTMLDivElement>();

	const employmentRoleRefs = React.useMemo<EmploymentRoleRefs>(() => {
		const refs: EmploymentRoleRefs = new Map();
		EmploymentRole.All.forEach(role => refs.set(role, React.createRef<HTMLDivElement>()));
		return refs;
	}, []);

	return (<>
		<ThemeProvider theme={theme}>
			<CssBaseline enableColorScheme />
			<NavigationBar />
			<Container sx={{ pt: 4, pb: 10 }} maxWidth="md">
				<TitleCard aboutCardRef={aboutCardRef} titleCardRef={titleCardRef} />
				<AboutCard aboutCardRef={aboutCardRef} />
				<ExperienceCard
					experienceCardRef={experienceCardRef}
					employmentRoleRefs={employmentRoleRefs} />
				<ResumeCard resumeCardRef={resumeCardRef} />
			</Container>
			<BottomCard
				titleCardRef={titleCardRef}
				aboutCardRef={aboutCardRef}
				experienceCardRef={experienceCardRef}
				resumeCardRef={resumeCardRef} />
		</ThemeProvider>
	</>);
}

export default App;
