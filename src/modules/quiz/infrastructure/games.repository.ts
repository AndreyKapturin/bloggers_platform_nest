import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Game, GameStatus } from '../domain/game.entity';
import { Player } from '../domain/player.entity';

@Injectable()
export class GamesRepository {
  constructor(
    @InjectRepository(Game)
    private readonly gamesEntityRepository: Repository<Game>,
  ) {}

  async findPendingGame(em?: EntityManager): Promise<Game | null> {
    const repo = em ? em.getRepository(Game) : this.gamesEntityRepository;
    return repo.findOne({
      where: { status: GameStatus.PendingSecondPlayer },
      lock: { mode: 'pessimistic_write' }      
    });
  }

  async findActiveByUserId(userId: string, em?: EntityManager): Promise<Game | null> {
    const repo = em ? em.getRepository(Game) : this.gamesEntityRepository;
    return repo
      .createQueryBuilder('g')
      .innerJoin(Player, 'p', 'p.gameId = g.id')
      .where('p.userId = :userId', { userId })
      .andWhere('g.status = :status', { status: GameStatus.Active })
      .getOne();
  }

  async save(game: Game, em?: EntityManager): Promise<void> {
    const repo = em ? em.getRepository(Game) : this.gamesEntityRepository;
    await repo.save(game);
  }
}
