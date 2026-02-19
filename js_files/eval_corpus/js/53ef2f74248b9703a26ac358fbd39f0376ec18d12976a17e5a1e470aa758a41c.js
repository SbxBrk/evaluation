
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-4294967296,1073741825];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v4 = Math.abs(-1000.0);
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    eval();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);