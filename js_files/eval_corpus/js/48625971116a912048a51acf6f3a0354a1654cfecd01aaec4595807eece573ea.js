
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        class C5 extends Set {

        }
FuzzerInjectionPoint(7);
        new C5();
FuzzerInjectionPoint(8);
        function F7(a9, a10) {
FuzzerInjectionPoint(9);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            C5.__proto__ = C0;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        new F7(F7, f1);
FuzzerInjectionPoint(13);
        return f1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
    return f3();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();