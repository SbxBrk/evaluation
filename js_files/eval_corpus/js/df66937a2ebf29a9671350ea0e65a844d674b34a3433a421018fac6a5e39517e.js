
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v4 = {

        type: "31858",

        ..."31858",

        c: 1029514328,

        b: 9.409962768395228,

        g: 9.409962768395228,

    };

    return v4;

}

f0();

class C9 extends f0 {

    g;

    constructor(a11, a12, a13) {

        super();

        function f14(a15, a16) {

            function f18(a19) {

                const t17 = {};

                t17.b = a15;

                const v21 = {};

                v21.b = a15;

                v21.f = a19;

                const v22 = {};

                v22.b = a15;

                v22.f = a19;

                v22.d = -536870912;

                const v23 = {};

                v23.b = a15;

                v23.f = a19;

                v22[2] &= -12;

                v23[2771] ||= -536870912;

                this[3] -= -12;

                v23 !== v22;

                for (let v25 = 0; v25 < 5; v25++) {

                    a13[v25] = v25;

                }

                v23.a = a11;

            }

            this.onmessage = f18;

            a15--;

        }

        const v30 = [];

        new Worker(f14, { arguments: v30, type: "function" });

    }

}

new C9();

function f34(a35, a36, a37) {

    return {};

}

f34();

f34();

Symbol();

const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));