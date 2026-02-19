
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = Math.round(Math);
FuzzerInjectionPoint(4);
        function F5(a7, a8) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v9 = new F5(v4);
FuzzerInjectionPoint(8);
        return v9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(f0);
FuzzerInjectionPoint(18);