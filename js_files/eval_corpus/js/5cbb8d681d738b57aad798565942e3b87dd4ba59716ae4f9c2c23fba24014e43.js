
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v4 = {};
FuzzerInjectionPoint(3);
v4.defineProperty = 305842441;
FuzzerInjectionPoint(4);
const v6 = new Proxy(v3, v4);
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    ({}).constructor.freeze(a10);
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f7(Uint8ClampedArray, Uint8ClampedArray, v6); } catch (e) {}
FuzzerInjectionPoint(10);
v3.includes(-2147483649, -2147483649);
FuzzerInjectionPoint(11);