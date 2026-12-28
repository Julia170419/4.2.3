import { Card, Text, Image, Group } from '@mantine/core';
import { Link } from 'react-router-dom';
import sadCat from '../../assets/sad-cat.jpg'
import style from './style.module.scss';

export function NotFoundCard () {

  return (
        <Card shadow="sm" withBorder className={style.card}>
      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <div className={style['text-section']}>
            <Text fw={700} className={style.title}>Упс! Такой страницы не существует</Text>
            <Text fw={400} className={style.subtitle}>Давайте перейдём к началу.</Text>
        </div>
        <Link to={`/vacancies/moscow`} className={style.link}>На главную</Link>
      </Group>
        <Image
          src={sadCat}
          height={336}
          width={640}
          alt="Sad cat"
        />
    </Card>
      )}