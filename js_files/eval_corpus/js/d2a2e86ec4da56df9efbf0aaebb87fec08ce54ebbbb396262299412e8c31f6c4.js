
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
    a5[2147483647] ?? v6;
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(C2, C2);
FuzzerInjectionPoint(10);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(12);
        this.e(a12, this);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    }

    e = f3;

}
FuzzerInjectionPoint(17);
const v15 = new C10();
FuzzerInjectionPoint(18);
v15.e(v15, NaN);
FuzzerInjectionPoint(19);
const v17 = new C10(-480.43335001467335, C10);
FuzzerInjectionPoint(20);
v17.e(-480.43335001467335, -480.43335001467335);