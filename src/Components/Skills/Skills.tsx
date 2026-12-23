import { InputSelect } from '../../UI/Input/Input';
import { PillsInput, Pill } from '@mantine/core';
import { ActionButton } from '../../UI/Button/Button';
import { addSkill, removeSkill, toggleCityFilter } from '../../reducers/CardSlice';
import X from '../../assets/x.svg?react'
import Plus from '../../assets/Plus.svg?react'
import Location from '../../assets/location.svg?react'
import type { SkillsProps } from '../../types';
import { useTypedSelector, useTypedDispatch } from '../../hooks/redux';
import { fetchCards } from '../../reducers/CardsThunks';
import { useState } from 'react';
import style from './styles.module.scss'
import '@mantine/core/styles/Popover.css';

export function Skills ({ className }: SkillsProps) {
    const dispatch = useTypedDispatch();
    const filters = useTypedSelector(state => state.cardReducer.filters);
    const [ inputValue, setInputValue ] = useState<string>('');

    const handleAddSkill = () => {
        if (!inputValue.trim()) return;
        const newSkills = [...filters.skills, inputValue.trim()];
        dispatch(addSkill(inputValue));
        setInputValue('');
        dispatch(fetchCards({
            search: filters.search,
            city: filters.city === 'Все города' ? '' : filters.city,
            skills: newSkills.join(',')
        }));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddSkill();
        }
    };
  return (
    <div className={className}>
        <div className={style['skills-container']}>
            <h3 className={style.title}>Ключевые навыки</h3>
                <PillsInput>
            <div className={style['input-container']} onSubmit={handleAddSkill}>
        <PillsInput.Field 
        value = {inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Навык" 
        className={style.input} 
        />
        <ActionButton 
        img={<Plus />} 
        className={style.btn} 
        onClick={handleAddSkill}
        />
            </div>
        <Pill.Group className={style['skills-list']}>
                    {filters.skills.map(skill =>
                            <Pill 
                            className={style.item}
                            key={skill}
                            >
                                {skill}
                                <X className={style.x} width={12} height={12}
                                onClick={() => {
                                    dispatch(removeSkill(skill));
                                }} />
                            </Pill>
                    )}
                </Pill.Group>
    </PillsInput>
        </div>
        <div className={style['location-container']}>
            <InputSelect 
            classNames={{
                wrapper: style.wrapper,
                input: style.select,
                section: style.section,
                dropdown: style.dropdown,
                option: style.option,
            }}
            data={['Все города', 'Москва', 'Санкт-Петербург']}
            leftSection={<Location />}
            value={filters.city}
            onChange={(value) => {
                const newCity = value ?? 'Все города';
                dispatch(toggleCityFilter(newCity));
                dispatch(fetchCards({
                    search: filters.search,
                    city: newCity === 'Все города' ? '' : newCity,
                    skills: filters.skills.join(',')
                }))
            }}
            withScrollArea={false}
            comboboxProps={{
                position: 'bottom-start',
                offset: 4,
                middlewares: {
                flip: false,
                shift: true,
                inline: false,
                },
            }}
            />
        </div>
    </div>
  );
}