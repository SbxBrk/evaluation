
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f2().unescape(f2);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0();
FuzzerInjectionPoint(13);