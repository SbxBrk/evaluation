
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0.length;
FuzzerInjectionPoint(5);
const v4 = new Uint8ClampedArray();
FuzzerInjectionPoint(6);
v4.constructor = v3;
FuzzerInjectionPoint(7);
try { v4.slice(v3, v3); } catch (e) {}
FuzzerInjectionPoint(8);