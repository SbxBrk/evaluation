
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Int16Array(2891);
FuzzerInjectionPoint(3);
    for (const v4 in v3) {
FuzzerInjectionPoint(4);
        eval();
FuzzerInjectionPoint(5);
        function f7(a8) {
FuzzerInjectionPoint(6);
            return Int16Array;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);