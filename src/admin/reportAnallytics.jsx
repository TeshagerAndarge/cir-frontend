import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Text,
  Title,
  Group,
  Stack,
  Button,
  Badge,
  Table,
  ActionIcon,
  Tooltip,

  TextInput,
  Card,
  RingProgress
} from '@mantine/core';
import { 
  IconUsers, 
  IconAlertOctagon, // Replaced IconShieldAlert with an icon available in your version
  IconAlertTriangle,
  IconCheck,
  IconX,
  IconSearch,
  IconFilter,

  IconTrendingUp,
  IconClock
} from '@tabler/icons-react';

// Mock Data for Dashboard Metrics
const statsData = [
  { title: 'Active Users', value: '1,248', icon: IconUsers, color: 'blue', description: '+12% from last week' },
  { title: 'Pending Approvals', value: '14', icon: IconClock, color: 'orange', description: 'Requires immediate review' },
  { title: 'System Status', value: 'Optimal', icon: IconCheck, color: 'green', description: 'All systems operational' },
];

const initialApplications = [
  { id: 1, name: 'Abebe Kebede', email: 'abebe@email.com', type: 'Merchant', date: '2026-06-05', status: 'Pending' },
  { id: 2, name: 'Chaltu Tesfaye', email: 'chaltu@email.com', type: 'Driver', date: '2026-06-04', status: 'Approved' },
  { id: 3, name: 'Dawit Yohannes', email: 'dawit@email.com', type: 'Merchant', date: '2026-06-02', status: 'Rejected' },
  { id: 4, name: 'Etenesh Alemu', email: 'etenesh@email.com', type: 'Driver', date: '2026-06-01', status: 'Pending' },
];

export  function ReportAnalytics() {
  const [applications, setApplications] = useState(initialApplications);
  const [searchTerm, setSearchTerm] = useState('');

  const handleStatusChange = (id, newStatus) => {
    setApplications(prev =>
      prev.map(app => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const filteredApplications = applications.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const rows = filteredApplications.map((element) => (
    <Table.Tr key={element.id}>
      <Table.Td fw={500}>{element.name}</Table.Td>
      <Table.Td>{element.email}</Table.Td>
      <Table.Td>
        <Badge variant="light" color={element.type === 'Merchant' ? 'cyan' : 'grape'}>
          {element.type}
        </Badge>
      </Table.Td>
      <Table.Td>{element.date}</Table.Td>
      <Table.Td>
        <Badge 
          color={element.status === 'Approved' ? 'green' : element.status === 'Rejected' ? 'red' : 'yellow'} 
          variant="filled"
        >
          {element.status}
        </Badge>
      </Table.Td>
      <Table.Td>
        {element.status === 'Pending' && (
          <Group gap={8}>
            <Tooltip label="Approve">
              <ActionIcon color="green" variant="light" onClick={() => handleStatusChange(element.id, 'Approved')}>
                <IconCheck size={16} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Reject">
              <ActionIcon color="red" variant="light" onClick={() => handleStatusChange(element.id, 'Rejected')}>
                <IconX size={16} />
              </ActionIcon>
            </Tooltip>
          </Group>
        )}
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Box p="md">
      <Group justify="space-between" mb="xl">
        <Stack gap={4}>
          <Title order={2}>Admin Command Center</Title>
          <Text size="sm" c="dimmed">Overview of platform performance and operational logs.</Text>
        </Stack>
        <Group>
       
        </Group>
      </Group>

      {/* Top Cards Statistics Section */}
      <Grid mb="xl">
        {statsData.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Grid.Col key={index} span={{ base: 12, sm: 6, md: 4 }}>
              <Paper withBorder p="md" radius="md">
                <Group justify="space-between">
                  <Text size="xs" c="dimmed" fw={700} tt="uppercase">{stat.title}</Text>
                  <IconComponent size={22} color={`var(--mantine-color-${stat.color}-6)`} />
                </Group>
                <Group align="flex-end" gap="xs" mt={25}>
                  <Text size="xl" fw={700} lts={-1}>{stat.value}</Text>
                </Group>
                <Text size="xs" c="dimmed" mt={7}>{stat.description}</Text>
              </Paper>
            </Grid.Col>
          );
        })}
      </Grid>

      <Grid mb="xl">
        {/* System Activity Chart / Analytics Card Representation */}
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Paper withBorder p="md" radius="md" h="100%">
            <Group justify="space-between" mb="md">
              <Title order={4}>Platform Registration </Title>
              <Badge color="blue" leftSection={<IconTrendingUp size={12} />}>Realtime</Badge>
            </Group>
            <Box h={200} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
              <RingProgress
                roundCaps
                thickness={8}
                sections={[{ value: 40, color: 'cyan' }, { value: 25, color: 'orange' }, { value: 15, color: 'green' }]}
                label={<Text ta="center" fw={700} size="xl">80%</Text>}
              />
              <Stack gap="xs">
                <Group gap="xs"><Box w={12} h={12} bg="cyan" style={{ borderRadius: '50%' }} /><Text size="xs">Merchants (40%)</Text></Group>
                <Group gap="xs"><Box w={12} h={12} bg="orange" style={{ borderRadius: '50%' }} /><Text size="xs">Drivers (25%)</Text></Group>
                <Group gap="xs"><Box w={12} h={12} bg="green" style={{ borderRadius: '50%' }} /><Text size="xs">Customers (15%)</Text></Group>
              </Stack>
            </Box>
          </Paper>
        </Grid.Col>

        {/* System Health / Security Panel */}
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Paper withBorder p="md" radius="md" h="100%">
            <Title order={4} mb="md">Security & Integrity Logs</Title>
            <Stack gap="sm">
              <Card withBorder padding="sm" radius="md" bg="var(--mantine-color-red-light)">
                <Group gap="sm" wrap="nowrap">
                  {/* Line 845 Fix: Using the corrected IconAlertOctagon icon instance */}
                  <IconAlertOctagon size={24} color="var(--mantine-color-red-6)" />
                  <Box style={{ flex: 1 }}>
                    <Text size="sm" fw={600} c="red.9">High Drawdown Breach</Text>
                    <Text size="xs" c="red.8">User verification failed repeatedly matching blocked geolocation constraints.</Text>
                  </Box>
                </Group>
              </Card>
              
              <Card withBorder padding="sm" radius="md" bg="var(--mantine-color-yellow-light)">
                <Group gap="sm" wrap="nowrap">
                  <IconAlertTriangle size={24} color="var(--mantine-color-yellow-6)" />
                  <Box style={{ flex: 1 }}>
                    <Text size="sm" fw={600} c="yellow.9">API Latency Warning</Text>
                    <Text size="xs" c="yellow.8">External database sync pipeline latency spiked above 450ms.</Text>
                  </Box>
                </Group>
              </Card>
            </Stack>
          </Paper>
        </Grid.Col>
      </Grid>

      {/* Main Table Segment for Approvals and Management */}
      <Paper withBorder p="md" radius="md">
        <Group justify="space-between" mb="md">
          <Title order={4}>Registration Requests Approval Board</Title>
          <Group>
            <TextInput
              placeholder="Search by name or email..."
              leftSection={<IconSearch size={16} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.currentTarget.value)}
            />
            <Button variant="default" leftSection={<IconFilter size={16} />}>Filter</Button>
          </Group>
        </Group>

        <Table.ScrollContainer minWidth={800}>
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Full Name</Table.Th>
                <Table.Th>Email Address</Table.Th>
                <Table.Th>Account Type</Table.Th>
                <Table.Th>Submission Date</Table.Th>
                <Table.Th>Status State</Table.Th>
                <Table.Th>Actions Handlers</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {rows.length > 0 ? rows : (
                <Table.Tr>
                  <Table.Td colSpan={6} ta="center">
                    <Text c="dimmed">No entries matching filter benchmarks found</Text>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Paper>
    </Box>
  );
}