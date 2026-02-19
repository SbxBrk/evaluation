
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

new F0();

class C8 {

}

function f9(a10, a11) {

    a11++;

}

let v13 = 255;

v13++;

Uint8Array >>= -2738;

const v17 = /abc?/musg;

Object.defineProperty(v17, "constructor", { enumerable: true, value: f9 });

function f18(a19, a20) {

    const v21 = { 105: a19 };

    function f22(a23) {

    }

    const v26 = [v21];

    new Worker(f22, { arguments: v26, type: "function" });

}

function f31(a32, a33) {

}

[2.349828169499941e+307,-1000000000000.0];

f18(v17);

f18();