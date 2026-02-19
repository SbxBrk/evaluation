
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(761);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(3);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(4);
function f8(a9, a10) {
FuzzerInjectionPoint(5);
    return SharedArrayBuffer;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    function f12(a13) {
FuzzerInjectionPoint(9);
        return v2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f14(a15) {
FuzzerInjectionPoint(14);
    return a15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(f8, Symbol.species, { configurable: true, enumerable: true, get: f11, set: f14 });
FuzzerInjectionPoint(17);
v7.constructor = f8;
FuzzerInjectionPoint(18);
v7.slice();
FuzzerInjectionPoint(19);