
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
Object.defineProperty(v3, "defineProperty", { configurable: true, enumerable: true, value: BigUint64Array });
FuzzerInjectionPoint(4);
const v5 = new Proxy(v2, v3);
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    return ({}).constructor.freeze(a9);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f6(Uint8ClampedArray, Uint8ClampedArray, v5); } catch (e) {}
FuzzerInjectionPoint(9);