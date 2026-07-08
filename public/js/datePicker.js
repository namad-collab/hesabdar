export function initDatePicker(selector) {

    $(selector).persianDatepicker({

        format: "YYYY/MM/DD",

        autoClose: true,

        initialValue: false,

        observer: true,

        calendar: {

            persian: {

                locale: "fa"

            }

        }

    });

}