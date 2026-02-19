
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return Uint8ClampedArray;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint8ClampedArray.toString = f1;
FuzzerInjectionPoint(5);
const v4 = new Date();
FuzzerInjectionPoint(6);
try { v4.setHours(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(7);