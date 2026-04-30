$(document).ready(function() {
    
    /* visual 텍스트 입력 애니메이션 */    
    const visual_text_list = ['사용자의 Needs를 만족시키는', '고객의 요구 사항을 들어주는', '모두를 위한'];
    const visual_text_delay = 1500;
    const visual_text_backword_delay = 15;
    const visual_text_intervalType = 30;
    let visual_text_idx = 0;
    const visual_text_slot = [' '];
    const visual_text_elem = '.visual .tit_box .visual_text';
    const visual_text = $('.visual .tit_box .visual_text')[0];

    function typeBackwordWithDelay(arr, delay, elem) {
        if (arr.length) {
            setTimeout(() => {
                $(elem).text(arr.pop());
                typeBackwordWithDelay(arr, delay, elem);
            }, delay);
        } else {
            $(elem).text(' ');
            setTimeout(() => {
                visual_text_idx = (visual_text_idx + 1);
                TypeHangul.type(elem, {text: visual_text_list[visual_text_idx % 3], intervalType: visual_text_intervalType});
            }, 100); // 밀리초 (1초)
        }
    }
    
    visual_text.addEventListener('th.afterType', function (e) {
        visual_text_slot.push(e.detail.progress);
    });

    visual_text.addEventListener('th.endType', function (e) {
        setTimeout(() => {
            typeBackwordWithDelay(visual_text_slot, visual_text_backword_delay, visual_text_elem);
        }, visual_text_delay); // 밀리초 (1초)
        
    });

    TypeHangul.type(visual_text_elem, {text: visual_text_list[visual_text_idx % 3], intervalType: visual_text_intervalType});


    /* scroll 버튼 */

    let window_height;    
   $('.visual .scroll').click(function() {
        window_height = $(window).innerHeight();
        $('html,body').stop().animate({
            scrollTop: window_height
        }, 600);
   });


    /*** 
    * .showcase color_list 버튼색
    ***/
    const showcase_color_list_btn = $('.showcase .showcase_item .color_list button');

    $.each(showcase_color_list_btn, function(_, el) {
        el.style.backgroundColor = el.dataset.clipboardText;
    });

    /***
     * 탭 클릭하면 아래로 스크롤
     ***/

    function scrollToElement(elementSelector, instance = 0) {
        const elements = document.querySelectorAll(elementSelector);
        if (elements.length > instance) {
            elements[instance].scrollIntoView({
                behavior: "smooth"
            });
        }
    }
    $('.showcase .local_nav ol li a').click(function(e) {
        e.preventDefault();
        scrollToElement($(this).attr('href'));
    });

    /*
    화면 스크롤에 따른 탭 강조 갱신
    */

    const sections = $('.showcase_item');
    let id;
    const showcase_bg = {
        'kahm': '#F4EDE3',
        'wholecoffee': '#DBCCB3',
        'cjb': '#F0E6FF'
    }

    const observer = new window.IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                target = entry.target;
                id = $(target).attr('id');
                $('.showcase .local_nav ol li a[href="#' + id + '"]').parent().addClass('active');
                $('.showcase').css('background-color', showcase_bg[id]);
                $('.showcase .local_nav').css('background-color', showcase_bg[id]);
            }

            if (!entry.isIntersecting) {
                target = entry.target;
                id = $(target).attr('id');
                $('.showcase .local_nav ol li a[href="#' + id + '"]').parent().removeClass('active');
            }
        });
        }, {
            root: null,
            threshold: 0.4, // set offset 0.1 means trigger if atleast 10% of element in viewport
        });

    sections.each(function(idx, element) {
        observer.observe(element);
    });

    /*** 
     * 버튼 클릭하면 data-clipboard-text 클립보드에 복사 
     ****/
    const showcase_clipboard = new ClipboardJS('.showcase .showcase_item .color_list button');
    $('.showcase .showcase_item .color_list button').click(function() {
        $(this).addClass('copied');
    });
    $('.showcase .showcase_item .color_list button').mouseleave(function() {
        $(this).removeClass('copied');
    });

    /* top 버튼 */
    
   $('.thankyou .top').click(function() {
        $('html,body').stop().animate({
            scrollTop: 0
        }, 600);
   });

   /* AOS */
   AOS.init({
        offset: ($(window).height() / 2),
        duration: 500,
    });

    $(window).on('pointermove mousemove touchmove', function(e){  /* html cursor가 마우스 포인터를 따라다니게 하는 값 */
        $('.cursor').css('left', e.clientX + 'px');
        $('.cursor').css('top', e.clientY + 'px');
    });

});