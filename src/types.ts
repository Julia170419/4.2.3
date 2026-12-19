import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { NativeSelectProps, PaginationProps, TextInputProps } from '@mantine/core';

export type InputProps = TextInputProps;

export type InputSelectProps = {
    leftSection?: ReactNode
} & NativeSelectProps

export type ActionButtonProps = {
    text?: string,
    img?: ReactNode,
} & ButtonHTMLAttributes<HTMLButtonElement>

export type ItemCardProps = {
    id: number,
  title: string,
  salary: string,
  experience: string,
  employer: string,
  space: string,
  city: string,
  className?: string,
  description: string,
  aboutCompany: string
}


export type ApiJob = {
    id: number;
    name: string;
    company_name: string;
    salary: string;
    experience: string;
    space: string;
    city: string;
    description: string;
    about_company: string;
};

export type MarkProps = {
    text: string
}

export type SkillsProps = {
  className?: string;
};

export type NavigationProps = {
    total: number,
    currentPage: number;
    onPageChange: (page: number) => void;
} & PaginationProps;

export const spaceLabels: Record<string, string> = {
    office: 'ОФИС',
    hybrid: 'ГИБРИД',
    remote: 'МОЖНО УДАЛЁННО'
}
export const spaceColor: Record<string, string> = {
    office: 'grey',
    hybrid: 'black',
    remote: 'rgba(54, 79, 199, 1)'
}