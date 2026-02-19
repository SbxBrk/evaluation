
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    o(a5, a6) {

        let v9 = -128;

        function f11(a12, a13, a14) {

            const v15 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

            const v16 = [-1000000.0];

            function f17(a18, a19, a20) {

                const v21 = a18 & a18;

                const v22 = a19 / a19;

                const v23 = a18.caller;

                a18.g = a18;

                const v25 = new Int32Array(v21, a14, v23);

                function f26(a27, a28, a29) {

                    const v30 = { ...v25 };

                    return f11;

                }

                f26();

                %OptimizeFunctionOnNextCall(f26);

                const v32 = {};

                return v22;

            }

            try { f17(); } catch (e) {}

            f17(v15, v16);

            return f11;

        }

        const v35 = ++v9;

        --a5;

        Math.atan2(v9, a5);

        !a6 << v35;

        return -1.7976931348623157e+308;

    }

    [-9.521207875040702] = -5.0;

    [-5.0];

    #d = -1.7976931348623157e+308;

}

const v40 = new C3();

const v41 = new C3();

const v44 = new BigUint64Array(459);

Math.tanh(1000000.0);

const v48 = new C3();

const v52 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x01, 0x60, 0x0A, 0x7D, 0x7C, 0x7D, 0x7F, 0x7C, 0x7D, 0x7D,

    0x7D, 0x7C, 0x7E, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01,

    0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));

while (0) {

}

class C59 extends C3 {

    static 18 = v41;

    #d = Math;

    static [459];

    #b;

    #g;

    constructor(a61, a62, a63) {

        super();

        super[a63] = a63;

        function f64() {

            const v66 = %WasmArray();

            try { v66(v66, this, arguments, -5.0, a62); } catch (e) {}

            v48[0] = a61;

            const v69 = Symbol.dispose;

            const v74 = {

                [v44]: f64,

                f: a62,

                ...arguments,

                [v69](a71, a72) {

                },

                value: v66,

                [v69]() {

                    return -9223372036854775807n;

                },

            };

            using v75 = v74;

            return arguments;

        }

        f64(v40, -9.521207875040702, a61);

    }

}

function f77(a78) {

    try {

        new C59(a78, v44, v52);

    } catch(e80) {

    }

    const v84 = BigUint64Array | 4;

    Math.asinh(4);

    773675.7320523297 ^ a78;

    v84 % a78;

}

class C88 {

    n(a90) {

    }

    static m(a92, a93) {

        const v94 = {};

    }

}

new C59(v41, -5.0, -9.521207875040702);

new C59(C3, -5.0, -5.0);

new C59(v40, -1.7976931348623157e+308, -9.521207875040702);

new Int8Array(10);

new BigInt64Array(129);

function f105(a106, a107, a108) {

    undefined % undefined;

    return a108;

}

f105(f105, f105, f105);

new Int16Array(13);

const v115 = ("pop").__proto__;

v115.lastIndexOf(v115);