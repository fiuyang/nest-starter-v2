import { Injectable } from '@nestjs/common';
import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { EntityManager } from '@mikro-orm/postgresql';

@ValidatorConstraint({ async: true })
@Injectable()
export class UniqueValidator implements ValidatorConstraintInterface {
  constructor(private readonly em: EntityManager) {}

  async validate(value: any, args: ValidationArguments): Promise<boolean> {
    const [entityName, field] = args.constraints;

    const qb = this.em.createQueryBuilder(entityName, 'e');
    qb.where({ [field]: value });

    if (args.object['id']) {
      qb.andWhere({ id: { $ne: args.object['id'] } });
    }

    const exists = await qb.getSingleResult();
    return !exists;
  }

  defaultMessage(args: ValidationArguments) {
    return args.property + ' ' + args.value + ' already exists';
  }
}

export function IsUnique(option: any, validationOption?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      name: 'IsUnique',
      target: object.constructor,
      propertyName: propertyName,
      constraints: option,
      options: validationOption,
      validator: UniqueValidator,
      async: true,
    });
  };
}
