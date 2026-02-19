
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7, a8) {

            const v9 = /Y\P{Decimal_Number}A(?:a?)*\cj\cJ\ci\cI\ck\cK/mdvg;

            function f10() {

                return v9;

            }

            function f12() {

                return -1389372866;

            }

            const v13 = [-30776,-2147483647,-9007199254740990,1762620933];

            function f14(a15, a16) {

                try {

                    v13[f12] = -1389372866;

                    a16 ??= f14;

                    const v25 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

                        0x01, 0x60, 0x07, 0x7C, 0x7C, 0x7F, 0x7C, 0x7F, 0x7C, 0x7D,

                        0x01, 0x7E, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

                        0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

                        0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02,

                        0x00, 0x0B,

                    ])));

                } catch(e26) {

                }

                ~a16;

            }

            a8 ^ a8;

        }

    }

    ("p").search(f4);

}

const v34 = new Worker(f0, { type: "function" });

v34.getMessage();