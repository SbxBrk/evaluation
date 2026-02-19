
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1[8] = 4;
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    C1[8] /= v3.at();
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f5(a6, a7) {
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2();
FuzzerInjectionPoint(12);
    return a6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(15);
    Math.expm1(C1);
FuzzerInjectionPoint(16);
    return C1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const t17 = f9();
FuzzerInjectionPoint(19);
t17.toString = f5;
FuzzerInjectionPoint(20);
f9(f9(), f5, f9);