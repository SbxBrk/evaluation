
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = Array(Uint8ClampedArray);
FuzzerInjectionPoint(5);
v4[18] = f0;
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    v4[1] = v4;
FuzzerInjectionPoint(8);
    return Uint8ClampedArray;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v4, 109, { configurable: true, get: f5 });
FuzzerInjectionPoint(11);
v4.indexOf();
FuzzerInjectionPoint(12);