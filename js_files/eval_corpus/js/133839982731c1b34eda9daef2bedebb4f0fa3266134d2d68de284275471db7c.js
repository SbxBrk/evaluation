
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        class C5 extends Set {

        }
FuzzerInjectionPoint(5);
        new C5();
FuzzerInjectionPoint(6);
        function F7(a9, a10) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            C5.__proto__ = a10?.apply;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v12 = new F7("a", a2);
FuzzerInjectionPoint(11);
        return v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    return f3();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(f1(f1));