
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { ..."delete" };
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = f3 ?? a5;
FuzzerInjectionPoint(4);
    v7.a = v7;
FuzzerInjectionPoint(5);
    const t4 = ({}).constructor;
FuzzerInjectionPoint(6);
    const v10 = t4(a6);
FuzzerInjectionPoint(7);
    v1[0].lastIndexOf();
FuzzerInjectionPoint(8);
    4.0 >= 4.0;
FuzzerInjectionPoint(9);
    4.2903998904153213e+307 === 4.2903998904153213e+307;
FuzzerInjectionPoint(10);
    v10.h = v10;
FuzzerInjectionPoint(11);
    return "delete";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(1073741824, f3(), f3);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);