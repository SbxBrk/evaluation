
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
            for (let i9 = 0, i10 = 10; (i9 % i10) / i9;) {
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3(F0, F0, v2);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F0();
FuzzerInjectionPoint(14);