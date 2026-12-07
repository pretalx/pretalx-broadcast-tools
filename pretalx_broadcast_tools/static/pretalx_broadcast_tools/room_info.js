const ri_box      = document.getElementById('broadcast_tools_room_info');
const ri_roomname = document.getElementById('broadcast_tools_room_info_roomname');
const ri_title    = document.getElementById('broadcast_tools_room_info_title');
const ri_speaker  = document.getElementById('broadcast_tools_room_info_speaker');
const ri_qr       = document.getElementById('broadcast_tools_room_info_qr');

function make_img(src, alt) {
    let img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    return img;
}

function make_p(text) {
    let p = document.createElement('p');
    p.textContent = text;
    return p;
}

function update_room_info() {
    let room_name = get_room_name();

    if (!event_info)  {
        console.warn("Waiting for event info ...");
        return;
    }

    if (!room_name) {
        ri_roomname.textContent = event_info['name'];
        ri_title.textContent = i18n.backstage;
        ri_speaker.textContent = '';
        ri_box.style.backgroundColor = event_info['color'];
        return;
    }

    if (!schedule)  {
        ri_speaker.textContent = i18n.waiting;
        return;
    }

    if ('error' in schedule) {
        ri_title.textContent = i18n.error;
        set_lines(ri_speaker, schedule['error']);
        ri_qr.replaceChildren();
        return;
    }

    if (!schedule['rooms'].includes(room_name)) {
        ri_roomname.textContent = event_info['name'];
        ri_title.textContent = room_name;
        ri_speaker.textContent = '';
        ri_qr.replaceChildren();
        ri_box.style.backgroundColor = event_info['color'];
        return;
    }

    let current_talk = get_current_talk(15);
    let next_talk = get_next_talk();

    if (current_talk) {
        let qr_info = [];
        if (event_info['room-info']['lower_info'] == 'feedback_qr') {
            qr_info = [
                make_img(current_talk['urls']['feedback_qr'], i18n.feedbackQrAlt),
                make_p(i18n.feedbackText + ' ' + current_talk['urls']['feedback']),
            ];
        } else if (event_info['room-info']['lower_info'] == 'public_qr') {
            qr_info = [
                make_img(current_talk['urls']['public_qr'], i18n.publicQrAlt),
                make_p(current_talk['urls']['public']),
            ];
        } else if (event_info['room-info']['lower_info'] == 'talk_image' && current_talk['image_url']) {
            qr_info = [make_img(current_talk['image_url'], i18n.talkImageAlt)];
        }

        ri_roomname.textContent = room_name;
        ri_title.textContent = current_talk['title'];
        ri_speaker.textContent = current_talk['persons'].join(', ');
        ri_qr.replaceChildren(...qr_info);
    } else {
        ri_roomname.textContent = event_info['name'];
        ri_title.textContent = room_name;
        ri_qr.replaceChildren();

        if (next_talk && event_info['room-info']['show_next_talk']) {
            ri_speaker.textContent = format_time_from_pretalx(next_talk['start']) + ' ' + next_talk['title'];
        } else {
            ri_speaker.textContent = '';
        }
    }

    if (current_talk && current_talk['track']) {
        ri_box.style.backgroundColor = current_talk['track']['color'];
    } else if (next_talk && next_talk['track'] && event_info['room-info']['show_next_talk']) {
        ri_box.style.backgroundColor = next_talk['track']['color'];
    } else {
        ri_box.style.backgroundColor = event_info['color'];
    }
}
window.setInterval(update_room_info, 1000);
