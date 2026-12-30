import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  StandardSchemaValidationPipe,
  UsePipes,
} from '@nestjs/common';
import {
  assignTicketSchema,
  changeStatusSchema,
  createTicketSchema,
  type AssignTicketDto,
  type ChangeStatusDto,
  type CreateTicketDto,
} from './ticket.schema.js';
import { TicketsService } from './tickets.service.js';

@Controller('tickets')
@UsePipes(new StandardSchemaValidationPipe())
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(id);
  }

  @Post()
  create(@Body({ schema: createTicketSchema }) dto: CreateTicketDto) {
    return this.ticketsService.create(dto);
  }

  @Patch(':id/assign')
  assign(@Param('id') id: string, @Body({ schema: assignTicketSchema }) dto: AssignTicketDto) {
    return this.ticketsService.assign(id, dto);
  }

  @Patch(':id/status')
  changeStatus(@Param('id') id: string, @Body({ schema: changeStatusSchema }) dto: ChangeStatusDto) {
    return this.ticketsService.changeStatus(id, dto);
  }
}