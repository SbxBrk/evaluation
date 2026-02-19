
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return "9007199254740991";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new Proxy(f1, {});
FuzzerInjectionPoint(5);
v5["9007199254740991"];
FuzzerInjectionPoint(6);