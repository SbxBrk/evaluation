
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
Uint8Array.unit = Uint8Array;
FuzzerInjectionPoint(6);
try { (1).toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(7);