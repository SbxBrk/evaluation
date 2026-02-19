
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.6755201468372023,-2.220446049250313e-16,-2.220446049250313e-16,1000000.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f3(v0, 3206);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
d8.test.verifySourcePositions(f2);
FuzzerInjectionPoint(9);