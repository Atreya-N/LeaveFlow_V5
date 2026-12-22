"""add paid leave balance to employees

Revision ID: 7b4c9d2e1f63
Revises: 1a92bfb7a524
Create Date: 2026-12-22
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "7b4c9d2e1f63"
down_revision: Union[str, Sequence[str], None] = "1a92bfb7a524"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "employees",
        sa.Column(
            "paid_leave_balance",
            sa.Integer(),
            nullable=False,
            server_default="0"
        )
    )


def downgrade() -> None:
    op.drop_column("employees", "paid_leave_balance")