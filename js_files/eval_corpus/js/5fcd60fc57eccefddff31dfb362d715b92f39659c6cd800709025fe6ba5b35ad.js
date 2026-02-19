
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 {

}
FuzzerInjectionPoint(6);
function f2() {
FuzzerInjectionPoint(7);
    const v4 = ("p").charCodeAt(C1);
FuzzerInjectionPoint(8);
    f0 < (v4 % v4);
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f2();
FuzzerInjectionPoint(12);
const v8 = f2();
FuzzerInjectionPoint(13);
function f9(a10, a11) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(15);
    v8();
FuzzerInjectionPoint(16);
    return v7;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f9.call(f9(), v8, f0, f0);