
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function F1() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C3 extends F1 {

    }
FuzzerInjectionPoint(7);
    function f4(a5, a6) {
FuzzerInjectionPoint(8);
        function f7() {
FuzzerInjectionPoint(9);
            arguments[arguments];
FuzzerInjectionPoint(10);
            return arguments;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f7(C3);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f4();
FuzzerInjectionPoint(15);
    return f4();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();