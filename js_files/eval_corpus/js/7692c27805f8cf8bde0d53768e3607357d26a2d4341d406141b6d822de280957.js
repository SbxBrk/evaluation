
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4.flags[1];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(v2);
FuzzerInjectionPoint(7);
f3(v1.__proto__);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
f3(v2);
FuzzerInjectionPoint(10);