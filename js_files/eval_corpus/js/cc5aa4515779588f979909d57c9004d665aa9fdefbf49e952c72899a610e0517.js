
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0,f0,f0,f0,f0];
FuzzerInjectionPoint(5);
v1[68] = f0;
FuzzerInjectionPoint(6);
({}).constructor.preventExtensions(v1).splice(v1);
FuzzerInjectionPoint(7);