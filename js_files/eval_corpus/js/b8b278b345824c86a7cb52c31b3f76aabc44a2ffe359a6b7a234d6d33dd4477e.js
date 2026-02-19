
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1506);
FuzzerInjectionPoint(2);
const v3 = [Uint16Array];
FuzzerInjectionPoint(3);
v3.unshift(v2);
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f5.constructor;
FuzzerInjectionPoint(8);
try { v7(v3); } catch (e) {}
FuzzerInjectionPoint(9);