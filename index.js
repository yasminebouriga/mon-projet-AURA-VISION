 // INTERACTION 1 — DARK / LIGHT MODE
        // ══════════════════════════════════════════════
        function setTheme(mode) {
            if (mode === 'light') {
                document.body.classList.add('light-mode');
                document.getElementById('dot-light').classList.add('active');
                document.getElementById('dot-dark').classList.remove('active');
            } else {
                document.body.classList.remove('light-mode');
                document.getElementById('dot-dark').classList.add('active');
                document.getElementById('dot-light').classList.remove('active');
            }
        }

        // ══════════════════════════════════════════════
        // INTERACTION 2 — BURGER MOBILE MENU
        // ══════════════════════════════════════════════
        function toggleMenu() {
            const burger = document.getElementById('burger');
            const menu = document.getElementById('mobile-menu');
            burger.classList.toggle('open');
            menu.classList.toggle('open');
        }
        function closeMenu() {
            document.getElementById('burger').classList.remove('open');
            document.getElementById('mobile-menu').classList.remove('open');
        }

        // ══════════════════════════════════════════════
        // INTERACTION 3 — BACK TO TOP BUTTON
        // ══════════════════════════════════════════════
        const backBtn = document.getElementById('back-top');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backBtn.classList.add('visible');
            } else {
                backBtn.classList.remove('visible');
            }
        });

        // ══════════════════════════════════════════════
        // REVEAL ON SCROLL
        // ══════════════════════════════════════════════
        const revealEls = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => observer.observe(el));

        // ══════════════════════════════════════════════
        // 3D MODEL — THREE.JS
        // ══════════════════════════════════════════════
        (function () {
            const wrap = document.getElementById('canvas-wrap');
            const canvas = document.getElementById('c3d');

            const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.setSize(wrap.clientWidth, wrap.clientHeight);
            renderer.setClearColor(0x000000, 0);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(45, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
            camera.position.set(0, 0, 5.5);

            // Lighting
            const ambient = new THREE.AmbientLight(0xffffff, 0.3);
            scene.add(ambient);

            const keyLight = new THREE.DirectionalLight(0xffd0e0, 1.6);
            keyLight.position.set(3, 4, 5);
            scene.add(keyLight);

            const fillLight = new THREE.PointLight(0x8b1a2e, 2.5, 15);
            fillLight.position.set(-4, -2, 3);
            scene.add(fillLight);

            const rimLight = new THREE.DirectionalLight(0x7b3f6e, 1.2);
            rimLight.position.set(-3, 2, -4);
            scene.add(rimLight);

            // ── Build glasses model from primitives ──
            const group = new THREE.Group();

            // Materials
            const frameMat = new THREE.MeshStandardMaterial({
                color: 0x1a0a10,
                metalness: 0.85,
                roughness: 0.25,
                envMapIntensity: 1,
            });
            const lensMat = new THREE.MeshStandardMaterial({
                color: 0x8b1a2e,
                metalness: 0.1,
                roughness: 0.05,
                transparent: true,
                opacity: 0.55,
            });
            const accentMat = new THREE.MeshStandardMaterial({
                color: 0xc0213d,
                metalness: 0.9,
                roughness: 0.1,
                emissive: 0x3a0010,
                emissiveIntensity: 0.4,
            });
            const hudMat = new THREE.MeshStandardMaterial({
                color: 0x2a0a20,
                metalness: 0.3,
                roughness: 0.6,
                emissive: 0x8b1a2e,
                emissiveIntensity: 0.6,
                transparent: true,
                opacity: 0.8,
            });

            // LEFT LENS FRAME
            const lensGeom = new THREE.TorusGeometry(0.72, 0.065, 12, 48);
            const leftLensFrame = new THREE.Mesh(lensGeom, frameMat);
            leftLensFrame.position.set(-0.88, 0.05, 0);
            leftLensFrame.scale.set(1, 0.72, 1);
            group.add(leftLensFrame);

            // RIGHT LENS FRAME
            const rightLensFrame = new THREE.Mesh(lensGeom, frameMat);
            rightLensFrame.position.set(0.88, 0.05, 0);
            rightLensFrame.scale.set(1, 0.72, 1);
            group.add(rightLensFrame);

            // LEFT LENS FILL
            const lensShape = new THREE.EllipseCurve(0, 0, 0.65, 0.47, 0, 2 * Math.PI);
            const points2 = lensShape.getPoints(50);
            const lensShapeGeom = new THREE.ShapeGeometry(new THREE.Shape(points2));
            const leftLens = new THREE.Mesh(lensShapeGeom, lensMat);
            leftLens.position.set(-0.88, 0.05, 0.05);
            group.add(leftLens);

            // RIGHT LENS FILL
            const rightLens = new THREE.Mesh(lensShapeGeom, lensMat);
            rightLens.position.set(0.88, 0.05, 0.05);
            group.add(rightLens);

            // BRIDGE
            const bridgeGeom = new THREE.CylinderGeometry(0.04, 0.04, 0.32, 8);
            const bridge = new THREE.Mesh(bridgeGeom, frameMat);
            bridge.rotation.z = Math.PI / 2;
            bridge.position.set(0, 0.12, 0);
            group.add(bridge);

            // LEFT TEMPLE (arm)
            const templeGeom = new THREE.BoxGeometry(1.5, 0.04, 0.04);
            const leftTemple = new THREE.Mesh(templeGeom, frameMat);
            leftTemple.position.set(-2.05, 0.05, -0.55);
            leftTemple.rotation.y = 0.18;
            group.add(leftTemple);

            // RIGHT TEMPLE (arm)
            const rightTemple = new THREE.Mesh(templeGeom, frameMat);
            rightTemple.position.set(2.05, 0.05, -0.55);
            rightTemple.rotation.y = -0.18;
            group.add(rightTemple);

            // NOSE PIECE (left)
            const noseGeom = new THREE.CylinderGeometry(0.03, 0.03, 0.2, 6);
            const noseL = new THREE.Mesh(noseGeom, accentMat);
            noseL.position.set(-0.12, -0.28, 0.05);
            noseL.rotation.z = 0.2;
            group.add(noseL);
            const noseR = new THREE.Mesh(noseGeom, accentMat);
            noseR.position.set(0.12, -0.28, 0.05);
            noseR.rotation.z = -0.2;
            group.add(noseR);

            // HUD ACCENT (small square on right lens corner)
            const hudGeom = new THREE.BoxGeometry(0.18, 0.12, 0.02);
            const hud = new THREE.Mesh(hudGeom, hudMat);
            hud.position.set(0.45, 0.32, 0.07);
            group.add(hud);

            // ACCENT DOTS
            const dotGeom = new THREE.SphereGeometry(0.04, 8, 8);
            [-0.88, 0.88].forEach(x => {
                const dot = new THREE.Mesh(dotGeom, accentMat);
                dot.position.set(x + (x < 0 ? -0.65 : 0.65), 0.05, 0.04);
                group.add(dot);
            });

            // CAMERA SENSOR (right temple)
            const camGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12);
            const cam = new THREE.Mesh(camGeom, accentMat);
            cam.position.set(1.45, 0.05, 0.05);
            cam.rotation.x = Math.PI / 2;
            group.add(cam);

            scene.add(group);

            // Grid floor
            const gridHelper = new THREE.GridHelper(8, 16, 0x3a0020, 0x1a0010);
            gridHelper.position.y = -1.2;
            gridHelper.material.opacity = 0.4;
            gridHelper.material.transparent = true;
            scene.add(gridHelper);

            // Mouse drag rotation
            let isDragging = false, prevX = 0, prevY = 0;
            let rotX = 0.15, rotY = 0;
            let velX = 0, velY = 0;

            wrap.addEventListener('mousedown', e => {
                isDragging = true;
                prevX = e.clientX; prevY = e.clientY;
                wrap.classList.add('interacted');
            });
            window.addEventListener('mousemove', e => {
                if (!isDragging) return;
                const dx = e.clientX - prevX;
                const dy = e.clientY - prevY;
                velY = dx * 0.012;
                velX = dy * 0.012;
                rotY += velY;
                rotX += velX;
                prevX = e.clientX; prevY = e.clientY;
            });
            window.addEventListener('mouseup', () => { isDragging = false; });

            wrap.addEventListener('touchstart', e => {
                isDragging = true;
                prevX = e.touches[0].clientX; prevY = e.touches[0].clientY;
                wrap.classList.add('interacted');
            }, { passive: true });
            window.addEventListener('touchmove', e => {
                if (!isDragging) return;
                const dx = e.touches[0].clientX - prevX;
                const dy = e.touches[0].clientY - prevY;
                velY = dx * 0.012; velX = dy * 0.012;
                rotY += velY; rotX += velX;
                prevX = e.touches[0].clientX; prevY = e.touches[0].clientY;
            }, { passive: true });
            window.addEventListener('touchend', () => { isDragging = false; });

            // Resize
            window.addEventListener('resize', () => {
                renderer.setSize(wrap.clientWidth, wrap.clientHeight);
                camera.aspect = wrap.clientWidth / wrap.clientHeight;
                camera.updateProjectionMatrix();
            });

            // Animate
            function animate() {
                requestAnimationFrame(animate);
                if (!isDragging) {
                    rotY += 0.004;
                    velX *= 0.92; velY *= 0.92;
                    rotX += velX; rotY += velY;
                }
                group.rotation.y = rotY;
                group.rotation.x = Math.max(-0.6, Math.min(0.6, rotX));
                fillLight.position.x = Math.sin(Date.now() * 0.001) * 4;
                renderer.render(scene, camera);
            }
            animate();
        })();