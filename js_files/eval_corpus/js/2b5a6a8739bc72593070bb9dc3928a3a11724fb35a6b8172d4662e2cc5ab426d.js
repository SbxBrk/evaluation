
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    let v6 = 10;
FuzzerInjectionPoint(5);
    v6--;
FuzzerInjectionPoint(6);
    let v8 = v6 / v6;
FuzzerInjectionPoint(7);
    v8--;
FuzzerInjectionPoint(8);
    const v10 = -v8;
FuzzerInjectionPoint(9);
    Int32Array % C0;
FuzzerInjectionPoint(10);
    return v10 * v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f2();
FuzzerInjectionPoint(13);
const v14 = f2(v13, v13, f2);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(C0, v14, v14);