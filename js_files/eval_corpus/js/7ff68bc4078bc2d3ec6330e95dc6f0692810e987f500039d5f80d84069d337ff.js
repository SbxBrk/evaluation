
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer(255, ArrayBuffer);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    v2.transfer();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.toString = f3;
FuzzerInjectionPoint(6);
try { v2.slice(255, v2); } catch (e) {}
FuzzerInjectionPoint(7);