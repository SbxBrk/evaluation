
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    ("-9").substr();
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        return "-9";
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C8 extends f7 {

    }
FuzzerInjectionPoint(8);
    const v9 = new C8();
FuzzerInjectionPoint(9);
    const v10 = v9.constructor;
FuzzerInjectionPoint(10);
    new v10("p", v10);
FuzzerInjectionPoint(11);
    return a3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();