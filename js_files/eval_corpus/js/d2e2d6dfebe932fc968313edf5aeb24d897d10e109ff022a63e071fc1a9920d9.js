
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2[Symbol.species] = f2;
FuzzerInjectionPoint(6);
v1.constructor = f2;
FuzzerInjectionPoint(7);
try { v1.slice(); } catch (e) {}
FuzzerInjectionPoint(8);