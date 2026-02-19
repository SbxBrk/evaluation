
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-5.821274729682296e+307,-1000000000.0,-1000.0,-1000000.0,2.220446049250313e-16,-Infinity,1e-15,288.14106161941186,-6.754939118987451];
FuzzerInjectionPoint(3);
    v1[1] = v1;
FuzzerInjectionPoint(4);
    try { BigUint64Array(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v6 = !([]).includes();
FuzzerInjectionPoint(6);
    return v6 && v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0.prototype.constructor();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);