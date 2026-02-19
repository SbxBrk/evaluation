
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
let v2 = -1000000.0;
FuzzerInjectionPoint(4);
v2++;
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    const v7 = v2 + v0;
FuzzerInjectionPoint(7);
    (v2 % 1073741824) + v7;
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);