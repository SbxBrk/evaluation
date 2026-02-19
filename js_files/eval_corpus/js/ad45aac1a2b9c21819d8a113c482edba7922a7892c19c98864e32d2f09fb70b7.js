
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 0.9952920356162913;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Math.valueOf = f1;
FuzzerInjectionPoint(5);
Math.asin(Math);
FuzzerInjectionPoint(6);