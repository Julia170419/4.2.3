import { Card, Text, Badge, Group } from '@mantine/core';
import type { ItemCardProps } from '../../types';
import { spaceColor, spaceLabels } from '../../types';
import { useParams } from 'react-router-dom';
import style from './style.module.scss';
import { useEffect, useState } from 'react';

export function DescriptionCard () {
  const {id} = useParams();
  const [card, setCard] = useState<ItemCardProps | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    setCard(null);
    setLoading(true);

    fetch(`https://kata-jobs.onrender.com/api/jobs/${id}`)
    .then(res => res.json())
    .then(data => {
      const job = data.job;
      setCard({
            id: job.id,
            title: job.name,
            employer: job.company_name,
            salary: job.salary,
            experience: job.experience,
            space: job.space,
            city: job.city,
            description: job.description ?? '',
            aboutCompany: job.about_company ?? '',
        })})
        .catch(err => console.error('Error: ', err))
        .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Загрузка…</div>;

  return (
    <div className={style['description-card']}>
      {card && (
        <>
        <Card shadow="sm" padding="lg" withBorder className={style.card}>
      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <Text fw={600} className={style.title}>{card.title}</Text>
        <span className={style.salary}>{card.salary} ₽</span>
        <span className={style.experience}>Опыт {card.experience}</span>
      </Group>

      <Group justify="space-between" mt="md" mb="xs" className={style.group}>
        <span className={style.employer}>{card.employer}</span>
        <Badge className={style.badge}
  style={{
    '--custom-bg': spaceColor[card.space] 
  } as React.CSSProperties}>{spaceLabels[card.space]}</Badge>
        <p className={style.city}>{card.city}</p>
      </Group>
    </Card>
    <Card shadow="sm" padding="lg" withBorder className={style.card}>
      <Group justify="space-between" mt="md" className={style.section}>
        <Text fw={600} className={style.subtitle}>Компания</Text>
        <Text size="sm" c="dimmed" className={style.description}>
        {card.aboutCompany}
      </Text>
      </Group>

      <Group justify="space-between" mt="md">
        <Text fw={600} className={style.subtitle}>О вакансии:</Text>
        <Text size="sm" c="dimmed" className={style.description}>
        {card.description}
      </Text>
      </Group>
    </Card>
    </>
      )}
    </div>
  );
}