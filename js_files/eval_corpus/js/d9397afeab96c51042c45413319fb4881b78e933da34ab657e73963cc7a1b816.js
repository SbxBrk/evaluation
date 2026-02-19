
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [f1];
FuzzerInjectionPoint(5);
({}).constructor.preventExtensions(v2);
FuzzerInjectionPoint(6);
v2.length = 129;
FuzzerInjectionPoint(7);