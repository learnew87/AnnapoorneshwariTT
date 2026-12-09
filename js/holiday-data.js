/* Offline Karnataka public holiday and festival snapshot for 2026–2030.
   2026–2027 includes state-notified holidays; 2028–2030 are advance calendar dates.
   Dates are bundled so the calendar does not depend on a live third-party service.
   Lunar observances may shift; review this file when updating the annual calendar. */
const CALENDAR_EVENTS_BY_YEAR=Object.create(null);
const CALENDAR_EVENT_ROWS=`
2026-01-01|New Year's Day|national
2026-01-15|Makar Sankranti / Pongal|hindu
2026-01-23|Vasant Panchami|hindu
2026-01-26|Republic Day|national
2026-02-15|Maha Shivaratri|hindu
2026-02-18|Ramadan begins|islamic
2026-03-04|Holi|hindu
2026-03-20|Eid al-Fitr|islamic
2026-03-19|Ugadi|hindu
2026-03-21|Khutub-E-Ramzan|islamic
2026-03-27|Ram Navami|hindu
2026-03-31|Mahavir Jayanti|jain
2026-04-03|Good Friday|christian
2026-04-05|Easter Sunday|christian
2026-04-14|Ambedkar Jayanti|national
2026-04-20|Akshaya Tritiya|hindu
2026-04-20|Basava Jayanti|karnataka
2026-05-01|Buddha Purnima|buddhist
2026-05-01|May Day|national
2026-05-27|Eid al-Adha (Bakrid)|islamic
2026-05-28|Bakrid (Karnataka public holiday)|islamic
2026-06-17|Islamic New Year|islamic
2026-06-26|Muharram (Ashura)|islamic
2026-06-26|Last Day of Moharam|islamic
2026-07-29|Guru Purnima|hindu
2026-08-15|Independence Day|national
2026-08-17|Nag Panchami|hindu
2026-08-21|Varalakshmi Vratam|hindu
2026-08-26|Milad-un-Nabi|islamic
2026-08-28|Raksha Bandhan|hindu
2026-09-04|Krishna Janmashtami|hindu
2026-09-14|Ganesh Chaturthi|hindu
2026-09-14|Varasiddhi Vinayaka Vrata|karnataka
2026-10-02|Gandhi Jayanti|national
2026-10-11|Navaratri begins|hindu
2026-10-19|Durga Ashtami|hindu
2026-10-20|Maha Navami / Ayudha Puja|hindu
2026-10-21|Dussehra / Vijayadashami|hindu
2026-10-10|Mahalaya Amavasye|karnataka
2026-10-20|Mahanavami / Ayudhapooja|karnataka
2026-10-21|Vijayadasami|karnataka
2026-10-25|Maharshi Valmiki Jayanthi|karnataka
2026-11-06|Dhanteras|hindu
2026-11-08|Naraka Chaturdashi|hindu
2026-11-08|Diwali (Lakshmi Puja)|hindu
2026-11-01|Kannada Rajyothsava|karnataka
2026-11-08|Naraka Chaturdashi (Karnataka holiday)|karnataka
2026-11-10|Balipadyami / Deepavali|karnataka
2026-11-27|Kanakadasa Jayanthi|karnataka
2026-11-24|Guru Nanak Jayanti|sikh
2026-12-20|Vaikunta Ekadashi|hindu
2026-12-25|Christmas|christian
2027-01-01|New Year's Day|national
2027-01-15|Makar Sankranti / Pongal|hindu
2027-01-26|Republic Day|national
2027-02-08|Ramadan begins|islamic
2027-02-11|Vasant Panchami|hindu
2027-03-06|Maha Shivaratri|hindu
2027-03-10|Eid al-Fitr|islamic
2027-03-10|Khutub-E-Ramzan (Karnataka public holiday)|islamic
2027-03-23|Holi|hindu
2027-03-26|Good Friday|christian
2027-03-28|Easter Sunday|christian
2027-04-07|Ugadi / Gudi Padwa|hindu
2027-04-14|Ambedkar Jayanti|national
2027-04-15|Ram Navami|hindu
2027-04-19|Mahavir Jayanti|jain
2027-04-18|Mahaveer Jayanthi (Karnataka holiday)|jain
2027-05-01|May Day|national
2027-05-09|Akshaya Tritiya|hindu
2027-05-09|Basaveshwara Jayanthi|karnataka
2027-05-17|Eid al-Adha (Bakrid)|islamic
2027-05-20|Buddha Purnima|buddhist
2027-06-06|Islamic New Year|islamic
2027-06-15|Muharram (Ashura)|islamic
2027-06-16|Last Day of Moharam (Karnataka public holiday)|islamic
2027-07-18|Guru Purnima|hindu
2027-08-06|Nag Panchami|hindu
2027-08-13|Varalakshmi Vratam|hindu
2027-08-15|Independence Day|national
2027-08-15|Milad-un-Nabi|islamic
2027-08-17|Raksha Bandhan|hindu
2027-08-25|Krishna Janmashtami|hindu
2027-09-04|Ganesh Chaturthi|hindu
2027-09-04|Varasiddhi Vinayaka Vrata|karnataka
2027-09-29|Mahalaya Amavasye|karnataka
2027-10-02|Gandhi Jayanti|national
2027-10-07|Durga Ashtami|hindu
2027-10-09|Maha Navami / Ayudha Puja|hindu
2027-10-10|Vijaya Dashami (Karnataka holiday)|karnataka
2027-10-15|Valmiki Jayanthi|karnataka
2027-10-27|Dhanteras|hindu
2027-10-28|Naraka Chaturdashi|hindu
2027-10-29|Diwali (Lakshmi Puja)|hindu
2027-10-30|Deepavali (Karnataka public holiday)|karnataka
2027-11-01|Kannada Rajyosthava|karnataka
2027-11-16|Kanakadasa Jayanthi|karnataka
2027-11-14|Guru Nanak Jayanti|sikh
2027-12-09|Vaikunta Ekadashi|hindu
2027-12-25|Christmas|christian
2028-01-01|New Year's Day|national
2028-01-15|Makar Sankranti / Pongal|hindu
2028-01-26|Republic Day|national
2028-01-28|Ramadan begins|islamic
2028-02-01|Vasant Panchami|hindu
2028-02-23|Maha Shivaratri|hindu
2028-02-27|Eid al-Fitr|islamic
2028-03-11|Holi|hindu
2028-03-27|Ugadi / Gudi Padwa|hindu
2028-04-04|Ram Navami|hindu
2028-04-07|Mahavir Jayanti|jain
2028-04-14|Ambedkar Jayanti|national
2028-04-14|Good Friday|christian
2028-04-16|Easter Sunday|christian
2028-04-27|Akshaya Tritiya|hindu
2028-05-01|May Day|national
2028-05-05|Eid al-Adha (Bakrid)|islamic
2028-05-08|Buddha Purnima|buddhist
2028-05-25|Islamic New Year|islamic
2028-06-03|Muharram (Ashura)|islamic
2028-07-06|Guru Purnima|hindu
2028-07-26|Nag Panchami|hindu
2028-08-03|Milad-un-Nabi|islamic
2028-08-04|Varalakshmi Vratam|hindu
2028-08-05|Raksha Bandhan|hindu
2028-08-13|Krishna Janmashtami|hindu
2028-08-15|Independence Day|national
2028-08-23|Ganesh Chaturthi|hindu
2028-09-19|Navaratri begins|hindu
2028-09-26|Durga Ashtami|hindu
2028-09-27|Maha Navami / Ayudha Puja|hindu
2028-09-27|Dussehra / Vijayadashami|hindu
2028-10-02|Gandhi Jayanti|national
2028-10-17|Naraka Chaturdashi|hindu
2028-10-17|Diwali (Lakshmi Puja)|hindu
2028-10-18|Navaratri begins|hindu
2028-11-02|Guru Nanak Jayanti|sikh
2028-11-27|Vaikunta Ekadashi|hindu
2028-12-25|Christmas|christian
2029-01-01|New Year's Day|national
2029-01-14|Makar Sankranti / Pongal|hindu
2029-01-16|Ramadan begins|islamic
2029-01-19|Vasant Panchami|hindu
2029-01-26|Republic Day|national
2029-02-11|Maha Shivaratri|hindu
2029-02-15|Eid al-Fitr|islamic
2029-03-01|Holi|hindu
2029-03-30|Good Friday|christian
2029-04-01|Easter Sunday|christian
2029-04-14|Ugadi / Gudi Padwa|hindu
2029-04-14|Ambedkar Jayanti|national
2029-04-23|Ram Navami|hindu
2029-04-24|Eid al-Adha (Bakrid)|islamic
2029-04-26|Mahavir Jayanti|jain
2029-05-01|May Day|national
2029-05-15|Islamic New Year|islamic
2029-05-16|Akshaya Tritiya|hindu
2029-05-24|Muharram (Ashura)|islamic
2029-05-27|Buddha Purnima|buddhist
2029-07-24|Milad-un-Nabi|islamic
2029-07-25|Guru Purnima|hindu
2029-08-14|Nag Panchami|hindu
2029-08-15|Independence Day|national
2029-08-17|Varalakshmi Vratam|hindu
2029-08-24|Raksha Bandhan|hindu
2029-09-01|Krishna Janmashtami|hindu
2029-09-11|Ganesh Chaturthi|hindu
2029-10-02|Gandhi Jayanti|national
2029-10-08|Navaratri begins|hindu
2029-10-14|Durga Ashtami|hindu
2029-10-15|Maha Navami / Ayudha Puja|hindu
2029-10-16|Dussehra / Vijayadashami|hindu
2029-11-05|Naraka Chaturdashi|hindu
2029-11-05|Diwali (Lakshmi Puja)|hindu
2029-11-06|Navaratri begins|hindu
2029-11-21|Guru Nanak Jayanti|sikh
2029-12-16|Vaikunta Ekadashi|hindu
2029-12-25|Christmas|christian
2030-01-01|New Year's Day|national
2030-01-06|Ramadan begins|islamic
2030-01-14|Makar Sankranti / Pongal|hindu
2030-01-26|Republic Day|national
2030-02-05|Eid al-Fitr|islamic
2030-02-07|Vasant Panchami|hindu
2030-03-02|Maha Shivaratri|hindu
2030-03-20|Holi|hindu
2030-04-03|Ugadi / Gudi Padwa|hindu
2030-04-12|Ram Navami|hindu
2030-04-14|Ambedkar Jayanti|national
2030-04-14|Eid al-Adha (Bakrid)|islamic
2030-04-16|Mahavir Jayanti|jain
2030-04-19|Good Friday|christian
2030-04-21|Easter Sunday|christian
2030-05-01|May Day|national
2030-05-04|Islamic New Year|islamic
2030-05-05|Akshaya Tritiya|hindu
2030-05-13|Muharram (Ashura)|islamic
2030-05-17|Buddha Purnima|buddhist
2030-07-13|Milad-un-Nabi|islamic
2030-07-15|Guru Purnima|hindu
2030-08-04|Nag Panchami|hindu
2030-08-09|Varalakshmi Vratam|hindu
2030-08-13|Raksha Bandhan|hindu
2030-08-15|Independence Day|national
2030-08-21|Krishna Janmashtami|hindu
2030-09-01|Ganesh Chaturthi|hindu
2030-09-28|Navaratri begins|hindu
2030-10-02|Gandhi Jayanti|national
2030-10-04|Durga Ashtami|hindu
2030-10-05|Maha Navami / Ayudha Puja|hindu
2030-10-06|Dussehra / Vijayadashami|hindu
2030-10-24|Dhanteras|hindu
2030-10-25|Naraka Chaturdashi|hindu
2030-10-26|Diwali (Lakshmi Puja)|hindu
2030-11-10|Guru Nanak Jayanti|sikh
2030-12-05|Vaikunta Ekadashi|hindu
2030-12-25|Christmas|christian
2030-12-26|Ramadan begins|islamic
`.trim().split('\n').forEach(row=>{
 const [date,name,kind]=row.split('|'),year=date.slice(0,4);
 (CALENDAR_EVENTS_BY_YEAR[year]??=[]).push({date,name,kind});
});
Object.values(CALENDAR_EVENTS_BY_YEAR).forEach(events=>events.sort((a,b)=>a.date.localeCompare(b.date)||a.name.localeCompare(b.name)));
