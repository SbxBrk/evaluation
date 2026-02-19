
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    const v11 = {

        p(a8, a9, a10) {
FuzzerInjectionPoint(4);
            return Int16Array;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = f2().p(Int8Array, Int8Array);
FuzzerInjectionPoint(10);
const v15 = new Int8Array(473);
FuzzerInjectionPoint(11);
function f16() {
FuzzerInjectionPoint(12);
    return Int16Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
Object.defineProperty(f16, Symbol.species, { enumerable: true, value: v13 });
FuzzerInjectionPoint(15);
v15.constructor = f16;
FuzzerInjectionPoint(16);
v15.slice();