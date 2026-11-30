import { Chip } from "@mui/material";
import { FlagRounded } from "@mui/icons-material";
import type { PriorityLevel } from "../types/user";

interface PriorityBadgeProps {
  priority?: PriorityLevel;
}

const PRIORITY_CONFIG: Record<PriorityLevel, { bg: string; color: string; label: string }> = {
  High: { bg: "#fee2e2", color: "#991b1b", label: "High" },
  Medium: { bg: "#fef3c7", color: "#92400e", label: "Medium" },
  Low: { bg: "#dcfce7", color: "#166534", label: "Low" },
};

export const PriorityBadge = ({ priority = "Medium" }: PriorityBadgeProps) => {
  const config = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.Medium;

  return (
    <Chip
      size="small"
      icon={<FlagRounded sx={{ fontSize: 15, color: `${config.color} !important` }} />}
      label={config.label}
      aria-label={`Priority: ${config.label}`}
      sx={{
        backgroundColor: config.bg,
        color: config.color,
        fontWeight: 700,
        fontSize: "12px",
        height: "24px",
        borderRadius: "8px",
        "& .MuiChip-label": {
          px: "8px",
        },
      }}
    />
  );
};
