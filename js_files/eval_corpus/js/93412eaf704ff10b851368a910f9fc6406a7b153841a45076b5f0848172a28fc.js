
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 6.832527073193283;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = [536870912,4];
FuzzerInjectionPoint(5);
    v3[7] = v0;
FuzzerInjectionPoint(6);
    const v5 = v3[5] ?? v0;
FuzzerInjectionPoint(7);
    const v6 = v5 + v5;
FuzzerInjectionPoint(8);
    v5.e = v5;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);