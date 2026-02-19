
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function F2(a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

    const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

        0x01, 0x60, 0x05, 0x7D, 0x7F, 0x7F, 0x7C, 0x7F, 0x00, 0x03,

        0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06,

        0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00,

        0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

    ])));

    v12.exports.w0();

}

new F2();

for (let i18 = 0, i19 = 10;

    (() => {

        function f20(a21) {

            const v22 = {};

            function f23() {

            }

            function f24(a25) {

            }

            function f26(a27, a28) {

            }

            new Promise();

            Object.defineProperty(v22, 65536, { enumerable: true, get: f23, set: f24 });

            return Promise;

        }

        return i19;

    })();

    (() => {

        const v34 = this.console;

        const v35 = %WasmArray();

        v34.profile();

        i19--;

    })()) {

}

new F2();

function f43(a44) {

    const v63 = {

        next() {

            const v46 = {};

        },

        set a(a48) {

        },

        toString(a50, a51) {

        },

        next() {

        },

        n(a54) {

            function f55(a56, a57, a58) {

                function f59() {

                    for (let v60 = 0; v60 < 5; v60++) {

                    }

                }

            }

        },

        [2496](a62) {

        },

    };

    function f64() {

    }

    function f65(a66) {

    }

    const v76 = {

        toString(a68, a69, a70, a71) {

        },

        [C0](a73, a74, a75) {

        },

    };

    class C77 {

        static {

            function f79() {

            }

            function f80(a81) {

            }

            const v82 = {};

        }

    }

    return v63;

}

new Uint16Array(1073741824);