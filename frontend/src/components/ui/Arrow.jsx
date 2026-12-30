const Arrow = ({color = 'text--primary-blue'}) => {
    return (
        <div id='arrow' className={`${color} d-flex justify-self-end cursor-pointer`}>
            [
            <svg className={'d-inline arrow'}
                 width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="1.26904" y1="0.897358" x2="11.269" y2="0.897358" strokeWidth="1.79472" stroke="currentColor"/>
                <line x1="0.634515" y1="10.8312" x2="10.1003" y2="1.36546" strokeWidth="1.79472" stroke="currentColor"/>
                <line x1="10.4487" x2="10.4487" y2="10" strokeWidth="1.64075" stroke="currentColor"/>
            </svg>
            ]
        </div>
    )
}
export default Arrow