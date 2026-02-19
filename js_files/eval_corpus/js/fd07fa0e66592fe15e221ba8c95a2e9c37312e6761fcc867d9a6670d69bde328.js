
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f11() {
FuzzerInjectionPoint(2);
    let v12 = -6;
FuzzerInjectionPoint(3);
    return v12 **= 1024;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);