
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Array[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(5);
const v9 = new Date();
FuzzerInjectionPoint(6);
try { v9.setHours(257, 257, Array); } catch (e) {}
FuzzerInjectionPoint(7);