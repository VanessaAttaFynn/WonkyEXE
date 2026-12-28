import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function wonkySnowman() {
    // scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xbfefff);

    //camera
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    )

    camera.position.set(0, 2, 7);
    camera.lookAt(0, 0, 0)
    //render and update

    const renderer = new THREE.WebGLRenderer({
        antialias: true
    })

    renderer.setSize(window.innerWidth, window.innerHeight);

    document.body.appendChild(
        renderer.domElement
    );

    function onResize() {
        camera.aspect = window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();
        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
    };

    window.addEventListener('resize', onResize);

    //controls
    const controls = new OrbitControls(
        camera,
        renderer.domElement
    );

    controls.enableDamping = true;

    //snowball1, snowball2, snowball3, orangecone, eyebutton(2), botton(3)

    const snowMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.8,
        metalness: 0,
        flatShading: true
    });

    const snowGeometry = new THREE.SphereGeometry(1, 16, 16);
    const snowball1 = new THREE.Mesh(snowGeometry, snowMaterial);
    const snowball2 = new THREE.Mesh(snowGeometry, snowMaterial);

    snowball1.scale.setScalar(1.4);
    snowball2.scale.setScalar(0.75); //this is the same as set(0.75,0.75,0.75)

    //position them on top of each other
    snowball2.position.y = 1.75;

    //orange cone
    const carrotMaterial = new THREE.MeshStandardMaterial({
        color: 0xff8c00,
        roughness: 0.8,
        metalness: 0,
        flatShading: true
    });

    const carrotGeometry = new THREE.ConeGeometry(0.12, 0.5, 8);
    const carrot = new THREE.Mesh(carrotGeometry, carrotMaterial);
    carrot.position.set(0, 1.7, 1);
    carrot.rotation.x = THREE.MathUtils.degToRad(90);

    //buttons
    const buttonMaterial = new THREE.MeshStandardMaterial({
        color: 0x000000,
        roughness: 1,
    });

    const buttonGeomtry = new THREE.SphereGeometry(0.1, 8, 8);
    const button1 = new THREE.Mesh(buttonGeomtry, buttonMaterial);
    const button2 = new THREE.Mesh(buttonGeomtry, buttonMaterial);
    const button3 = new THREE.Mesh(buttonGeomtry, buttonMaterial);
    const button4 = new THREE.Mesh(buttonGeomtry, buttonMaterial);
    const button5 = new THREE.Mesh(buttonGeomtry, buttonMaterial);

    button1.position.set(-0.25, 1.95, 0.68);
    button2.position.set(0.25, 1.95, 0.68);
    button3.position.set(0, 0.8, 1.15);
    button4.position.set(0, 0.4, 1.34);
    button5.position.set(0, 0, 1.4);

    //my snowman group

    const snowman = new THREE.Group();
    snowman.add(
        snowball1,
        snowball2,
        carrot,
        button1,
        button2,
        button3,
        button4,
        button5,
    );

    const axesHelper = new THREE.AxesHelper(5);
    scene.add(axesHelper);


    //LIGHTING

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xfff4e5, 2);
    mainLight.position.set(5, 8, 5);
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xb8d8ff, 0.8);
    fillLight.position.set(-5, 3, -5);
    scene.add(fillLight);



    scene.add(snowman);
    // renderer.render(scene, camera);

    let previousTime = null;

    function animate(time) {
        if (previousTime === null) {
            previousTime = time;
        }

        const deltaTime = (time - previousTime) / 1000;
        previousTime = time;

        snowman.rotation.y += THREE.MathUtils.degToRad(5) * deltaTime;

        controls.update();

        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);

    return () => {
        renderer.setAnimationLoop(null);
        window.removeEventListener('resize', onResize);
        controls.dispose();
        axesHelper.dispose();
        renderer.dispose();
        renderer.domElement.remove();

        scene.traverse((object)=>{
            if(object.geometry) object.geometry.dispose();
            if(object.material) object.material.dispose();
        });
    };
}