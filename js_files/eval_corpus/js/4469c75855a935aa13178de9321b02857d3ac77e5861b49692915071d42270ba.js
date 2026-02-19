
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    let v5 = ({})[0];
FuzzerInjectionPoint(6);
    v5 <<= v5;
FuzzerInjectionPoint(7);
    f0();
FuzzerInjectionPoint(8);
    v5 + 575468.9296401269;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1();
FuzzerInjectionPoint(11);
f1(v9, v9);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1, f1);
FuzzerInjectionPoint(14);