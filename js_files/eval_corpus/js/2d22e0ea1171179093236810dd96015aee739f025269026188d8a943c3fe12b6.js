
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    function f3(a4) {
FuzzerInjectionPoint(6);
        function f5() {
FuzzerInjectionPoint(7);
            return f5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        ~f3;
FuzzerInjectionPoint(10);
        F0 > a4;
FuzzerInjectionPoint(11);
        f5.toString().constructor;
FuzzerInjectionPoint(12);
        return f2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f3(f2);
FuzzerInjectionPoint(15);
    return delete this.d;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);