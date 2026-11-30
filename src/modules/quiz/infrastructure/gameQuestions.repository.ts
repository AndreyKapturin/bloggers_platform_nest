import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { GameQuestion } from '../domain/gameQuestion.entity';

@Injectable()
export class GameQuestionsRepository {
  constructor(
    @InjectRepository(GameQuestion)
    private gameQuestionEntityRepository: Repository<GameQuestion>,
  ) {}

  async save(gameQuestion: GameQuestion): Promise<void> {
    await this.gameQuestionEntityRepository.save(gameQuestion);
  }

  async saveMany(gameQuestions: GameQuestion[], em?: EntityManager): Promise<void> {
    const repo = em ? em.getRepository(GameQuestion) : this.gameQuestionEntityRepository;
    await repo.save(gameQuestions);
  }
}
