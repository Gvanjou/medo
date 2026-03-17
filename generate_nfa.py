import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyArrowPatch
import numpy as np

fig, ax = plt.subplots(1, 1, figsize=(14, 9))
ax.set_xlim(-0.5, 13.5)
ax.set_ylim(-1.5, 8.5)
ax.set_aspect('equal')
ax.axis('off')

# ── colour palette ──────────────────────────────────────────────────────────
CLR_ACCEPT  = '#d4edda'   # green tint  – accept state
CLR_NORMAL  = '#cce5ff'   # blue tint   – normal state
CLR_BORDER  = '#2c3e50'
ARROW_CLR   = '#2c3e50'
LABEL_CLR   = '#2c3e50'

R = 0.55   # circle radius

# ── state positions ──────────────────────────────────────────────────────────
# q0 is shared start/accept state (centre)
# mod-3 cycle (top arc):   q0 → q1 → q2 → q0
# mod-5 cycle (bottom arc): q0 → r1 → r2 → r3 → r4 → q0

positions = {
    'q0': (6.5, 4.0),
    # mod-3 arc (upper)
    'q1': (3.5, 6.5),
    'q2': (1.0, 4.0),
    # mod-5 arc (lower)
    'r1': (4.5, 1.5),
    'r2': (6.5, -0.5),
    'r3': (8.5, 1.5),
    'r4': (9.5, 4.0),
}

labels = {
    'q0': r'$q_0$',
    'q1': r'$q_1$',
    'q2': r'$q_2$',
    'r1': r'$r_1$',
    'r2': r'$r_2$',
    'r3': r'$r_3$',
    'r4': r'$r_4$',
}

accept_states = {'q0'}
start_state   = 'q0'

# ── draw states ──────────────────────────────────────────────────────────────
for name, (x, y) in positions.items():
    color = CLR_ACCEPT if name in accept_states else CLR_NORMAL
    circle = plt.Circle((x, y), R, color=color, ec=CLR_BORDER, lw=2, zorder=3)
    ax.add_patch(circle)
    if name in accept_states:
        inner = plt.Circle((x, y), R - 0.10, color='none', ec=CLR_BORDER, lw=1.5, zorder=4)
        ax.add_patch(inner)
    ax.text(x, y, labels[name], ha='center', va='center',
            fontsize=15, fontweight='bold', color=LABEL_CLR, zorder=5)

# ── start arrow ──────────────────────────────────────────────────────────────
sx, sy = positions[start_state]
ax.annotate('', xy=(sx - R, sy),
            xytext=(sx - R - 1.1, sy),
            arrowprops=dict(arrowstyle='->', color=ARROW_CLR, lw=2))
ax.text(sx - R - 1.15, sy + 0.15, 'start', ha='right', fontsize=11,
        color=LABEL_CLR)

# ── helper: draw curved arrow ─────────────────────────────────────────────────
def arrow(ax, src, dst, label, rad=0.25, label_offset=(0, 0.25), fs=13):
    x1, y1 = positions[src]
    x2, y2 = positions[dst]
    ax.annotate('',
                xy=(x2, y2), xytext=(x1, y1),
                arrowprops=dict(
                    arrowstyle='->', color=ARROW_CLR, lw=2,
                    connectionstyle=f'arc3,rad={rad}',
                    shrinkA=R*72, shrinkB=R*72))
    mx = (x1 + x2) / 2
    my = (y1 + y2) / 2
    dx, dy = x2 - x1, y2 - y1
    length = np.hypot(dx, dy)
    # perpendicular offset for label
    px, py = -dy / length * rad * 3.5, dx / length * rad * 3.5
    lx = mx + px + label_offset[0]
    ly = my + py + label_offset[1]
    ax.text(lx, ly, label, ha='center', va='center',
            fontsize=fs, color=LABEL_CLR, fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.15', fc='white', ec='none', alpha=0.85))

# ── mod-3 cycle: q0 → q1 → q2 → q0 ─────────────────────────────────────────
arrow(ax, 'q0', 'q1', '1', rad=-0.2, label_offset=(0, 0.2))
arrow(ax, 'q1', 'q2', '1', rad=-0.2, label_offset=(0, 0.2))
arrow(ax, 'q2', 'q0', '1', rad=-0.2, label_offset=(0, 0.2))

# ── mod-5 cycle: q0 → r1 → r2 → r3 → r4 → q0 ──────────────────────────────
arrow(ax, 'q0', 'r1', '1', rad=0.2, label_offset=(0.2, 0))
arrow(ax, 'r1', 'r2', '1', rad=0.2, label_offset=(0.2, 0))
arrow(ax, 'r2', 'r3', '1', rad=0.2, label_offset=(0.2, 0))
arrow(ax, 'r3', 'r4', '1', rad=0.2, label_offset=(0.2, 0))
arrow(ax, 'r4', 'q0', '1', rad=0.2, label_offset=(0.2, 0))

# ── annotation: mod-3 path label ─────────────────────────────────────────────
ax.text(2.2, 7.2, 'mod-3 cycle  (length 3)',
        fontsize=11, color='#155724',
        bbox=dict(boxstyle='round,pad=0.4', fc='#d4edda', ec='#155724', lw=1))

# ── annotation: mod-5 path label ─────────────────────────────────────────────
ax.text(5.5, -1.3, 'mod-5 cycle  (length 5)',
        fontsize=11, color='#004085',
        bbox=dict(boxstyle='round,pad=0.4', fc='#cce5ff', ec='#004085', lw=1))

# ── title ─────────────────────────────────────────────────────────────────────
ax.set_title(
    'NFA  M  accepting  L = { 1\u1d35 : i \u2261 0 mod 3 }  \u222a  { 1\u1d35 : i \u2261 0 mod 5 }',
    fontsize=13, fontweight='bold', pad=12, color=CLR_BORDER)

# ── legend ────────────────────────────────────────────────────────────────────
legend_elements = [
    mpatches.Patch(facecolor=CLR_ACCEPT, edgecolor=CLR_BORDER, label='Accept state (double circle)'),
    mpatches.Patch(facecolor=CLR_NORMAL, edgecolor=CLR_BORDER, label='Non-accept state'),
]
ax.legend(handles=legend_elements, loc='upper right', fontsize=10)

plt.savefig('/workspace/public/nfa_diagram.png', dpi=150, bbox_inches='tight',
            facecolor='white')
print("Saved to /workspace/public/nfa_diagram.png")
