/**
 * robot-underlay.js
 * Interactive 3D Robot Background & Docking Showcase
 */
(function () {
  'use strict';

  // ── Guard: skip on mobile & reduced-motion ──
  if (window.innerWidth < 768) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ── Constants ──
  const CONTAINER_ID = 'robot-underlay';
  const GLB_PATH = 'assets/robo%20wirefram.glb';
  const BOB_AMPLITUDE = 0.08;
  const BOB_SPEED = 1.5;
  const LERP_FACTOR = 0.07;
  const TILT_FACTOR = 0.3;
  const ROBOT_SCALE = 1.8;
  const DOCK_SCALE = 1.1;
  const SHOWCASE_SCALE = 2.2;

  // ── Section-based scroll path calculations ──
  var sectionRanges = [];
  var totalSectionsHeight = 0;

  var trackContainer = null;
  function updateVisualTrack() {
    if (window.innerWidth < 768) return;
    if (!trackContainer) {
      trackContainer = document.createElement('div');
      trackContainer.id = 'robot-track-container';
      trackContainer.style.position = 'absolute';
      trackContainer.style.top = '0';
      trackContainer.style.left = '0';
      trackContainer.style.width = '100%';
      trackContainer.style.pointerEvents = 'none';
      trackContainer.style.zIndex = '35';
      document.body.appendChild(trackContainer);
    }

    trackContainer.style.height = totalSectionsHeight + 'px';

    var pathData = "";
    var leftX = window.innerWidth * 0.08;
    var rightX = window.innerWidth * 0.92;

    for (var i = 0; i < sectionRanges.length; i++) {
      var section = sectionRanges[i];
      var startY = section.start;
      var endY = section.end;
      var height = section.height;

      var isSecondOfGroup = (i % 2 === 1);
      var isRightSide = (Math.floor(i / 2) % 2 === 0);

      var startX = isRightSide ? rightX : leftX;

      if (i === 0) {
        pathData += `M ${startX} ${startY} `;
      }

      if (!isSecondOfGroup) {
        pathData += `L ${startX} ${endY} `;
      } else {
        var turnY = startY + height * 0.8;
        var destX = isRightSide ? leftX : rightX;
        pathData += `L ${startX} ${turnY} `;
        
        // Match the smooth Hermite interpolation / cubic bezier curve
        var cp1_y = startY + height * 0.88;
        var cp2_y = startY + height * 0.92;
        pathData += `C ${startX} ${cp1_y}, ${destX} ${cp2_y}, ${destX} ${endY} `;
      }
    }

    trackContainer.innerHTML = `
      <svg width="100%" height="100%" style="display: block;">
        <path d="${pathData}" stroke="rgba(255, 95, 0, 0.25)" stroke-width="2" stroke-dasharray="6, 4" fill="none" />
      </svg>
    `;
  }

  function updateSectionRanges() {
    var sectionIds = [
      'hero', 'telemetry', 'systems', 'diagnostics', 'journey',
      'specs', 'dashboard', 'impact', 'challenges', 'team',
      'journal', 'resources', 'docking', 'faq', 'contact'
    ];
    var sections = sectionIds.map(id => document.getElementById(id)).filter(el => el !== null);

    sectionRanges = [];
    totalSectionsHeight = 0;
    for (var i = 0; i < sections.length; i++) {
      var height = sections[i].offsetHeight || sections[i].getBoundingClientRect().height;
      sectionRanges.push({
        start: totalSectionsHeight,
        height: height,
        end: totalSectionsHeight + height
      });
      totalSectionsHeight += height;
    }
    updateVisualTrack();
  }

  // Update ranges initially and on resize
  updateSectionRanges();
  window.addEventListener('resize', updateSectionRanges);

  function getSectionPathPosition(scrollFrac) {
    var pGlobal = Math.max(0, Math.min(1, scrollFrac));

    if (sectionRanges.length === 0 || totalSectionsHeight === 0) {
      return { x: 0.92, y: 0.5, dirX: 0, dirY: 1 };
    }

    var currentVirtualScroll = pGlobal * totalSectionsHeight;

    // Find active section
    var activeIdx = 0;
    for (var i = 0; i < sectionRanges.length; i++) {
      if (currentVirtualScroll <= sectionRanges[i].end || i === sectionRanges.length - 1) {
        activeIdx = i;
        break;
      }
    }

    var activeSection = sectionRanges[activeIdx];
    var localProgress = 0;
    if (activeSection.height > 0) {
      localProgress = (currentVirtualScroll - activeSection.start) / activeSection.height;
    }
    localProgress = Math.max(0, Math.min(1, localProgress));

    var isSecondOfGroup = (activeIdx % 2 === 1);
    var isRightSide = (Math.floor(activeIdx / 2) % 2 === 0);

    function getPosAtProgress(lp) {
      var rx = 0.92;
      var lx = 0.08;
      if (isRightSide) {
        if (!isSecondOfGroup) {
          return rx;
        } else {
          if (lp <= 0.8) {
            return rx;
          } else {
            var t = (lp - 0.8) / 0.2;
            return rx * (1 - 3*t*t + 2*t*t*t) + lx * (3*t*t - 2*t*t*t); // smooth Hermite (smoothstep)
          }
        }
      } else {
        if (!isSecondOfGroup) {
          return lx;
        } else {
          if (lp <= 0.8) {
            return lx;
          } else {
            var t = (lp - 0.8) / 0.2;
            return lx * (1 - 3*t*t + 2*t*t*t) + rx * (3*t*t - 2*t*t*t); // smoothstep
          }
        }
      }
    }

    var x = getPosAtProgress(localProgress);
    var nextX = getPosAtProgress(Math.min(1.0, localProgress + 0.005));

    // Compute relative directions in world-proportional viewport units
    var dirX = nextX - x;
    var dirY = 0.005 * (activeSection.height / window.innerHeight);

    var len = Math.sqrt(dirX * dirX + dirY * dirY);
    if (len > 0.0001) {
      dirX /= len;
      dirY /= len;
    } else {
      dirX = 0;
      dirY = 1;
    }

    return { x: x, y: 0.5, dirX: dirX, dirY: dirY, activeIdx: activeIdx };
  }

  // ── Setup container ──
  var container = document.getElementById(CONTAINER_ID);
  if (!container) return;

  var scene = new THREE.Scene();
  var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  var camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 1.5, 8);
  camera.lookAt(0, 0, 0);

  // ── Lighting ──
  scene.add(new THREE.AmbientLight(0xffffff, 1.0));
  var keyLight = new THREE.DirectionalLight(0xff5f00, 1.0);
  keyLight.position.set(3, 5, 4);
  scene.add(keyLight);
  var fillLight = new THREE.DirectionalLight(0x4488ff, 0.5);
  fillLight.position.set(-3, 2, 2);
  scene.add(fillLight);

  // ── State Machine ──
  var mode = 'scroll'; // 'scroll' | 'proximity' | 'docking' | 'docked' | 'showcase'
  var robotGroup = new THREE.Group();
  scene.add(robotGroup);
  
  var currentX = 0.50;
  var currentY = 0.45;
  var prevX = 0.50;
  var prevY = 0.45;
  var glbLoaded = false;
  var propellerMeshes = [];
  
  var currentScale = ROBOT_SCALE;
  var targetScale = ROBOT_SCALE;

  var prevWorldX = 0;
  var prevWorldY = 0;
  var targetRotationZ = 0;
  var currentScrollFrac = 0;
  var currentBobScale = 1.0;

  // Controls & Raycaster for Showcase Mode
  var controls = null;
  if (typeof THREE.OrbitControls === 'function') {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enabled = false; // Disabled initially
  }
  var raycaster = new THREE.Raycaster();
  raycaster.params.Line.threshold = 0.5;
  raycaster.params.Points.threshold = 0.5;
  var mouse = new THREE.Vector2();

  // ── Load GLB ──
  if (typeof THREE.GLTFLoader === 'function') {
    var loader = new THREE.GLTFLoader();
    loader.load(
      GLB_PATH,
      function (gltf) {
        var model = gltf.scene;

        var box = new THREE.Box3().setFromObject(model);
        var size = box.getSize(new THREE.Vector3());
        var center = box.getCenter(new THREE.Vector3());

        model.position.x -= center.x;
        model.position.y -= center.y;
        model.position.z -= center.z;

        var maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 0) {
          // Normalize scale of inner model to 1 unit so we can scale dynamically at group level
          var s = 1.0 / maxDim;
          model.scale.set(s, s, s);
        }

        // Find propellers to animate
        var allMeshes = [];
        model.traverse(function (child) {
          if (child.isMesh || child.isLineSegments) {
            allMeshes.push(child);
            // Check if this mesh or any of its parents has a name matching the propeller keywords
            var isPropeller = false;
            var curr = child;
            while (curr) {
              if (curr.name) {
                var nameLower = curr.name.toLowerCase();
                if (nameLower.includes('prop') || nameLower.includes('blade') || nameLower.includes('rotor') || nameLower.includes('fan') || nameLower.includes('bldc') || nameLower.includes('motor')) {
                  isPropeller = true;
                  break;
                }
              }
              curr = curr.parent;
            }
            if (isPropeller) {
              propellerMeshes.push(child);
            }
          }
        });

        // Fallback: if no named propeller found, and there are multiple meshes, guess the highest one is the propeller
        if (propellerMeshes.length === 0 && allMeshes.length > 1) {
          var highestMesh = null;
          var maxY = -Infinity;
          allMeshes.forEach(function(m) {
            var box = new THREE.Box3().setFromObject(m);
            if (box.max.y > maxY) {
              maxY = box.max.y;
              highestMesh = m;
            }
          });
          if (highestMesh) propellerMeshes.push(highestMesh);
        }

        robotGroup.add(model);
        robotGroup.scale.set(ROBOT_SCALE, ROBOT_SCALE, ROBOT_SCALE);
        glbLoaded = true;
      }
    );
  }

  function screenToWorld(nx, ny) {
    var aspect = window.innerWidth / window.innerHeight;
    var fovRad = camera.fov * Math.PI / 180;
    var dist = camera.position.z;
    var halfH = Math.tan(fovRad / 2) * dist;
    var halfW = halfH * aspect;

    return {
      x: (nx - 0.5) * 2 * halfW,
      y: -(ny - 0.5) * 2 * halfH,
      z: 0
    };
  }

  // ── Interaction Logic ──

  var dockingSection = document.getElementById('docking');
  var btnAttract = document.getElementById('btn-attract');
  var btnRelease = document.getElementById('btn-release');
  var magneticFrame = document.getElementById('magnetic-frame');
  var dockStatusText = document.getElementById('dock-status-text');
  
  var showcaseBackdrop = document.getElementById('showcase-backdrop');
  var modalShowcase = document.getElementById('showcase-modal');
  var btnCloseShowcase = document.getElementById('btn-close-showcase');
  var btnArView = document.getElementById('btn-ar-view');
  var navBtnAr = document.getElementById('nav-btn-ar');
  var arModal = document.getElementById('ar-modal');
  var btnCloseAr = document.getElementById('btn-close-ar');

  function openArModal() {
    if (arModal) {
      arModal.classList.remove('hidden');
      arModal.classList.add('flex');
      setTimeout(function() {
        arModal.style.opacity = '1';
      }, 10);
    }
  }

  function closeArModal() {
    if (arModal) {
      arModal.style.opacity = '0';
      setTimeout(function() {
        arModal.classList.remove('flex');
        arModal.classList.add('hidden');
      }, 500);
    }
  }

  if (btnArView) {
    btnArView.addEventListener('click', openArModal);
  }
  if (navBtnAr) {
    navBtnAr.addEventListener('click', openArModal);
  }
  if (btnCloseAr) {
    btnCloseAr.addEventListener('click', closeArModal);
  }

  if (btnAttract) {
    btnAttract.addEventListener('click', function() {
      if (mode === 'proximity' || mode === 'scroll') {
        mode = 'docked'; // Lock it!
        if (btnAttract) btnAttract.classList.add('hidden');
        if (btnRelease) btnRelease.classList.remove('hidden');
        if (dockStatusText) {
          dockStatusText.innerText = "MAGNETIC LOCK ENGAGED // SYSTEMS SECURED";
          dockStatusText.style.color = '#10b981'; // Emerald Green
          dockStatusText.classList.remove('animate-pulseSubtle');
        }
        if (magneticFrame) {
          magneticFrame.style.boxShadow = '0 0 40px rgba(255, 95, 0, 0.4)';
          magneticFrame.style.borderStyle = 'solid';
          magneticFrame.style.borderColor = '#ff5f00';
        }
      }
    });
  }

  if (btnRelease) {
    btnRelease.addEventListener('click', function() {
      if (mode === 'docked' || mode === 'docking') {
        mode = 'proximity';
        
        // Reset UI
        btnAttract.disabled = false;
        btnAttract.classList.remove('hidden', 'opacity-50');
        btnAttract.innerHTML = '<span class="material-symbols-outlined">magnet</span> ENGAGE MAGNETIC LOCK';
        
        btnRelease.classList.add('hidden');
        
        if (dockStatusText) {
          dockStatusText.innerText = "PROXIMITY DETECTED // AUTOMATIC DOCK ACTIVE";
          dockStatusText.style.color = '#ff5f00';
          dockStatusText.classList.add('animate-pulseSubtle');
        }
        
        // Reset frame style
        if (magneticFrame) {
          magneticFrame.style.boxShadow = '';
          magneticFrame.style.borderStyle = 'dashed';
          magneticFrame.style.borderColor = '';
        }
      }
    });
  }

  if (magneticFrame) {
    magneticFrame.addEventListener('click', function(event) {
      if (event.target.closest('button')) return;
      if (mode === 'docked' || mode === 'proximity') {
        enterShowcaseMode();
      }
    });
  }

  if (btnCloseShowcase) {
    btnCloseShowcase.addEventListener('click', function() {
      exitShowcaseMode();
    });
  }

  window.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      if (mode === 'showcase') {
        exitShowcaseMode();
      }
      if (arModal && !arModal.classList.contains('hidden')) {
        closeArModal();
      }
    }
  });

  function enterShowcaseMode() {
    mode = 'showcase';
    targetScale = SHOWCASE_SCALE;
    container.classList.add('showcase-mode');
    
    if (showcaseBackdrop) {
      showcaseBackdrop.classList.remove('hidden');
      setTimeout(function() {
        showcaseBackdrop.style.opacity = '1';
      }, 10);
    }
    
    if (modalShowcase) {
      modalShowcase.classList.remove('hidden');
      modalShowcase.classList.add('flex');
      
      // Fade in
      setTimeout(function() {
        modalShowcase.style.opacity = '1';
      }, 10);
    }

    // Reset camera & robot position for 3D viewing
    robotGroup.position.set(0, 0, 0);
    robotGroup.rotation.set(0, 0, 0);
    if (glbLoaded && robotGroup.children.length > 0) {
      robotGroup.children[0].rotation.set(0, 0, 0);
    }
    camera.position.set(0, 1.5, 6);
    camera.lookAt(0, 0, 0);

    if (controls) {
      controls.enabled = true;
      controls.target.set(0, 0, 0);
      controls.update();
    }
  }

  function exitShowcaseMode() {
    container.classList.remove('showcase-mode');
    
    if (showcaseBackdrop) {
      showcaseBackdrop.style.opacity = '0';
      setTimeout(function() {
        showcaseBackdrop.classList.add('hidden');
      }, 500);
    }
    
    if (modalShowcase) {
      modalShowcase.style.opacity = '0';
      setTimeout(function() {
        modalShowcase.classList.remove('flex');
        modalShowcase.classList.add('hidden');
      }, 500);
    }

    if (controls) controls.enabled = false;
    
    // Determine return state
    if (btnRelease && !btnRelease.classList.contains('hidden')) {
      mode = 'docked';
      targetScale = DOCK_SCALE;
    } else {
      if (dockingSection) {
        var rectDock = dockingSection.getBoundingClientRect();
        var viewportHeight = window.innerHeight;
        var inView = rectDock.top < viewportHeight * 0.8 && rectDock.bottom > viewportHeight * 0.2;
        if (inView) {
          mode = 'proximity';
          targetScale = DOCK_SCALE;
        } else {
          mode = 'scroll';
          targetScale = ROBOT_SCALE;
        }
      } else {
        mode = 'scroll';
        targetScale = ROBOT_SCALE;
      }
    }
    
    // Reset camera
    camera.position.set(0, 1.5, 8);
    camera.lookAt(0, 0, 0);
  }

  // Raycaster click listener
  window.addEventListener('pointerdown', function(event) {
    if (!glbLoaded) return;
    
    // Ignore clicks on buttons/interactive panels
    if (event.target.closest('button')) return;

    // Convert mouse position to normalized device coordinates (-1 to +1)
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    var intersects = raycaster.intersectObject(robotGroup, true);

    if (intersects.length > 0) {
      if (mode === 'scroll' || mode === 'proximity' || mode === 'docked') {
        enterShowcaseMode();
        return;
      }
    }
  });


  // ── Animation loop ──
  var startTime = performance.now();

  function animate() {
    requestAnimationFrame(animate);

    var elapsed = (performance.now() - startTime) / 1000;

    // Spin Propellers continuously (try rotating on both Y and Z to ensure rotation is visible regardless of import coordinate mapping)
    propellerMeshes.forEach(mesh => {
      mesh.rotateZ(0.25); 
    });

    // Smoothly transition inner model rotation
    // 3D Top-down view: X rotation is 0 (propeller facing screen). Upright or showcase angle can be adjusted.
    var targetModelRotX = (mode === 'showcase') ? -Math.PI / 2 : 0;
    var targetModelRotY = 0;
    var targetModelRotZ = (mode === 'showcase') ? 0 : -Math.PI / 2;
    if (glbLoaded && robotGroup.children.length > 0) {
      var model = robotGroup.children[0];
      model.rotation.x += (targetModelRotX - model.rotation.x) * 0.08;
      model.rotation.y += (targetModelRotY - model.rotation.y) * 0.08;
      model.rotation.z += (targetModelRotZ - model.rotation.z) * 0.08;
    }

    // Dynamic Scale Lerping
    currentScale += (targetScale - currentScale) * 0.08;
    robotGroup.scale.set(currentScale, currentScale, currentScale);

    // Toggle z-index override class
    if (mode === 'proximity' || mode === 'docked') {
      container.classList.add('dock-active');
      container.classList.remove('overlay-active');
    } else {
      container.classList.remove('dock-active');
    }

    if (mode === 'scroll') {
      // NORMAL SCROLL PATH
      targetScale = ROBOT_SCALE;

      var scrolled = window.scrollY;
      var total = document.body.scrollHeight - window.innerHeight;
      var targetScrollFrac = total > 0 ? scrolled / total : 0;
      
      // Smoothly interpolate scroll fraction to avoid translational jitters
      currentScrollFrac += (targetScrollFrac - currentScrollFrac) * 0.05;
      
      var target = getSectionPathPosition(currentScrollFrac);

      // Dynamically alternate between overlay and underlay on each page section
      if (target.activeIdx !== undefined && target.activeIdx % 2 === 1) {
        container.classList.add('overlay-active');
      } else {
        container.classList.remove('overlay-active');
      }
      
      // Initialize currentX/currentY on first frame to prevent sliding in from the center
      if (currentX === 0.50 && currentY === 0.45) {
        currentX = target.x;
        currentY = target.y;
      } else {
        // Smoothly interpolate position coordinates to naturally curve/round 90-deg turns
        currentX += (target.x - currentX) * 0.08;
        currentY += (target.y - currentY) * 0.08;
      }

      var worldPos = screenToWorld(currentX, currentY);
      
      // Bobbing along Z (height above the wall) since we view it from top-down
      // Bobbing only happens during scrolling/movement. Fades to 0 when stationary.
      var scrollDelta = Math.abs(targetScrollFrac - currentScrollFrac);
      var targetBobScale = (scrollDelta > 0.0005) ? 1.0 : 0.0;
      currentBobScale += (targetBobScale - currentBobScale) * 0.08;

      var bob = Math.sin(elapsed * BOB_SPEED) * BOB_AMPLITUDE * currentBobScale;
      robotGroup.position.set(worldPos.x, worldPos.y, bob);

      // Heading calculations directly from analytical path tangent to prevent wiggling/spin jitters
      var aspect = window.innerWidth / window.innerHeight;
      var fovRad = camera.fov * Math.PI / 180;
      var dist = camera.position.z;
      var halfH = Math.tan(fovRad / 2) * dist;
      var halfW = halfH * aspect;

      var dx_world = target.dirX * 2 * halfW;
      var dy_world = -target.dirY * 2 * halfH;
      var segmentLength = Math.sqrt(dx_world * dx_world + dy_world * dy_world);

      if (segmentLength > 0.0001) {
        var targetAngle = Math.atan2(dy_world, dx_world);
        targetRotationZ = targetAngle; // Face directly along movement vector
      }

      // Smoothly transition rotation.z heading and prevent wrapping/spinning issues
      var diff = targetRotationZ - robotGroup.rotation.z;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      robotGroup.rotation.z += diff * 0.10;

      // Flat on wall: zero out screen tilts
      robotGroup.rotation.x = 0;
      robotGroup.rotation.y = 0;

      prevWorldX = worldPos.x;
      prevWorldY = worldPos.y;

      // Check proximity to docking section
      if (dockingSection && btnAttract) {
        var rectDock = dockingSection.getBoundingClientRect();
        var viewportHeight = window.innerHeight;
        var inView = rectDock.top < viewportHeight * 0.8 && rectDock.bottom > viewportHeight * 0.2;

        if (inView) {
          mode = 'proximity';
          btnAttract.disabled = false;
          btnAttract.classList.remove('opacity-50', 'cursor-not-allowed');
          if (dockStatusText) {
            dockStatusText.innerText = "PROXIMITY DETECTED // AUTOMATIC DOCK ACTIVE";
            dockStatusText.style.color = '#ff5f00';
            dockStatusText.classList.remove('opacity-50');
            dockStatusText.classList.add('animate-pulseSubtle');
          }
        }
      }

    } else if (mode === 'proximity') {
      // PROXIMITY MODE - Automatically attracted and fitted inside the frame
      targetScale = DOCK_SCALE;

      if (magneticFrame) {
        var rectFrame = magneticFrame.getBoundingClientRect();
        var targetNx = (rectFrame.left + rectFrame.width / 2) / window.innerWidth;
        var targetNy = (rectFrame.top + rectFrame.height / 2) / window.innerHeight;

        // Auto attract: smoothly glide directly to the center of the frame
        currentX += (targetNx - currentX) * 0.08;
        currentY += (targetNy - currentY) * 0.08;

        var worldPos = screenToWorld(currentX, currentY);
        // Bobbing along Z (height above wall)
        var bob = Math.sin(elapsed * BOB_SPEED) * (BOB_AMPLITUDE * 0.4) * currentBobScale;
        robotGroup.position.set(worldPos.x, worldPos.y, bob);

        // Smoothly rotate to face North (heading Z = 0) and flat on wall
        robotGroup.rotation.x += (0 - robotGroup.rotation.x) * 0.08;
        robotGroup.rotation.y += (0 - robotGroup.rotation.y) * 0.08;
        
        var diff = 0 - robotGroup.rotation.z;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        robotGroup.rotation.z += diff * 0.08;
      }

      // Check if scrolled away (and lock not active, so we can slide out of the frame)
      if (dockingSection) {
        var rectDock = dockingSection.getBoundingClientRect();
        var viewportHeight = window.innerHeight;
        var inView = rectDock.top < viewportHeight * 0.8 && rectDock.bottom > viewportHeight * 0.2;

        if (!inView) {
          mode = 'scroll';
          if (btnAttract) {
            btnAttract.disabled = true;
            btnAttract.classList.add('opacity-50', 'cursor-not-allowed');
          }
          if (dockStatusText) {
            dockStatusText.innerText = "ROBOT NOT IN PROXIMITY";
            dockStatusText.style.color = '';
            dockStatusText.classList.add('opacity-50');
            dockStatusText.classList.remove('animate-pulseSubtle');
          }
        }
      }

    } else if (mode === 'docked') {
      // STAY LOCKED IN CENTER OF MAGNETIC FRAME (Does not move on scroll)
      targetScale = DOCK_SCALE;

      if (magneticFrame) {
        var rectFrame = magneticFrame.getBoundingClientRect();
        var targetNx = (rectFrame.left + rectFrame.width / 2) / window.innerWidth;
        var targetNy = (rectFrame.top + rectFrame.height / 2) / window.innerHeight;

        currentX = targetNx;
        currentY = targetNy;

        var worldPos = screenToWorld(currentX, currentY);
        // Bobbing along Z (height above wall)
        var bob = Math.sin(elapsed * BOB_SPEED) * (BOB_AMPLITUDE * 0.2) * currentBobScale;
        robotGroup.position.set(worldPos.x, worldPos.y, bob);

        // Face North (heading Z = 0) flat on wall
        robotGroup.rotation.x += (0 - robotGroup.rotation.x) * 0.08;
        robotGroup.rotation.y += (0 - robotGroup.rotation.y) * 0.08;
        
        var diff = 0 - robotGroup.rotation.z;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        robotGroup.rotation.z += diff * 0.08;
      }

    } else if (mode === 'showcase') {
      // SHOWCASE MODE
      targetScale = SHOWCASE_SCALE;
      if (controls) {
        controls.update();
      }
      robotGroup.rotation.y += 0.002;
    }

    if (mode !== 'showcase') {
      // Smooth camera level transition (Y = 1.5) to restore previous camera tilt angle
      camera.position.y += (1.5 - camera.position.y) * 0.08;
      camera.lookAt(0, 0, 0);
    }

    prevX = currentX;
    prevY = currentY;

    renderer.render(scene, camera);
  }

  animate();

  // ── Resize ──
  window.addEventListener('resize', function () {
    var w = window.innerWidth;
    var h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

})();
