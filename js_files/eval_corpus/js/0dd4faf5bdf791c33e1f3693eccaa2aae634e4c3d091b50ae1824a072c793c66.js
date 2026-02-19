
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ["return","return"];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = f2.constructor;
FuzzerInjectionPoint(6);
try { v3(v1); } catch (e) {}
FuzzerInjectionPoint(7);