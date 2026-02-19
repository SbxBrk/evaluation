
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    C0[8] /= v2.at();
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f4(a5, a6) {
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    return a5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v8 = [C0,C0,C0,C0];
FuzzerInjectionPoint(14);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(15);
    Math.expm1(v8);
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const t17 = f9(f4, C0, f1);
FuzzerInjectionPoint(19);
t17.toString = f4;
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);
f9();