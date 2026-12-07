const lt_box      = document.getElementById('broadcast_tools_lower_thirds_box');
const lt_title    = document.getElementById('broadcast_tools_lower_thirds_title');
const lt_speaker  = document.getElementById('broadcast_tools_lower_thirds_speaker');
const lt_infoline = document.getElementById('broadcast_tools_lower_thirds_infoline');

function update_lower_third() {
    let room_name = get_room_name();

    if (!event_info)  {
        console.warn("Waiting for event info ...");
        return;
    }

    lt_box.style.backgroundColor = event_info['color'];

    if (!room_name) {
        lt_title.textContent = i18n.roomNotFound;
        lt_speaker.textContent = '';
        lt_infoline.textContent = '';
        lt_box.style.borderBottom = 'none';
        return;
    }

    if (!schedule)  {
        lt_title.textContent = i18n.waiting;
        return;
    }

    if ('error' in schedule) {
        lt_title.textContent = i18n.error;
        set_lines(lt_speaker, schedule['error']);
        lt_infoline.textContent = '';
        return;
    }

    let current_talk = get_current_talk(5);
    if (current_talk) {
        lt_title.textContent = current_talk['title'];
        lt_speaker.textContent = current_talk['persons'].join(', ');
        lt_infoline.innerHTML = current_talk['infoline'];
    } else {
        lt_title.textContent = event_info['no_talk'];
        lt_speaker.textContent = '';
        lt_infoline.textContent = '';
    }

    if (current_talk && current_talk['track']) {
        lt_box.style.borderBottom = '10px solid ' + current_talk['track']['color'];
    } else {
        lt_box.style.borderBottom = 'none';
    }
}
window.setInterval(update_lower_third, 1000);
