
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(v3);
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    return a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    function f8(a9, a10) {
FuzzerInjectionPoint(8);
        return v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(f5, Symbol.species, { get: f7 });
FuzzerInjectionPoint(13);
v4.constructor = f5;
FuzzerInjectionPoint(14);
v4.slice();
FuzzerInjectionPoint(15);