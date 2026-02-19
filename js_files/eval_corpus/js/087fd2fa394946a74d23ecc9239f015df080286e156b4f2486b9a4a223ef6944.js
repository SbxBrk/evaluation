
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v3 = new t0();

function f6() {

    try {

        v3.throw_no_fallback();

    } catch(e8) {

    }

}

Float64Array.toString = f6;

class C9 {

}

Object.defineProperty(C9, "constructor", { writable: true, configurable: true, enumerable: true, value: Date });

const t12 = C9.constructor;

new t12(C9, Float64Array);