
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.0];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    const v4 = [-15,-9007199254740990,-22017,4,-7206,-9];
FuzzerInjectionPoint(4);
    v4[7] = -1.0;
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        a7.g = a7;
FuzzerInjectionPoint(7);
        v4.push();
FuzzerInjectionPoint(8);
        return f5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const t9 = f5(f2, f2);
FuzzerInjectionPoint(11);
    t9(v1, v4);
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(f2);
FuzzerInjectionPoint(18);