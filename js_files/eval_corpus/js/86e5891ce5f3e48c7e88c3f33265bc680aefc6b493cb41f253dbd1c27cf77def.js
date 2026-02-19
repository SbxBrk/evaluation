
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3.g = BigInt64Array;
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const t4 = Math.constructor;
FuzzerInjectionPoint(6);
const v7 = t4("flags");
FuzzerInjectionPoint(7);
v7[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
try { v7.lastIndexOf(); } catch (e) {}
FuzzerInjectionPoint(9);