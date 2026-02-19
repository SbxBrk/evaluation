
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1 = 21323;
FuzzerInjectionPoint(4);
const v2 = v1--;
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const v6 = !a4;
FuzzerInjectionPoint(7);
    C0.toString(a5, v2, v6);
FuzzerInjectionPoint(8);
    return v1 & v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    const v13 = [-559291.8639241392,5.0,-1000000.0];
FuzzerInjectionPoint(12);
    v13.reduceRight(f3, v2);
FuzzerInjectionPoint(13);
    return v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f9(v1, f9, f9);
FuzzerInjectionPoint(16);
f9();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(18);
f9();