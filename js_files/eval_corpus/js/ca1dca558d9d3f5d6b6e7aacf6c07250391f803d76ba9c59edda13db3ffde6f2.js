
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [123185265,-40519,1000,2147483649,-906,4,-5737,9007199254740990,1260925036,2147483647];

function F1(a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    function f5() {

        const v6 = {};

        return /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

    }

    const v8 = this.constructor;

    try { new v8(); } catch (e) {}

    f5();

    const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    const v12 = /.Rr\p{Nd}/dvs;

    const v27 = {

        toString(a14, a15, a16, a17) {

            function f18(a19, a20, a21, a22) {

                const v23 = { ...this };

                v23.testRunner.quit();

                return v23;

            }

            return f18();

        },

    };

    const v28 = %WasmArray();

    v27.toString(v0, v27, v12);

}

new F1(F1, v0);