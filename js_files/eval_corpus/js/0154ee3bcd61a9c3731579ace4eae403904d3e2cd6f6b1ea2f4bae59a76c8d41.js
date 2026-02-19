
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
const v3 = ({}).constructor;
FuzzerInjectionPoint(6);
v3.keys(v3);
FuzzerInjectionPoint(7);
v3.preventExtensions(v1).flat();
FuzzerInjectionPoint(8);