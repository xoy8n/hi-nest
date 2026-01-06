import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //DTO 검증 + 타입 변환
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //DTO에 없는 프로퍼티 제거
      forbidNonWhitelisted: true, //DTO에 없는 프로퍼티 요청 시 에러(400 에러)
      transform: true, //요청 데이터를 DTO 클래스의 '실제 인스턴스'로 바꿔준다
      transformOptions: {
        enableImplicitConversion: true, //타입이 명확하면 자동으로 형 변환
      },
    }),
  );

  //Swagger 설정
  const config = new DocumentBuilder()
    .setTitle('NestJS API')
    .setDescription('NestJS API description')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
