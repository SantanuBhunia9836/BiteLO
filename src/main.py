import matplotlib.pyplot as plt
import numpy as np

# Create the figure and axis objects
fig, ax = plt.subplots()

# Define the points for the girl's head, body, and arms
head_pos = [0, 0]
body_pos = [0, -150]
left_arm_pos = [-75, -180]
right_arm_pos = [75, -180]

# Set the fill color for the body and arms
fill_color = '#FFD700'

# Create a Polygon to represent the body and head
body_head = plt.Polygon([body_pos, head_pos], fill=True, edgecolor='none', facecolor=fill_color)
ax.add_patch(body_head)

# Create a line segment for each arm
left_arm = plt.Line2D([0, left_arm_pos[0]], [0, left_arm_pos[1]], linestyle='--', color=fill_color, linewidth=3)
right_arm = plt.Line2D([0, right_arm_pos[0]], [0, right_arm_pos[1]], linestyle='--', color=fill_color,
linewidth=3)
ax.add_line(left_arm)
ax.add_line(right_arm)

# Set the limits and display the plot
plt.axis('off')
plt.show()