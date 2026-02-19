
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a5.toString = f3;
FuzzerInjectionPoint(5);
    const v6 = a5.toString;
FuzzerInjectionPoint(6);
    const v7 = a5[2147483647];
FuzzerInjectionPoint(7);
    return (v7 ?? v6).bind(C2, v7, v7);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(C2, C2);
FuzzerInjectionPoint(10);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
const v15 = new C11();
FuzzerInjectionPoint(17);
v15.e(v15, NaN);
FuzzerInjectionPoint(18);
const v17 = new C11();
FuzzerInjectionPoint(19);
v17.e(-480.43335001467335, -480.43335001467335);