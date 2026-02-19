
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            return f4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Math.asin(f5);
FuzzerInjectionPoint(8);
        return a2;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
    f4();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);