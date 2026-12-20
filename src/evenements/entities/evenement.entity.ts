import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Billet } from '../../billets/entities/billet.entity';

@Table({ tableName: 'Evenements' })
export class Evenement extends Model {
	@Column({ type: DataType.STRING, allowNull: false })
	declare nom: string;
	
	@Column({ type: DataType.STRING, allowNull: false })
	declare categorie: string;
	
	@Column({ type: DataType.DATE, allowNull: false })
	declare date: Date;
	
	@Column({ type: DataType.STRING, allowNull: false })
	declare lieu: string;
	
	@Column({ type: DataType.STRING, allowNull: false })
	declare ville: string;
	
	@Column({ type: DataType.STRING, allowNull: true })
	declare description?: string;
	
	@HasMany(() => Billet, { onDelete: 'CASCADE' })
	declare billets: Billet[];
}
