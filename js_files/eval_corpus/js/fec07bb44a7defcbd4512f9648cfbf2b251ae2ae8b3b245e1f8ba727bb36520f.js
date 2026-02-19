
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 100; v2++) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    with (Symbol) {
FuzzerInjectionPoint(5);
        typeof C3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}