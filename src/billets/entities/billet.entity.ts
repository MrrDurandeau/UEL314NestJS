import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Evenement } from '../../evenements/entities/evenement.entity';

@Table({ tableName: 'Billets' })
export class Billet extends Model {
	@ForeignKey(() => Evenement)
	@Column({ type: DataType.INTEGER, allowNull: false })
	declare eventId: number;

	@Column({ type: DataType.STRING, allowNull: false })
	declare client: string;

	@Column({ type: DataType.STRING, allowNull: true })
	declare classe?: string;

	@Column({ type: DataType.STRING, allowNull: true })
	declare type?: string;

	@Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
	declare prix: string;

	@Column({ type: DataType.DATE, allowNull: false })
	declare dateAchat: Date;

	@Column({ type: DataType.INTEGER, allowNull: true })
	declare numeroPlace?: number;

	@BelongsTo(() => Evenement, { onDelete: 'CASCADE' })
	declare evenement: Evenement;
}