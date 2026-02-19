
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int8Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
const v9 = constructor().load;
FuzzerInjectionPoint(6);
try { v9(Int8Array); } catch (e) {}
FuzzerInjectionPoint(7);