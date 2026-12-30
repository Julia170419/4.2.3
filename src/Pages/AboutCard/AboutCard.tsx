import style from './style.module.scss'

export function AboutCard () {
    return (
        <div className={style.container}>
            <h2 className={style.header}>Юлия Семина</h2>
            <p className={style.text}>
                Привет! Я Frontend-разработчик. Пишу приложения на React, TypeScript, JavaScript, Redux Toolkit.
                </p>
        </div>
    )
}