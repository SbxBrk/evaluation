
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return a3.split("2", "2");
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2("o");
FuzzerInjectionPoint(5);
f2("2");
FuzzerInjectionPoint(6);