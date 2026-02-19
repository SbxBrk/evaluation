
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8.793777078297902e+307,-6.720976730102144];

function f2() {

    return v0;

}

function F3(a5, a6, a7) {

    if (!new.target) { throw 'must be called with new'; }

    const v8 = a7.constructor;

    try { new v8(f2, a7, a7); } catch (e) {}

    const v10 = /E(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\10/dgiy;

    function F11(a13, a14, a15) {

        if (!new.target) { throw 'must be called with new'; }

    }

    ("valueOf").replace(v10, F11);

}

const v18 = new F3(f2, v0, v0);

new F3(Set, v0, v18);