import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import {
  ErrorResponseDto,
  PaginationMetaDto,
  PaginationResultDto,
  SuccessResponseDto,
} from '../dto/api-response.dto';

export const JsonSuccessResponse = (
  model?: any,
  statusCode = 200,
  message = 'Success',
) => {
  return applyDecorators(
    ...(model ? [ApiExtraModels(SuccessResponseDto, model)] : []),
    ApiResponse({
      status: statusCode,
      description: message,
      schema: {
        allOf: [
          { $ref: getSchemaPath(SuccessResponseDto) },
          {
            properties: {
              statusCode: {
                type: 'integer',
                example: statusCode,
              },
              message: { type: 'string', example: message },
              data: model
                ? {
                    oneOf: [
                      { $ref: getSchemaPath(model) },
                      {
                        type: 'array',
                        items: {
                          $ref: getSchemaPath(model),
                        },
                      },
                    ],
                  }
                : { type: 'null', example: null },
            },
          },
        ],
      },
    }),
  );
};

export const JsonErrorResponse = (
  statusCode: number,
  errorsOrArrayFlag?: true | string | string[],
) => {
  const message = getReasonPhrase(statusCode);

  const isArrayMessage = errorsOrArrayFlag === true;
  const errors = errorsOrArrayFlag !== true ? errorsOrArrayFlag : undefined;

  const isBadRequest = statusCode === 400;

  const errorSchema =
    isBadRequest && isArrayMessage
      ? {
          type: 'array',
          items: { type: 'string' },
          example: ['email member@gmail.com already exists'],
        }
      : isArrayMessage
        ? {
            type: 'array',
            items: { type: 'string' },
            example: Array.isArray(errors) ? errors : [errors ?? message],
          }
        : {
            type: 'string',
            example: typeof errors === 'string' ? errors : message,
          };

  return applyDecorators(
    ApiExtraModels(ErrorResponseDto),
    ApiResponse({
      status: statusCode,
      description: message,
      schema: {
        allOf: [
          { $ref: getSchemaPath(ErrorResponseDto) },
          {
            properties: {
              statusCode: {
                type: 'integer',
                example: statusCode,
              },
              timestamp: {
                type: 'string',
                example: new Date().toISOString(),
              },
              path: {
                type: 'string',
                example: '/api/v1/users/9',
              },
              method: { type: 'string', example: 'POST' },
              message: { type: 'string', example: message },
              errors: errorSchema,
              trace_id: {
                type: 'string',
                example: '9afc545f-eca0-4de5-98d0-c4bb1bd84587',
              },
            },
          },
        ],
      },
    }),
  );
};

export const JsonPagingResponse = <TModel extends Type<unknown>>(
  model?: TModel,
  statusCode = 200,
  message = 'Success',
  withPaging = true,
) => {
  return applyDecorators(
    ...(model
      ? [ApiExtraModels(PaginationResultDto, PaginationMetaDto, model)]
      : []),
    ApiResponse({
      status: statusCode,
      description: message,
      schema: {
        allOf: [
          { $ref: getSchemaPath(PaginationResultDto) },
          {
            properties: {
              statusCode: {
                type: 'integer',
                example: statusCode,
              },
              message: { type: 'string', example: message },
              data: model
                ? {
                    type: 'array',
                    items: { $ref: getSchemaPath(model) },
                  }
                : {
                    type: 'array',
                    items: { type: 'null' },
                    example: [],
                  },
              ...(withPaging && {
                paging: {
                  $ref: getSchemaPath(PaginationMetaDto),
                },
              }),
            },
          },
        ],
      },
    }),
  );
};

const HttpStatusMessageMap: Record<number, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  422: 'Unprocessable Entity',
  500: 'Internal Server Error',
  201: 'Created',
  200: 'OK',
};

function getReasonPhrase(code: number): string {
  return HttpStatusMessageMap[code] || 'Error';
}
