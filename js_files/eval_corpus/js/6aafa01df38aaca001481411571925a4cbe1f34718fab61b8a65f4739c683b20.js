
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    const v7 = [-1000000.0];
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        const v13 = -58277 / (a11 & a11);
FuzzerInjectionPoint(7);
        const v14 = { h: v7 };
FuzzerInjectionPoint(8);
        return v13;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8(f8, C5, Math);
FuzzerInjectionPoint(11);
    return f8();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = f1(f1, f1, -58277);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v17, -58277, f1);