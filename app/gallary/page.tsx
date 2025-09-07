"use client"

import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from "react"

export default function SectionContact() {
    const puneImages = [
        "/assets/imgs/pune-branch/img1.png",
        "/assets/imgs/pune-branch/img2.png",
        "/assets/imgs/pune-branch/img3.png",
        "/assets/imgs/pune-branch/img4.png",
        "/assets/imgs/pune-branch/img5.png",
        "/assets/imgs/pune-branch/img6.png",
        "/assets/imgs/pune-branch/img7.png",
        "/assets/imgs/pune-branch/img8.png",
    ]

    const mumbaiImages = [
        "/assets/imgs/mumbai-branch/img1.png",
        "/assets/imgs/mumbai-branch/img2.png",
        "/assets/imgs/mumbai-branch/img3.png",
        "/assets/imgs/mumbai-branch/img4.png",
        "/assets/imgs/mumbai-branch/img5.png",
    ]

    const [selectedImage, setSelectedImage] = useState<string | null>(null)

    const handleImageClick = (src: string) => {
        setSelectedImage(src)
    }

    const closeFullscreen = () => {
        setSelectedImage(null)
    }

    return (
        <Layout>
            {/* Page Header */}
            <section className="section-page-header py-10 fix position-relative">
                <div className="container position-relative z-1">
                    <div className="text-start">
                        <h3>Gallery</h3>
                        <div className="d-flex">
                            <Link href="#"><p className="mb-0 text-900">Home</p></Link>
                            <svg className="mx-3 mt-1" xmlns="http://www.w3.org/2000/svg" width={8} height={13} viewBox="0 0 8 13" fill="none">
                                <path className="stroke-dark" d="M1 1.5L6.5 6.75L1 12" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="text-primary mb-0">Gallery</p>
                        </div>
                    </div>
                </div>
                <img className="position-absolute bottom-0 start-0 end-0 top-0 z-0" src="/assets/imgs/page-header/bg-line.png" alt="winaxis" />
                <div className="bouncing-blobs-container">
                    <div className="bouncing-blobs-glass" />
                    <div className="bouncing-blobs">
                        <div className="position-absolute top-0 start-0 translate-middle-y bouncing-blob--green" />
                        <div className="position-absolute top-0 end-0 bouncing-blob--primary" />
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-5">
                <div className="container">
                    {/* Pune Branch */}
                    <h4 className="mb-4">Pune Branch</h4>
                    <div className="row">
                        {puneImages.map((src, index) => (
                            <div className="col-6 col-md-4 col-lg-3 mb-4" key={index}>
                                <img
                                    src={src}
                                    alt={`Pune ${index + 1}`}
                                    className="img-fluid rounded shadow-sm"
                                    style={{ objectFit: "cover", width: "100%", height: "200px", cursor: "pointer" }}
                                    onClick={() => handleImageClick(src)}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Mumbai Branch */}
                    <h4 className="mt-5 mb-4">Mumbai Branch</h4>
                    <div className="row">
                        {mumbaiImages.map((src, index) => (
                            <div className="col-6 col-md-4 col-lg-3 mb-4" key={index}>
                                <img
                                    src={src}
                                    alt={`Mumbai ${index + 1}`}
                                    className="img-fluid rounded shadow-sm"
                                    style={{ objectFit: "cover", width: "100%", height: "200px", cursor: "pointer" }}
                                    onClick={() => handleImageClick(src)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fullscreen Overlay */}
            {selectedImage && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-90 d-flex justify-content-center align-items-center"
                    style={{ zIndex: 1050 }}
                    onClick={closeFullscreen}
                >
                    {/* Back Button */}
                    <button
                        onClick={closeFullscreen}
                        style={{
                            position: "absolute",
                            top: "20px",
                            left: "20px",
                            zIndex: 1100,
                            backgroundColor: "#fff",
                            color: "#000",
                            border: "1px solid #ccc",
                            padding: "8px 16px",
                            borderRadius: "4px",
                            fontWeight: "bold",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                            cursor: "pointer"
                        }}
                    >
                        ⬅ Back
                    </button>

                    {/* Fullscreen Image */}
                    <img
                        src={selectedImage}
                        alt="Fullscreen"
                        onClick={(e) => e.stopPropagation()}
                        className="img-fluid rounded"
                        style={{
                            maxHeight: "90%",
                            maxWidth: "90%",
                            objectFit: "contain",
                            boxShadow: "0 0 20px rgba(255,255,255,0.3)"
                        }}
                    />
                </div>
            )}
        </Layout>
    )
}
