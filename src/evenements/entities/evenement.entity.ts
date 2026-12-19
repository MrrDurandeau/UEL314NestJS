import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Billet } from '../../billets/entities/billet.entity';

@Table
export class Evenement extends Model {
	@Column({ type: DataType.STRING, allowNull: false })
	type: string;
	
	@Column({ type: DataType.STRING, allowNull: false })
	categorie: string;
	
	@Column({ type: DataType.DATE, allowNull: false })
	date: Date;
	
	@Column({ type: DataType.STRING, allowNull: false })
	lieu: string;
	
	@Column({ type: DataType.STRING, allowNull: false })
	ville: string;
	
	@Column({ type: DataType.STRING, allowNull: true })
	description?: string;
	
	@HasMany(() => Billet)
	billets: Billet[];
}
