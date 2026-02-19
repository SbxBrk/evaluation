
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1470628954];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return delete arguments[4];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3(f3, 536870887, 512, v0, 536870887);
FuzzerInjectionPoint(6);