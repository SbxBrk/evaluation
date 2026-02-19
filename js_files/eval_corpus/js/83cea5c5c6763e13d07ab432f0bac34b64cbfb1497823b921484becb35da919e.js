
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = /W/dsgi;
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        const v8 = {};
FuzzerInjectionPoint(5);
        function F9(a11, a12, a13) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            a12.g = this;
FuzzerInjectionPoint(8);
            a12.g = v8;
FuzzerInjectionPoint(9);
            a12.g = a12;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v14 = new F9(v8, v4);
FuzzerInjectionPoint(12);
        const t11 = v14.constructor;
FuzzerInjectionPoint(13);
        new t11(v8, v8);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f5();
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);