
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    const v3 = v2[7];
FuzzerInjectionPoint(4);
    const v4 = v3 - v3;
FuzzerInjectionPoint(5);
    3690 >> v2;
FuzzerInjectionPoint(6);
    v3 ** v4;
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v8 = f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
v8();
FuzzerInjectionPoint(13);