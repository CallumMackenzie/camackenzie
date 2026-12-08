import { Menu } from "@mui/icons-material";
import { AppBar, Box, Button, Container, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography } from "@mui/material";
import React from "react";


export const NavigationBar = (props: {
	aboutCardRef: React.RefObject<HTMLDivElement>,
	experienceCardRef: React.RefObject<HTMLDivElement>,
	resumeCardRef: React.RefObject<HTMLDivElement>,
	titleCardRef: React.RefObject<HTMLDivElement>,
}) => {
	const scrollToSmooth = (ref: React.RefObject<HTMLDivElement>) =>
		ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

	const [mobileOpen, setMobileOpen] = React.useState(false);
	const container = document.body;


	const handleDrawerToggle = () => setMobileOpen((prevState) => !prevState);

	const navItems = [{ name: "home", onClick: () => scrollToSmooth(props.titleCardRef) },
	{ name: "about", onClick: () => scrollToSmooth(props.aboutCardRef) },
	{ name: "experience", onClick: () => scrollToSmooth(props.experienceCardRef) },
	{ name: "resume", onClick: () => scrollToSmooth(props.resumeCardRef) },
	];

	const drawer = (
		<Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
			<Typography variant="h6" sx={{ my: 2 }}>
				Callum Mackenzie
			</Typography>
			<Divider />
			<List>
				{navItems.map((item) => (
					<ListItem key={item.name} disablePadding>
						<ListItemButton sx={{ textAlign: 'center' }} onClick={item.onClick}>
							<ListItemText primary={item.name} />
						</ListItemButton>
					</ListItem>
				))}
			</List>
		</Box>
	);
	return (<>
		<AppBar position='sticky' component={'nav'} className="terminal-nav">
			<Container maxWidth='xl' sx={{
				bgcolor: 'background.paper'
			}}>
				<Toolbar disableGutters sx={{
					bgcolor: 'background.paper',
				}}>
					<IconButton
						color="inherit"
						aria-label="open drawer"
						edge="start"
						onClick={handleDrawerToggle}
						sx={{ mr: 2, display: { sm: 'none' } }}
					>
						<Menu />
					</IconButton>
					<Typography className="terminal-nav-brand" sx={{ mr: 2 }}>
						<span className="terminal-nav-prompt">❯</span> ~/callum
					</Typography>
					<Box sx={{ display: { xs: 'none', sm: 'block' } }}>
						{navItems.map((x, index) => (<Button key={x.name} onClick={x.onClick}>{index + 1}:{x.name}</Button>))}
					</Box>
				</Toolbar>
			</Container>
		</AppBar >
		<nav>
			<Drawer
				container={container}
				variant="temporary"
				open={mobileOpen}
				onClose={handleDrawerToggle}
				ModalProps={{
					keepMounted: true, // Better open performance on mobile.
				}}
				sx={{
					display: { xs: 'block', sm: 'none' },
					'& .MuiDrawer-paper': { boxSizing: 'border-box', width: 150 },
				}}
			>
				{drawer}
			</Drawer>
		</nav>
	</>);
}
