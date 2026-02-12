import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./badge";

/**
 * Badge component from shadcn/ui
 * A small status indicator for highlighting information.
 */
const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline"],
      description: "The visual style of the badge",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

/**
 * Default badge style
 */
export const Default: Story = {
  args: {
    children: "Badge",
  },
};

/**
 * Secondary variant
 */
export const Secondary: Story = {
  args: {
    children: "Secondary",
    variant: "secondary",
  },
};

/**
 * Destructive variant for errors/warnings
 */
export const Destructive: Story = {
  args: {
    children: "Error",
    variant: "destructive",
  },
};

/**
 * Outline variant
 */
export const Outline: Story = {
  args: {
    children: "Outline",
    variant: "outline",
  },
};

/**
 * All variants displayed together
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

/**
 * Badges for status indicators
 */
export const StatusIndicators: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge className="bg-green-500">Active</Badge>
      <Badge className="bg-yellow-500">Pending</Badge>
      <Badge variant="destructive">Inactive</Badge>
      <Badge variant="outline">Draft</Badge>
    </div>
  ),
};
