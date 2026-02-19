
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -8n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int8Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
const v5 = new Int8Array();
FuzzerInjectionPoint(6);
try { v5.copyWithin(Int8Array); } catch (e) {}
FuzzerInjectionPoint(7);