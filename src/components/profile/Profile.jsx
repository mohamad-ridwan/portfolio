import './Profile.scss'
import imgProfile from '../../images/profile.svg'

function Profile() {
    return (
        <>
            <div className="profile">
                <div className="width-profile">
                    <div className="column-kiri-profile">
                        <div className='column-profile'>
                            <img
                                src="/me.png"
                                alt=""
                                className='me'
                            />
                            <div>
                                <h6 className="title-profile">
                                    Hi, I'm Ridwan.
                                    <br />
                                    Frontend Engineer.
                                </h6>
                            </div>
                        </div>
                        <p className="deskripsi-profile">
                            Angular Frontend Engineer with 4+ years of experience in developing scalable, enterprise-grade web applications using Angular and TypeScript. Proven expertise in building modular, maintainable, and high-performance front-end systems following MVVM/MVC architecture, OOP principles, and strict development standards.
                            <br /><br />
                            Experienced in translating business requirements, wireframes, and user flows into production-ready applications, with strong collaboration in Agile environments using Jira and Confluence. Skilled in developing structured backoffice and dashboard systems with a focus on code quality, performance optimization, and design consistency.
                        </p>
                        <div className="column-btn-profile">
                            <a href='#contact' className="btn-profile btn-work">
                                Hire Me
                            </a>
                            <a href='#projects' className="btn-profile btn-projek">
                                See My Projects
                            </a>
                        </div>
                    </div>

                    <img src={imgProfile} alt="" className="img-profile" />
                </div>
            </div>
        </>
    )
}

export default Profile