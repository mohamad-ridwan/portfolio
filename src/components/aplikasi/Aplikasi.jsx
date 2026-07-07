import React, { useState } from 'react'
import './Aplikasi.scss'
// import video from '../../videos/rs-permata.mp4'
// import elearning from '../../videos/e-learning.mp4'
// import hospiceMedical from '../../videos/hospice-medical.mp4'
// import bibit from '../../videos/bibit.mp4'
// import rsGatot from '../../videos/rs-gatot-soebroto.mp4'
import Card from '../card/Card'
// import adminHM from '../../videos/admin-hm.mp4'
// import pendataan from '../../videos/pendataan.mp4'
import komersApp from '../../videos/app-komers.mp4'
import komersLanding from '../../videos/komers-landing.mov'
import storefront from '../../videos/storefront.mov'
import realmInbox from '../../videos/realm-inbox.mov'
import teamInboxApp from '../../videos/team-inbox-app.mov'
import tgCheckout from '../../videos/ecommerce-tg-checkout.mov'
import waCheckout from '../../videos/ecommerce-wa-checkout.mov'
import pdip from '../../videos/pdip.mov'
import pendataanPustakawan from '../../videos/pendataan.mov'
import lumina from '../../videos/lumina.mp4'

function Aplikasi() {
    const [dataAplikasi] = useState([
        // {
        //     linkProjek: 'https://lumina-id.web.app/',
        //     titleAplikasi: `Lumina Realtime Messaging App`,
        //     deskripsi: 'Messaging App',
        //     video: lumina,
        //     teknikalSlug: 'lumina',
        //     github: 'https://github.com/mohamad-ridwan/lumina',
        //     tools: [
        //         {
        //             img: 'js.png',
        //             url: 'https://www.javascript.com/'
        //         },
        //         {
        //             img: 'vue.png',
        //             url: 'https://vuejs.org/guide/introduction.html'
        //         },
        //         {
        //             img: 'socket.png',
        //             url: 'https://socket.io/'
        //         },
        //         {
        //             img: 'pinia.png',
        //             url: 'https://pinia.vuejs.org/getting-started.html'
        //         },
        //         {
        //             img: 'vite.png',
        //             url: 'https://vite.dev/guide/'
        //         },
        //         {
        //             img: 'tailwindcss.png',
        //             url: 'https://tailwindcss.com/'
        //         },
        //         {
        //             img: 'nodejs.webp',
        //             url: 'https://nodejs.org/en'
        //         },
        //         {
        //             img: 'express.png',
        //             url: 'https://expressjs.com/'
        //         },
        //         {
        //             img: 'mongodb.png',
        //             url: 'https://www.mongodb.com/'
        //         },
        //         {
        //             img: 'redis.png',
        //             url: 'https://www.redis.io'
        //         },
        //     ]
        // },
        {
            linkProjek: 'https://demo.bizappelite.com/store',
            titleAplikasi: `Storefront`,
            deskripsi: 'Gangco is a modern, high-speed storefront built to maximize customer engagement through seamless navigation and rapid data delivery. The platform functions as a unified digital ecosystem, strategically designed to accommodate and drive future business expansion.',
            video: storefront,
            teknikalSlug: 'storefront',
            github: 'https://github.com/gangco-io/storefront.git',
            descTools: 'HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'ts.png',
                    url: 'https://www.typescriptlang.org/'
                },
                {
                    img: 'next.png',
                    url: 'https://nextjs.org/'
                },
                {
                    img: 'redux-toolkit.png',
                    url: 'https://redux-toolkit.js.org/'
                },
                {
                    img: 'mt.png',
                    url: 'https://www.material-tailwind.com/'
                },
                {
                    img: 'tailwindcss.png',
                    url: 'https://tailwindcss.com/'
                },
                {
                    img: 'webpack.png',
                    url: 'https://webpack.js.org/'
                },
                {
                    img: 'module-federation.png',
                    url: 'https://module-federation.io/'
                },
            ]
        },
        {
            linkProjek: 'https://team.realm.chat/login',
            titleAplikasi: `Realmchat - Team Inbox`,
            deskripsi: 'An omnichannel web application designed to centralize customer communications across multiple platforms, including WhatsApp, Instagram, and Telegram. It streamlines support operations, enabling businesses to manage and respond to all consumer interactions seamlessly from a single dashboard.',
            video: realmInbox,
            teknikalSlug: 'realm-inbox',
            descTools: 'HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects',
            github: 'https://github.com/REALM-CHAT/realm-inbox.git',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'react.png',
                    url: 'https://react.dev/'
                },
                {
                    img: 'socket.png',
                    url: 'https://socket.io/'
                },
                {
                    img: 'redux-toolkit.png',
                    url: 'https://redux-toolkit.js.org/'
                },
                {
                    img: 'vite.png',
                    url: 'https://vite.dev/guide/'
                },
                {
                    img: 'tailwindcss.png',
                    url: 'https://tailwindcss.com/'
                },
            ]
        },
        {
            linkProjek: 'https://app.komers.io',
            titleAplikasi: `Komers | Boost Customer Engagement with Komers's Conversational Messaging Platform`,
            deskripsi: "An integrated e-commerce management platform designed to reinforce Komers' position as a leading provider of fast checkout and conversational messaging solutions. It empowers business owners with a centralized dashboard to seamlessly manage product catalogs, track real-time customer data, analyze transaction insights, and optimize communication workflows to drive customer engagement.",
            descTools: "HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects",
            video: komersApp,
            github: 'https://github.com/REALM-CHAT/realmchat-project.git',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'react.png',
                    url: 'https://react.dev/'
                },
                {
                    img: 'react-router.png',
                    url: 'https://reactrouter.com/'
                },
                {
                    img: 'socket.png',
                    url: 'https://socket.io/'
                },
                {
                    img: 'redux-toolkit.png',
                    url: 'https://redux-toolkit.js.org/'
                },
                {
                    img: 'material-ui.jpg',
                    url: 'https://mui.com/'
                },
            ]
        },
        {
            linkProjek: 'https://play.google.com/store/apps/details?id=com.udexmedia.realmchat',
            titleAplikasi: `KomChat`,
            deskripsi: 'An integrated messaging app built to enhance customer support efficiency. By consolidating communications from multiple platforms like WhatsApp, Instagram, and Telegram into a single dashboard, it enables businesses to deliver seamless and highly responsive customer service.',
            video: teamInboxApp,
            descTools: "HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · Ionic Framework · OOP · Git · Component-Based Architecture · State Management · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects",
            github: 'https://github.com/REALM-CHAT/team-inbox-app.git',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'ts.png',
                    url: 'https://www.typescriptlang.org/'
                },
                {
                    img: 'react.png',
                    url: 'https://reactnative.dev/'
                },
                {
                    img: 'expo.png',
                    url: 'https://expo.dev/'
                },
                {
                    img: 'react-native-navigation.png',
                    url: 'https://reactnavigation.org/'
                },
                {
                    img: 'socket.png',
                    url: 'https://socket.io/'
                },
                {
                    img: 'redux-toolkit.png',
                    url: 'https://redux-toolkit.js.org/'
                },
                {
                    img: 'firebase.png',
                    url: 'https://console.firebase.google.com/'
                },
                {
                    img: 'android-studio.png',
                    url: 'https://developer.android.com/studio'
                },
            ]
        },
        {
            linkProjek: 'https://komers.io/',
            titleAplikasi: 'Komers - Convert Chats into Sales with WhatsApp Commerce',
            deskripsi: `A professional corporate website designed to establish the digital identity and branding of Komers. It effectively communicates the company's core value proposition: providing a streamlined 'boost checkout' solution that helps e-commerce businesses accelerate payment processes, maximize sales conversions, and build trust with prospective clients.`,
            descTools: "HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects",
            video: komersLanding,
            github: 'https://github.com/REALM-CHAT/komers-landing.git',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'ts.png',
                    url: 'https://www.typescriptlang.org/'
                },
                {
                    img: 'next.png',
                    url: 'https://nextjs.org/'
                },
                {
                    img: 'redux-toolkit.png',
                    url: 'https://redux-toolkit.js.org/'
                },
                {
                    img: 'framer-motion.png',
                    url: 'https://motion.dev/'
                },
                {
                    img: 'tailwindcss.png',
                    url: 'https://tailwindcss.com/'
                },
            ]
        },
        {
            linkProjek: 'https://t.me/UdexmediaBot',
            titleAplikasi: 'Telegram Catalog Checkout | Shockingly Simple Checkout - Komers',
            deskripsi: 'A specialized social-commerce checkout solution that enables direct transactions from Telegram product catalogs. It is designed to maximize sales conversions by simplifying the customer purchasing journey, creating a seamless, fast, and secure bridge between social media discovery and final payment.',
            descTools:'HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects',
            video: tgCheckout,
            github: 'https://github.com/REALM-CHAT/realm-catalogue-v2.git',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'ts.png',
                    url: 'https://www.typescriptlang.org/'
                },
                {
                    img: 'next.png',
                    url: 'https://nextjs.org/'
                },
                {
                    img: 'tailwindcss.png',
                    url: 'https://tailwindcss.com/'
                },
            ]
        },
        // {
        //     linkProjek: 'https://wa.komers.io/order/1810811382774829',
        //     titleAplikasi: 'WhatsApp Catalog Checkout | Shockingly Simple Checkout - Komers',
        //     deskripsi: 'WhatsApp Checkout Catalog',
        //     video: waCheckout,
        //     github: 'https://github.com/REALM-CHAT/realm-catalogue-v2.git',
        //     tools: [
        //         {
        //             img: 'js.png',
        //             url: 'https://www.javascript.com/'
        //         },
        //         {
        //             img: 'ts.png',
        //             url: 'https://www.typescriptlang.org/'
        //         },
        //         {
        //             img: 'next.png',
        //             url: 'https://nextjs.org/'
        //         },
        //         {
        //             img: 'tailwindcss.png',
        //             url: 'https://tailwindcss.com/'
        //         },
        //     ]
        // },
        {
            linkProjek: 'https://pendataan-pustakawan.firebaseapp.com/',
            titleAplikasi: 'Librarian Data Collection',
            deskripsi: 'A centralized directory platform developed for government institutions to manage and oversee regional librarian data. It streamlines workforce administration and provides accurate data visualization, ensuring that stakeholders can easily access, manage, and analyze personnel information across any device.',
            descTools: "HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Module Federation · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects · Node.js · MongoDB · NoSQL · Firebase · Express.js",
            video: pendataanPustakawan,
            github: 'https://github.com/mohamad-ridwan/pendataan-pustakawan.git',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'ts.png',
                    url: 'https://www.typescriptlang.org/'
                },
                {
                    img: 'react.png',
                    url: 'https://react.dev/'
                },
                {
                    img: 'sass.png',
                    url: 'https://sass-lang.com/'
                },
                {
                    img: 'vite.png',
                    url: 'https://vite.dev/guide/'
                },
            ]
        },
        {
            linkProjek: 'https://pdiperjuangan.id/',
            titleAplikasi: 'pdiperjuangan.id',
            deskripsi: `An official digital publication platform designed to broadcast news, announcements, and organizational activities. It serves as a reliable and highly accessible informational hub that effectively communicates the organization's initiatives while reflecting its professional standards and brand identity to the public.`,
            descTools: "HTML · CSS · Bootstrap · JavaScript (ES6+) · TypeScript · Angular · OOP · Responsive Web Design · Git · Component-Based Architecture · State Management · Material Design · Code Splitting · Micro Frontend · Monorepo · Domain-Driven Design · MVC or MVVM · Agile/Scrum · Jira · Confluence · Figma · Unit Testing · Technical Documentation · NgRx Store · NgRx Effects",
            video: pdip,
            github: 'https://github.com/mohamad-ridwan',
            tools: [
                {
                    img: 'js.png',
                    url: 'https://www.javascript.com/'
                },
                {
                    img: 'react.png',
                    url: 'https://react.dev/'
                },
                {
                    img: 'sass.png',
                    url: 'https://sass-lang.com/'
                },
                {
                    img: 'bootstrap.png',
                    url: 'https://getbootstrap.com/'
                },
            ]
        },
        // {
        //     linkProjek: 'https://pendataan-pustakawan.web.app/',
        //     titleAplikasi: 'Vite React TypeScript (PWA)',
        //     deskripsi: 'Sistem Pendataan Pustakawan pada Perpustakaan Kota Bogor. Menggunakan Teknologi Vite React TypeScript, TypeScript dan Terintegrasi (PWA), dan Tailwind CSS, Node JS dan database dari MongoDB. Pengelola global state menggunakan React.Context.',
        //     video: pendataan,
        //     github: 'https://github.com/mohamad-ridwan/pendataan-pustakawan'
        // },
        // {
        //     linkProjek: 'https://hm-admin-six.vercel.app/',
        //     titleAplikasi: 'Next JS Admin Rumah Sakit Hospice Medical',
        //     deskripsi: 'Sistem admin dari Web Rumah Sakit Hospice Medical. Menggunakan Teknologi Framework React (Next JS) dengan App Route, TypeScript dan Tailwind CSS, Node JS dan database dari MongoDB. Pengelola global state menggunakan Zustand.',
        //     video: adminHM,
        //     github: 'https://github.com/mohamad-ridwan/hm-admin'
        // },
        // {
        //     linkProjek: 'https://hospice-medical.web.app/',
        //     titleAplikasi: 'React Pendaftaran Berobat',
        //     deskripsi: 'Sistem informasi rumah sakit, dengan adanya pendaftaran online, artikel, dan komentar pada artikel. Mengelola state global dengan React Context.',
        //     video: hospiceMedical,
        //     github: 'https://github.com/mohamad-ridwan/hospice-medical'
        // },
        // {
        //     linkProjek: 'https://rs-permata.web.app/',
        //     titleAplikasi: 'React Artikel Dengan Pencarian',
        //     deskripsi: 'Sistem informasi rumah sakit, dengan adanya pendaftaran online dan artikel. Pada pencarian menggunakan state management React Context.',
        //     video: video,
        //     github: 'https://github.com/mohamad-ridwan/rumahsakit/tree/master/rumahsakit'
        // },
        // {
        //     linkProjek: 'https://e-learning-rp.web.app/',
        //     titleAplikasi: 'React E-Learning',
        //     deskripsi: 'Sistem pembelajaran online, dengan adanya absen Mahasiswa, obrolan Mahasiswa, dan ketersediaan materi pembelajaran. Sistem login menggunakan autentikasi JSON Web Token. <br/><br/> User (Mahasiswa) tidak perlu register akun karena sudah terdaftar oleh sistem dari data mahasiswa yang aktif. <br/> Akun login User (Mahasiswa) : <br/> NIM : 15100019 <br/> Password : mhs-2021',
        //     video: elearning,
        //     github: 'https://github.com/mohamad-ridwan/elearning'
        // },
        // {
        //     linkProjek: 'https://bibit-rp.web.app/',
        //     titleAplikasi: 'React Artikel Dengan Sub Kategori',
        //     deskripsi: 'Artikel random terbaru pada home page, filter artikel tertentu pada Sub Kategori, dan pencarian artikel. Pada pencarian menggunakan state management React Context.',
        //     video: bibit,
        //     github: 'https://github.com/mohamad-ridwan/bibit'
        // },
        // {
        //     linkProjek: 'https://rs-gatot-soebroto.web.app/',
        //     titleAplikasi: 'React Blogger Rumah Sakit',
        //     deskripsi: 'Sistem informasi rumah sakit, dengan adanya portal berita, data polling, form keluhan masyarakat tentang pelayanan rumah sakit, dan pencarian informasi. Untuk pencarian menggunakan state management Redux Toolkit.',
        //     video: rsGatot,
        //     github: 'https://github.com/mohamad-ridwan/rs-gatot-soebroto'
        // },
    ])
    const [idx, setIdx] = useState(null)

    function RenderHTML({ text }) {
        return (
            <p dangerouslySetInnerHTML={{ __html: text }}></p>
        )
    }

    return (
        <>
            <div className="aplikasi" id='projects'>
                <div className="width-aplikasi">
                    <i class="fa-solid fa-code"></i>
                    <h6 className="title-aplikasi">
                        Project Experiences
                    </h6>

                    <p className="deskripsi-aplikasi">
                        With over 4 years of experience as an Angular Frontend Engineer, I have designed and developed various large-scale web applications and enterprise backoffice systems. I specialize in creating modular, high-performance interfaces while strictly adhering to OOP principles and standard development architectures such as MVVM and MVC.
                        <br /><br />
                        Each project below represents my dedication to code quality, performance, and an optimal user experience.
                    </p>

                    <div className="column-card-aplikasi">
                        {dataAplikasi.map((e, i) => {
                            return (
                                <Card
                                    key={i}
                                    linkProjek={e.linkProjek}
                                    titleAplikasi={e.titleAplikasi}
                                    deskripsi={<RenderHTML text={e.deskripsi} />}
                                    video={e.video}
                                    linkGithub={e.github}
                                    mouseOver={() => setIdx(i)}
                                    mouseLeave={() => setIdx(null)}
                                    displayHover={idx === i ? 'flex' : 'none'}
                                    tools={e.tools}
                                    descTools={e.descTools}
                                    teknikalSlug={e?.teknikalSlug}
                                />
                            )
                        })}

                    </div>
                </div>
            </div>
        </>
    )
}

export default Aplikasi