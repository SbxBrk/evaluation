
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 50; v1++) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    gc();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);