
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C6 {

    #o(a8, a9, a10, a11) {

        a8[this] &&= 0n;

        return "a";

    }

    #a = 7n;

    #toString(a13, a14) {

        this.__proto__;

        try {

            this.#a;

        } catch(e17) {

        }

        return 0n;

    }

    [0n] = "-2147483648";

    ["-2147483648"];

}

try { C6.toString(); } catch (e) {}

const v19 = new C6();

new C6();

const v21 = new C6();

v21[0];

64 - 64;

2.220446049250313e-16 % 2.220446049250313e-16;

try {

const t0 = "-2147483648";

t0(v19);

} catch (e) {}

const v30 = %WasmArray();

const v32 = new Float64Array(64);

v32[34];

const v36 = new Int32Array(128);

v36[79];

14 - 14;

new Uint16Array(14);

function f42() {

    function f44(a45) {

        [820632.8532867031,1000000.0,1.0,-237.47042234936953,3.768514880952729,-985019.8454779149,NaN,954.7913925474938,2.220446049250313e-16];

        [-5.821972869190706e+307,5.0,-1.0,0.7937259676520841,-1e-15,2.220446049250313e-16,-1000000.0];

        [0.0,-4.0,-1.0,-1000000000.0,-2.220446049250313e-16,-1.0,-1.0,-587.4709406331524];

    }

    this.onmessage = f44;

    const v49 = %WasmArray();

}

const v52 = [];

v52.length = v52;

new Worker(f42, { arguments: v52, type: "function" });

function f55() {

    f55 += Int8Array;

    gc.arguments = gc;

    return gc();

}

const v59 = f55(f55, f55, f55);

v59 ?? v59;