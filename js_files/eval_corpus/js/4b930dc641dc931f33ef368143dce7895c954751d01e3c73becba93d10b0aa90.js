
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483649,3];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return 4294967295 ** 4294967295;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    Number.parseFloat(v0);
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5.call();
FuzzerInjectionPoint(11);