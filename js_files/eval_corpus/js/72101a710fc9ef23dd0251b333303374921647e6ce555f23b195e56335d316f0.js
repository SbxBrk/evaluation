
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a4--;
FuzzerInjectionPoint(4);
    this.c = a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F1(-386659240, -386659240);
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    return -2147483648n;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
    a14[Symbol.dispose] = f9;
FuzzerInjectionPoint(13);
    a14[Symbol.dispose];
FuzzerInjectionPoint(14);
    return f11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f11(-2147483648n, v6, v6);
FuzzerInjectionPoint(17);
const v20 = f11(f11, f11, "flags");
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(19);
f11("flags", f11, v20);
FuzzerInjectionPoint(20);