
        /////////side-bar//////////
        const toggleBtn = document.getElementById('sidebar-toggler');
        const sideBar = document.getElementById('sidebar');
        const smLogo = document.querySelector('.small-logo');
        const bgLogo = document.querySelector('.big-logo');
        const links = document.querySelectorAll('.links .link');
        const o = document.querySelector('.overlay')
        const sideClose = document.querySelector('.side-close-btn')
        sideClose.onclick = () => {
            sideBar.classList.remove('show');
            o.classList.remove('show')
        }
        o.onclick = () => {
            sideBar.classList.remove('show');
            o.classList.remove('show')
        }
        toggleBtn.addEventListener('click', () => {
            if (window.innerWidth <= 991) {
                sideBar.classList.toggle('show');
                o.classList.toggle('show')
            } else {

                sideBar.classList.toggle("collapsed");
            }

            if (sideBar.classList.contains('collapsed')) {
                smLogo.classList.remove('hide')
                bgLogo.classList.add('hide')
            } else {
                 smLogo.classList.add('hide')
                bgLogo.classList.remove('hide')
            }

        })


        links.forEach((item) => {
            item.addEventListener('click', () => {
                links.forEach(btn => btn.classList.remove('active'));
                item.classList.add('active')
            })
        })


        ////////logout-popup///////
        const logoutToggleBtn = document.querySelectorAll('.logout-toggle');
        const logoutOverlay = document.querySelector('.logout-overlay');

        logoutToggleBtn.forEach((item) => {
            item.addEventListener('click', () => {
                logoutOverlay.classList.toggle('active')
                sideBar.classList.remove('show');
                o.classList.remove('show')
            })
        })