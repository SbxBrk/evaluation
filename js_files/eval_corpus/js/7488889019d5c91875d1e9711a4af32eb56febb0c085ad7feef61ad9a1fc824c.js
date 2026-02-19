
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return Int32Array.map();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
WeakSet[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
try { ("flags").substring(WeakSet); } catch (e) {}
FuzzerInjectionPoint(6);