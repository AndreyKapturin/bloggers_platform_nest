import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Player } from '../domain/player.entity';

@Injectable()
export class PlayersRepository {
  constructor(
    @InjectRepository(Player)
    private readonly playersEntityRepository: Repository<Player>,
  ) {}

  async save(player: Player, em?: EntityManager): Promise<void> {
    const repo = em ? em?.getRepository(Player) : this.playersEntityRepository;
    await repo.save(player);
  }
}
