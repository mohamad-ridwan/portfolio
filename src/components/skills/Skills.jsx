import React from 'react'
import './Skills.scss'
import NewSkills from './NewSkills'

function Skills() {
    return (
        <>
            <div className="skills" id='skills'>
                <div className="width-skills">
                    <i className="fa-solid fa-microchip"></i>
                    <h6 className="title-skills">
                        Technologies
                    </h6>
                    {/* <p className="deskripsi-skills">
                        Selama perjalanan pengembangan, saya mendapatkan pengalaman yang berharga dalam mengoptimalkan performa aplikasi dengan memanfaatkan <strong>React Server Components (RSC)</strong> di Next.js. Dengan mengutamakan <strong>RSC</strong> di setiap component sehingga mengurangi beban pada klien dan meningkatkan waktu respons halaman secara signifikan. Pengoptimalan ini membantu menciptakan aplikasi yang lebih efisien dan cepat.
                        <br /><br />
                        Selain itu, saya juga memiliki pengalaman bekerja dengan Socket.IO untuk membangun aplikasi messaging real-time. Dengan Socket.IO, saya berhasil mengimplementasikan komunikasi dua arah yang stabil dan responsif. Pengalaman ini memperkaya pemahaman saya tentang cara menangani data secara real-time dan memastikan aplikasi tetap lancar serta sinkron saat berkomunikasi antar pengguna.
                    </p> */}

                    <NewSkills />
                </div>
            </div>
        </>
    )
}

export default Skills