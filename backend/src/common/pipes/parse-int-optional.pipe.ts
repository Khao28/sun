import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIntOptionalPipe implements PipeTransform<string, number | undefined> {
  transform(value: string): number | undefined {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }
    const parsed = parseInt(value, 10);
    if (isNaN(parsed)) {
      throw new BadRequestException('ค่าต้องเป็นตัวเลขเท่านั้น');
    }
    return parsed;
  }
}
