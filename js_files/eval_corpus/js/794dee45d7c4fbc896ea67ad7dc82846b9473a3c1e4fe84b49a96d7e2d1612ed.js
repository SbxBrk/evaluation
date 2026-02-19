
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

}

function f3(a4, a5) {

    f0.b;

    const v7 = [-865879.4747004735];

    function f8() {

        const v13 = {

            a: -4294967295,

            ...v7,

            get f() {

            },

            set b(a12) {

                super[a12] = this;

            },

        };

    }

    %OptimizeMaglevOnNextCall(f8);

    const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

}

new Worker(f3, { type: "function" });