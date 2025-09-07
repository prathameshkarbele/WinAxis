const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const sourceDir = path.join(process.cwd(), 'public', 'assets', 'imgs');
const targetDir = path.join(process.cwd(), 'public', 'assets', 'imgs-optimized');

// Create target directory if it doesn't exist
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

// Process all images recursively
function processDirectory(sourceDir, targetDir) {
    // Create target directory if it doesn't exist
    if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
    }

    const entries = fs.readdirSync(sourceDir, { withFileTypes: true });

    for (const entry of entries) {
        const sourcePath = path.join(sourceDir, entry.name);
        const targetPath = path.join(targetDir, entry.name);

        if (entry.isDirectory()) {
            processDirectory(sourcePath, targetPath);
        } else {
            const ext = path.extname(entry.name).toLowerCase();
            // Process only image files
            if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
                try {
                    // Create a sharp instance
                    const image = sharp(sourcePath);

                    // Get image metadata
                    image.metadata()
                        .then(metadata => {
                            // Determine output format based on input
                            let outputFormat;
                            switch (ext) {
                                case '.jpg':
                                case '.jpeg':
                                    outputFormat = 'jpeg';
                                    break;
                                case '.png':
                                    outputFormat = 'png';
                                    break;
                                default:
                                    outputFormat = 'webp'; // Convert other formats to WebP
                            }

                            // Optimize the image
                            let optimizedImage = image;

                            if (outputFormat === 'jpeg') {
                                optimizedImage = optimizedImage.jpeg({ quality: 80, mozjpeg: true });
                            } else if (outputFormat === 'png') {
                                optimizedImage = optimizedImage.png({ quality: 80, compressionLevel: 9 });
                            } else {
                                optimizedImage = optimizedImage.webp({ quality: 80 });
                            }

                            // Save the optimized image
                            const outputPath = path.join(
                                targetPath.substring(0, targetPath.lastIndexOf('.')) +
                                (outputFormat === 'webp' && ext !== '.webp' ? '.webp' : ext)
                            );

                            optimizedImage.toFile(outputPath)
                                .then(() => {
                                    console.log(`Optimized: ${sourcePath} -> ${outputPath}`);
                                })
                                .catch(err => {
                                    console.error(`Error saving ${outputPath}:`, err);
                                });
                        })
                        .catch(err => {
                            console.error(`Error processing ${sourcePath}:`, err);
                        });
                } catch (err) {
                    console.error(`Error opening ${sourcePath}:`, err);
                }
            } else {
                // Copy non-image files as is
                fs.copyFile(sourcePath, targetPath, (err) => {
                    if (err) {
                        console.error(`Error copying ${sourcePath}:`, err);
                    } else {
                        console.log(`Copied: ${sourcePath} -> ${targetPath}`);
                    }
                });
            }
        }
    }
}

console.log('Starting image optimization...');
processDirectory(sourceDir, targetDir);
console.log('Image optimization process initiated. Check the console for progress.'); 