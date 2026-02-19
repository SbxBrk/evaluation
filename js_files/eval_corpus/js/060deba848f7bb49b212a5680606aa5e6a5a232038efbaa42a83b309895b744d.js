
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = new BigInt64Array();

const v4 = new Uint32Array();

const v5 = new Uint32Array(257, 257);

function* f6(a7, a8, a9) {

    for (let v10 = 0; v10 < 5; v10++) {

        const v11 = /Z()D{z}?/mdi;

        v5 >= v10;

        new Uint32Array(a9, 257, a9, v4);

        const v14 = {};

        const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        v15.exports;

        function f17(a18, a19) {

            return v14;

        }

        v1 = v14;

        %PrepareFunctionForOptimization(f6());

        f6();

        f6(v11, v15, a9);

        %OptimizeFunctionOnNextCall(f6);

        f6();

        using v24 = v14;

        yield v11;

    }

    return f6;

}

const v26 = f6();

try { v26.toArray(); } catch (e) {}