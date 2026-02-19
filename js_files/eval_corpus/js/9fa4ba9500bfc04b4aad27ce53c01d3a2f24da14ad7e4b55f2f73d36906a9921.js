
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a4();
FuzzerInjectionPoint(3);
    function f7(a8, a9) {
FuzzerInjectionPoint(4);
        function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        F10(-13n, Set, a4);
FuzzerInjectionPoint(8);
        return Set;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2(Set, Set, -13n);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);