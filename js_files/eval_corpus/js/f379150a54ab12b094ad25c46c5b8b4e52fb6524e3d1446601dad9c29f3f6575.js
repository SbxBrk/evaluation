
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    v1[7] = v1;
FuzzerInjectionPoint(4);
    const v2 = [0];
FuzzerInjectionPoint(5);
    const t4 = v2.__proto__;
FuzzerInjectionPoint(6);
    t4[7] = v2;
FuzzerInjectionPoint(7);
    return v1.pop();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);