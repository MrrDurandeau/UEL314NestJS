import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Evenement } from '../../evenements/entities/evenement.entity';

@Table
export class Billet extends Model {
	@ForeignKey(() => Evenement)
	@Column({ type: DataType.INTEGER, allowNull: false })
	eventId: number;

	@Column({ type: DataType.STRING, allowNull: false })
	client: string;

	@Column({ type: DataType.STRING, allowNull: true })
	classe?: string;

	@Column({ type: DataType.STRING, allowNull: true })
	type?: string;

	@Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
	prix: string;

	@Column({ type: DataType.DATE, allowNull: false })
	dateAchat: Date;

	@Column({ type: DataType.INTEGER, allowNull: true })
	numeroPlace?: number;

	@BelongsTo(() => Evenement)
	evenement: Evenement;
}