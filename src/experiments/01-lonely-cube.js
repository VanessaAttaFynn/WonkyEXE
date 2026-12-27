import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function lonelyCube() {

    // Create scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0e6d2);

    // Create camera
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth/window.innerHeight,
        0.1,
        1000
    );

    //orthographic camera.. used when the dimensions of
    // an obj matter to u more than mimicking human perception.

    // Create renderer
    const renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);

    document.body.appendChild(
        renderer.domElement
    );

    function onResize(){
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

    // Create cube
    const geometry = new THREE.BoxGeometry(1,1,1);
    const material = new THREE.MeshNormalMaterial({
        // color: 0x00ff00,
    });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.z = 1; //or cube.position.set(0,0,2);
    cube.rotation.set(0.5,0.5,0);
    cube.scale.set(3,3,3);

    const axesHelper = new THREE.AxesHelper(5);
    scene.add(axesHelper);


    // Render scene
    scene.add(cube);
    camera.position.set(3,3,5);
    camera.lookAt(0,0,1); // or controls.target.copy(cube.position);
    
    
    let previousTime = null;

    function animate(time){
        if(previousTime ===  null){
            previousTime = time;
        }

        const deltaTime = (time - previousTime)/1000;
        previousTime = time;

        cube.rotation.y += THREE.MathUtils.degToRad(30) * deltaTime;

        controls.update();

        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);

    return() => {
        renderer.setAnimationLoop(null);
        window.removeEventListener('resize', onResize);
        controls.dispose();
        geometry.dispose();
        material.dispose();
        axesHelper.dispose();
        renderer.dispose();
        renderer.domElement.remove();
    };
}