
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v2 = new F0();

v2 + v2;

Uint8ClampedArray.BYTES_PER_ELEMENT = Uint8ClampedArray;

new Uint8ClampedArray();

new Int32Array();

function f14(a15, a16) {

    function f18(a19) {

    }

    f18 **= f18;

}

const v24 = {

    [Uint8ClampedArray]: F0,

    c: -736870745,

    ...F0,

    a: f14,

    149: "function",

    type: "function",

};

v24[149];

const v26 = new Worker(f14, v24);

10 | 10;

new BigInt64Array(v26, -536870912, -536870912);

new BigInt64Array(10);

const v32 = [1429948797,-12965583,-1765297828,-1105113881,127];

let v33;

try { v33 = v32.sort(6); } catch (e) {}

v33 ?? v33;

function f35(a36, a37) {

    return v32;

}

function f38() {

    const v39 = ~f35;

    v39 + v39;

    const v41 = v32.push(v39);

    v41 >>> v41;

    v41[3056053511] &= v39;

    return f35;

}

f38();

f38();

%OptimizeMaglevOnNextCall(f38);

f38();