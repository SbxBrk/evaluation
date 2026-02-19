
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = ("p").charCodeAt(C0);
FuzzerInjectionPoint(5);
    const v4 = v3 % v3;
FuzzerInjectionPoint(6);
    v4 < v4;
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f1();
FuzzerInjectionPoint(10);
const v7 = f1();
FuzzerInjectionPoint(11);
function f8(a9, a10) {
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(13);
    v7();
FuzzerInjectionPoint(14);
    return v6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
f8.call();