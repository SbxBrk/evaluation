
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const t3 = 13;
FuzzerInjectionPoint(5);
    t3.b = (4.0 / (4096 & (a3 >>= C0))) << a3;
FuzzerInjectionPoint(6);
    return 13;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f2();
FuzzerInjectionPoint(9);
f2(v11, v11, v11);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();