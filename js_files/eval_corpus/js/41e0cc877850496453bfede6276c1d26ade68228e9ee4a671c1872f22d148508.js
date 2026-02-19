
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/(\p{gc=Nd}\P{Any}a?f?)/mudsg;
FuzzerInjectionPoint(2);
function f10(a11, a12) {
FuzzerInjectionPoint(3);
    return Array(581).constructor(13261n);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f10.prototype.constructor(255);
FuzzerInjectionPoint(6);
f10();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(8);
f10(581, f10);
FuzzerInjectionPoint(9);