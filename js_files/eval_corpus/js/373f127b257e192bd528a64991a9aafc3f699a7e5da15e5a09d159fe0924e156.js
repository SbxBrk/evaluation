
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2.getOwnPropertyDescriptor = v2;
FuzzerInjectionPoint(4);
const v4 = new Proxy(v1, v2);
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    return ({}).constructor.freeze(a8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f5(Uint8ClampedArray, Uint8ClampedArray, v4); } catch (e) {}
FuzzerInjectionPoint(9);