
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4294967296,14,-4294967295,-4294967296,9,9,-65537,0,129];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(Float64Array, "minimumIntegerDigits", { configurable: true, enumerable: true, value: Int8Array });
FuzzerInjectionPoint(6);
try { v1.toLocaleString(f2, Float64Array); } catch (e) {}
FuzzerInjectionPoint(7);