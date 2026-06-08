import React, { useState, useEffect } from 'react';
import { AppShell, Burger, Group, NavLink, Title, Stack, Text, Box, Divider } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {ReportAnalytics} from './reportAnallytics';
import{MapLayouts} from './map';
import { 
   IconAlertTriangle, IconFlame, IconDroplet, 
  IconRoute, IconSettings, IconUsers, IconReportAnalytics, IconCategory,
  IconBarrierBlock
} from '@tabler/icons-react';

import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';
import 'leaflet-polylinedecorator';





export function CrisisDashboardLayout() {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  

  const [activeSystemView, setActiveSystemView] = useState('map');
  // Track current active dynamic vector filter inside classification ('all', 'flooding', 'fire', 'road_damage')
  const [activeIncidentFilter, setActiveIncidentFilter] = useState('all');
  // Sync with device hardware location coordinates
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
        
        },
        (error) => console.warn("Location tracking fallback active:", error.message)
      );
    }
  }, []);
  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 340,
        breakpoint: 'sm',
        collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
      }}
      padding="0"
    >
    
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={mobileOpened} onClick={toggleMobile} hiddenFrom="sm" size="sm" />
            <Burger opened={desktopOpened} onClick={toggleDesktop} visibleFrom="sm" size="sm" />
            <Title order={4} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <IconAlertTriangle color="#e03131" size={24} /> 
              <span>Crisis Operations Center</span>
            </Title>
          </Group>
          
         
        </Group>
      </AppShell.Header>

      {/* --- EXPANDED NAVIGATION SIDEBAR --- */}
      <AppShell.Navbar p="xs" style={{ overflowY: 'auto' }}>
        <Stack gap="xs">          
          {/* Section 1: Core Operations */}
          <Text size="xs" fw={700} c="dimmed" tt="uppercase" lts="1px" px="xs" mt="xs">
            Core Operations
          </Text>
                    <NavLink 
            label="Live Incident Map" 
            description="Real-time geo-tracking dashboard"
            leftSection={<IconRoute size={18} />} 
            active={activeSystemView === 'map' && activeIncidentFilter === 'all'}
            onClick={() => { 
              setActiveSystemView('map'); 
              setActiveIncidentFilter('all');
           
            }}
            style={{ borderRadius: '6px' }}
          />

          {/* Collapsible Incident Types Navigator with explicit handlers */}
          <NavLink
            label="Crisis Classification"
            leftSection={<IconCategory size={18} />}
            style={{ borderRadius: '6px' }}
            defaultOpened
          >
            <NavLink 
              label="Flooding Risks" 
              leftSection={<IconDroplet size={16} color="#1c7ed6" />}
              active={activeSystemView === 'map' && activeIncidentFilter === 'flood'}
              onClick={() => {
                setActiveSystemView('map');
                setActiveIncidentFilter('flood');              
              }}
            />
            <NavLink 
              label="Fire Emergencies" 
              leftSection={<IconFlame size={16} color="#e03131" />}
              active={activeSystemView === 'map' && activeIncidentFilter === 'fire'}
              onClick={() => {
                setActiveSystemView('map');
                setActiveIncidentFilter('fire');
              
              }}
            />
            <NavLink 
              label="Road Damage & Blockades" 
              leftSection={<IconBarrierBlock size={16} color="#f76707" />}
              active={activeSystemView === 'map' && activeIncidentFilter === 'road_damage'}
              onClick={() => {
                setActiveSystemView('map');
                setActiveIncidentFilter('road_damage');
              
              }}
            />
          </NavLink>

          <Divider my="xs" variant="dashed" />
          {/* Section 2: Operational Data Hub */}
          <Text size="xs" fw={700} c="dimmed" tt="uppercase" lts="1px" px="xs">
            Analytics & Logs
          </Text>
          <NavLink 
            label="Reporting & Analytics" 
           leftSection={<IconReportAnalytics size={18} />} 
            active={activeSystemView === 'reporting'}
            onClick={() => setActiveSystemView('reporting')}
            style={{ borderRadius: '6px' }}
          />

          <Divider my="xs" variant="dashed" />
          {/* Section 3: Identity & System Security */}
          <Text size="xs" fw={700} c="dimmed" tt="uppercase" lts="1px" px="xs">
            Administration
          </Text>
          <NavLink 
            label="User Management" 
            leftSection={<IconUsers size={18} />} 
            active={activeSystemView === 'users'}
            onClick={() => setActiveSystemView('users')}
            style={{ borderRadius: '6px' }}
          />
          <NavLink 
            label="System Settings" 
            leftSection={<IconSettings size={18} />} 
            active={activeSystemView === 'settings'}
            onClick={() => setActiveSystemView('settings')}
            style={{ borderRadius: '6px' }}
          />
          <Divider my="xs" variant="solid" /> </Stack>
      </AppShell.Navbar>
      {/* --- MAIN SYSTEM INTERACTION STAGE --- */}
      <AppShell.Main h="100vh">
     {/* Dynamic Route View 1: Main Mapping Node */}
        {activeSystemView === 'map' && (
         <MapLayouts/>
        )}
        {/* Dynamic Route View 2: Reporting Module Dashboard */}
        {activeSystemView === 'reporting' && (
         <ReportAnalytics/>
        )}
        {/* Dynamic Route View 3: User Management Console */}
        {activeSystemView === 'users' && (
          <Box p="xl">
            <Title order={3} mb="xs">Identity Governance & Roles</Title>
            <Text c="dimmed" size="sm">Provision ground dispatch operators, assign clearing authorization tiers, and log emergency profile tasks.</Text>
          </Box>
        )}
        {/* Dynamic Route View 4: Core System Configurations */}
        {activeSystemView === 'settings' && (
          <Box p="xl">
            <Title order={3} mb="xs">Infrastructure Settings</Title>
            <Text c="dimmed" size="sm">Modify default telemetry refresh rates, integrate outbound SMS emergency relays, or tweak data retention levels.</Text>
          </Box>
        )}
      </AppShell.Main>
    </AppShell>
  );
}