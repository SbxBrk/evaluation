
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [1000000000.0,5.776080410044521e+307,-629.1743452959877,82.67909905056104,-1000000.0,147.2113827400426];
FuzzerInjectionPoint(3);
    const v2 = {};
FuzzerInjectionPoint(4);
    v2.f = v2;
FuzzerInjectionPoint(5);
    for (const v3 in v2) {
FuzzerInjectionPoint(6);
        v3 == v3;
FuzzerInjectionPoint(7);
        v2[3912271390] *= v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0.prototype.constructor();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);