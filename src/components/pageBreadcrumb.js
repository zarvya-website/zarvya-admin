export default function PageBreadcrumb({title, subName, button = false}) {
    return (
        <div className="breadcrumb-section">
            <div className="main">
                <div className="right-side">
                    <h3>{title}</h3>
                    <ul>
                        <li><i className="ri-home-6-line"></i> {subName}</li>
                    </ul>
                </div>
                <div className="left-side">
                    {button && button.status && (
                        <button className="custom-button" type="button" onClick={button.onClick}>
                            <i className="ri-add-large-fill"></i> {button.name}
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}