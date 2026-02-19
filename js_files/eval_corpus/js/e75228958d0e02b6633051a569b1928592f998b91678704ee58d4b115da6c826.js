
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return Uint16Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
BigUint64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
try { Reflect.set(BigUint64Array, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(6);