const HereComponent = () => {
    return (
        <div className="text-pretty ml-25 flex">
            <div className="mt-30 ml-20">
                <h1 className="text-7xl font-semibold capitalize text-[#495E4C] w-40">Предоставляемые услуги</h1>
                <p className="text-xl font-normal  text-[#495E4C] w-141 mt-10 ">При разработке проекта предложим техническое решение
оптимальное по соотношению цены и качества, оно идеально впишется в ваш дизайн, а также будет учитывать все ваши пожелания.
                </p>
                <p className="text-xl font-normal  text-[#495E4C] w-141 mt-10">Монтаж выполняется опытными бригадами с соблюдением всех действующих технических норм, правил безопасности и строго по согласованному проекту.</p>
                <p className="text-xl font-normal  text-[#495E4C] w-141 mt-10">Одинаково эффективно выполняем проектирование и монтаж на объектах любой сложности – от небольшой квартиры, до объектов со сложными технологическими процессами на основе действующей нормативной документации.
                </p>
            </div>
            <div className="flex flex-col items-center ml-55 mt-25">
                <div className="flex rounded-t-[45px] flex-row px-3 pt-3 bg-[#D9FADD] w-fit">
                    <button id="yoy" className="text-[#7CA281] cursor-pointer font-normal flex gap-6 items-center px-6 py-4 rounded-tl-[40px] bg-[#FFFFFF]">Кондиционирование<img src="./public/Group.png" alt="phooto" className="w-[33px] h-[27px]"/></button>
                    <button id="yoy" className="text-[#FFFFFF] cursor-pointer font-normal flex gap-6 items-center px-6 py-4 rounded-tr-[40px] bg-[#5CCD6A]">Система вентиляции<img src="./public/ee.png" alt="phooto" className="w-[33px] h-[33px]"/></button>
                </div>
                <div className="rounded-4xl bg-[#D9FADD] w-169 h-164 justify-between flex ">
                    <div className="mt-27 ml-10">
                        <img src="./public/a.svg" alt="photo"/><p>Проектирование систем вентиляции любой сложности</p>
                        <img src="./public/me.png" alt="photo"/><p>Монтаж приточной вентиляции</p>
                        <img src="./public/vzvz.png" alt="photo"/><p>Монтаж вытяжной вентиляции</p>
                        <img src="./public/aa.png" alt="photo"/><p>Монтаж вентиляции с увлажнением воздуха</p>
                        <img src="./public/Group 20363.png" alt="photo"/><p>Монтаж вентиляции с рекуператором</p>
                        <img src="./public/Group 20364.png" alt="photo"/><p>Монтаж вентиляции с осушением для бассейна</p>
                    </div>
                    <img src="./public/re.png" alt="photo" className="object-cover rounded-tr-[71px] rounded-br-[70px]" />
                </div> 

            </div>
        </div>
    );
}

export default HereComponent
