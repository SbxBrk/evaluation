
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString(a2);
FuzzerInjectionPoint(3);
    return "eTr";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1());
FuzzerInjectionPoint(6);