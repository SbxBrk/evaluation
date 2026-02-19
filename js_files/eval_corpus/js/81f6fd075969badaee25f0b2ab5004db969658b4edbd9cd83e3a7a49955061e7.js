
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Date();

function f5(a6) {

    const v19 = {

        d: v4,

        1: "536870912",

        get c() {

            const v9 = Symbol.iterator;

            const v18 = {

                [v9]() {

                    let v11 = 10;

                    const v17 = {

                        next() {

                            v11--;

                            const v15 = v11 == 0;

                            return { done: v15, value: v11 };

                        },

                    };

                    return v17;

                },

            };

            return v18;

        },

    };

    return v19;

}

f5("536870912");

f5("gan");

f5("536870912");

[1886204334,1122056680,16,536870889,-1958125868,1866018050,2147483649];

Uint8Array.g = Uint8Array;

new Uint8Array(512);

new Uint16Array(127);

const v34 = `

    function f35(a36, a37, a38) {

        for (let [i46, i47] = (() => {

                const v39 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));

                constructor().Intl.DurationFormat;

                return [0, 10];

            })();

            i47;

            (() => {

                const v51 = this.console;

                const v52 = %WasmArray();

                v51.profile();

                i47--;

            })()) {

        }

    }

    new Worker(f35, { type: "function" });

`;

const v62 = eval(v34);

const v71 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x00, 0x00, 0x60, 0x05, 0x7D, 0x7F, 0x7F, 0x7C,

    0x7F, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01, 0x00, 0x05,

    0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

    0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x0A, 0x01, 0x08,

    0x00, 0x20, 0x04, 0x04, 0x00, 0x05, 0x0B, 0x0B,

])));

v62.getMessage();