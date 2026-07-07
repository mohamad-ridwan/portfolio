import React from 'react'
import './CareerFocus.scss'

export default function CareerFocus() {
    return (
        <>
            <div className="career" id='career-focus'>
                <div className="width-career">
                    <i class="fa-solid fa-bullseye"></i>
                    <h6 className="title-career">
                        Career Focus & Goals
                    </h6>
                    <p className='deskripsi-career'>
                        <span style={{ opacity: 0.7 }}>
                            Currently, my focus is on web and mobile app development, particularly using React.js and its frameworks, such as Next.js for web development. I have experience in e-commerce development, ranging from online storefronts to management dashboards and control panels. While much of my work centers on e-commerce, I am also open to other use cases and ready to take on new challenges.
                        </span>
                        <br />
                        <img
                            src='./icons/se.png'
                            style={{
                                maxWidth: '100%',
                            }}
                        />
                        <br />
                        <span style={{ opacity: 0.7 }}>
                            My career goal is to work at a major startup as a Frontend Engineer, where I can leverage opportunities to continuously grow and learn. I aim to expand my experience and expertise, aspiring to evolve into a proficient Frontend Software Engineer. Over the past year, I have come to realize that the role of a <strong>"Programmer"</strong> or <strong>"Developer"</strong> does not always offer the same breadth of opportunity as a <strong>Software Engineer</strong>, which provides more room for technical growth and advanced problem-solving skills.
                        </span>
                    </p>

                    {/* <ul className="column-list-skills">

                    </ul> */}
                </div>
            </div>
        </>
    )
}
