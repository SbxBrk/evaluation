
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return false;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1.caseFirst = false;
FuzzerInjectionPoint(5);
("R1").localeCompare("symbol", "symbol", f1);
FuzzerInjectionPoint(6);