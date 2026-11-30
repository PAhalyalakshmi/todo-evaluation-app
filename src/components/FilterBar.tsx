import { useContext } from "react";
import { Box, Button, Chip, Typography } from "@mui/material";
import { CalendarMonthRounded, FilterListOffRounded, FlagRounded } from "@mui/icons-material";
import { useTheme } from "@emotion/react";
import { TaskContext } from "../contexts/TaskContext";
import { getFontColor } from "../utils";
import type { DateFilterOption, PriorityLevel } from "../types/user";

const DATE_FILTERS: { value: DateFilterOption; label: string }[] = [
  { value: "all", label: "All Dates" },
  { value: "today", label: "Today" },
  { value: "upcoming", label: "Upcoming" },
  { value: "overdue", label: "Overdue" },
  { value: "noDeadline", label: "No Deadline" },
];

const PRIORITY_FILTERS: { value: PriorityLevel | "all"; label: string }[] = [
  { value: "all", label: "All Priorities" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

export const FilterBar = () => {
  const { dateFilter, setDateFilter, priorityFilter, setPriorityFilter, resetFilters } =
    useContext(TaskContext);
  const theme = useTheme();
  const textColor = getFontColor(theme.secondary);

  const hasActiveFilters = dateFilter !== "all" || priorityFilter !== "all";

  return (
    <Box
      component="section"
      aria-label="Filter tasks by date and priority"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1.25,
        mb: 1.5,
        p: 1.5,
        borderRadius: "16px",
        backgroundColor: "rgba(255, 255, 255, 0.06)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
      }}
    >
      {/* Date Filter Row */}
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75 }}>
        <Typography
          variant="caption"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            fontWeight: 700,
            color: textColor,
            opacity: 0.85,
            mr: 0.5,
          }}
        >
          <CalendarMonthRounded fontSize="small" />
          Date:
        </Typography>

        {DATE_FILTERS.map((item) => {
          const active = dateFilter === item.value;
          return (
            <Chip
              key={item.value}
              label={item.label}
              size="small"
              clickable
              onClick={() => setDateFilter(item.value)}
              aria-pressed={active}
              sx={{
                fontWeight: active ? 700 : 500,
                backgroundColor: active ? theme.primary : "rgba(255, 255, 255, 0.1)",
                color: active ? getFontColor(theme.primary) : textColor,
                "&:hover": {
                  backgroundColor: active ? theme.primary : "rgba(255, 255, 255, 0.18)",
                },
              }}
            />
          );
        })}
      </Box>

      {/* Priority Filter Row */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75 }}>
          <Typography
            variant="caption"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              fontWeight: 700,
              color: textColor,
              opacity: 0.85,
              mr: 0.5,
            }}
          >
            <FlagRounded fontSize="small" />
            Priority:
          </Typography>

          {PRIORITY_FILTERS.map((item) => {
            const active = priorityFilter === item.value;
            return (
              <Chip
                key={item.value}
                label={item.label}
                size="small"
                clickable
                onClick={() => setPriorityFilter(item.value)}
                aria-pressed={active}
                sx={{
                  fontWeight: active ? 700 : 500,
                  backgroundColor: active ? theme.primary : "rgba(255, 255, 255, 0.1)",
                  color: active ? getFontColor(theme.primary) : textColor,
                  "&:hover": {
                    backgroundColor: active ? theme.primary : "rgba(255, 255, 255, 0.18)",
                  },
                }}
              />
            );
          })}
        </Box>

        {hasActiveFilters && (
          <Button
            size="small"
            variant="outlined"
            startIcon={<FilterListOffRounded />}
            onClick={resetFilters}
            sx={{
              borderRadius: "10px",
              textTransform: "none",
              color: textColor,
              borderColor: "rgba(255, 255, 255, 0.25)",
            }}
          >
            Reset Filters
          </Button>
        )}
      </Box>
    </Box>
  );
};
