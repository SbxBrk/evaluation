
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0];
FuzzerInjectionPoint(5);
const v2 = {};
FuzzerInjectionPoint(6);
const v3 = v2.constructor;
FuzzerInjectionPoint(7);
const v4 = v3.preventExtensions(v1);
FuzzerInjectionPoint(8);
v4.pop(v3, v4, v2, v4);
FuzzerInjectionPoint(9);