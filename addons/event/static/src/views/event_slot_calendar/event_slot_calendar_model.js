import { CalendarModel } from "@web/views/calendar/calendar_model";
import { serializeDate } from "@web/core/l10n/dates";

/**
 * Slots are created differently depending on the screen size.
 * Desktop: Using the multi create feature.
 * Mobile: Using the calendar quick create dialog.
 */
export class EventSlotCalendarModel extends CalendarModel {

    /**
     * @override
     * Set slot date and hours from selected datetimes.
     */
    buildRawRecord(partialRecord, options = {}) {
        const rawRecord = super.buildRawRecord(partialRecord, options);
        rawRecord["date"] = serializeDate(partialRecord.start);
        rawRecord["start_hour"] = partialRecord.start.hour + partialRecord.start.minute / 60;
        // There could be no 'end' when opening the mobile quick create dialog.
        if (partialRecord.end) {
            rawRecord["end_hour"] = partialRecord.end.hour + partialRecord.end.minute / 60;
        }
        return rawRecord;
    }

    /**
     * @override
     * Save selected date in context defaults for mobile quick create form dialog.
     *
     * Only needed for mobile quick create as the desktop multi create feature
     * is directly saving the raw records with the 'date' returned from 'buildRawRecord'.
     */
    makeContextDefaults(rawRecord) {
        const context = super.makeContextDefaults(rawRecord);
        context["default_date"] = rawRecord["date"];
        return context;
    }

    /**
     * @override
     * Instead of the local tz, express the times in the related event tz or fallback on utc.
     */
    normalizeRecord(rawRecord) {
        const normalizedRecord = super.normalizeRecord(rawRecord);
        const tz = rawRecord.date_tz || 'utc';
        normalizedRecord.start = normalizedRecord.start.setZone(tz);
        normalizedRecord.end = normalizedRecord.end.setZone(tz);
        return normalizedRecord;
    }

}
