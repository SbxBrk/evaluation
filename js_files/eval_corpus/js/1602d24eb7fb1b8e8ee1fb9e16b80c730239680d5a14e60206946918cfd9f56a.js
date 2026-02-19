
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v8 = Math.acos(512 << C0);
FuzzerInjectionPoint(5);
    return v8 - v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f2(f2, 512, C0);
FuzzerInjectionPoint(8);
const v11 = f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(f2, v10, v11);