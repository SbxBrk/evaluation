
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.23435159511970372,4.0,2.0,-2.220446049250313e-16];
FuzzerInjectionPoint(2);
function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f1();
FuzzerInjectionPoint(6);
v6.e = v0;
FuzzerInjectionPoint(7);
v6.prototype = v6;
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);