import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./input";
import { Label } from "./label";

/**
 * Input component from shadcn/ui
 * A styled input field for forms.
 */
const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "tel", "url"],
      description: "The type of input",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    disabled: {
      control: "boolean",
      description: "Whether the input is disabled",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

/**
 * Default text input
 */
export const Default: Story = {
  args: {
    type: "text",
    placeholder: "Enter text...",
  },
};

/**
 * Email input
 */
export const Email: Story = {
  args: {
    type: "email",
    placeholder: "email@example.com",
  },
};

/**
 * Password input
 */
export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password",
  },
};

/**
 * Disabled input
 */
export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
  },
};

/**
 * Input with label
 */
export const WithLabel: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input type="email" id="email" placeholder="Email" />
    </div>
  ),
};

/**
 * Input with error styling (using className)
 */
export const WithError: Story = {
  render: () => (
    <div className="grid w-full max-w-sm items-center gap-1.5">
      <Label htmlFor="email-error" className="text-destructive">
        Email
      </Label>
      <Input
        type="email"
        id="email-error"
        placeholder="Email"
        className="border-destructive"
      />
      <p className="text-sm text-destructive">Please enter a valid email address.</p>
    </div>
  ),
};

/**
 * Search input
 */
export const Search: Story = {
  args: {
    type: "search",
    placeholder: "Search...",
    className: "w-[300px]",
  },
};
