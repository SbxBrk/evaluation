
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-884120.9363189538,-1e-15,-543.3820721483287];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = ({}).constructor.is(v0);
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
        return f8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
        return f9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f10(a11) {
FuzzerInjectionPoint(11);
        return v0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(f8, Symbol, { get: f9, set: f10 });
FuzzerInjectionPoint(14);
    return v7 && v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v14 = f1();
FuzzerInjectionPoint(17);
f1(v14, v14, v0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);