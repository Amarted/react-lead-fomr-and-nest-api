import { Entity, PrimaryKey, Property } from '@mikro-orm/decorators/legacy';

/**
 * Запись лида в базе данных
 */
@Entity({ tableName: 'leads' })
export class DbLead {
  @PrimaryKey({ type: 'uuid' })
  public id!: string;

  @Property()
  public name!: string;

  @Property()
  public contact!: string;

  @Property()
  public company!: string;

  @Property()
  public comment!: string;

  @Property()
  public agree!: boolean;

  @Property({
    type: 'datetime',
    onCreate: () => new Date(),
  })
  public createdAt: Date = new Date();

  @Property({
    type: 'datetime',
    onUpdate: () => new Date(),
  })
  public updatedAt: Date = new Date();
}
