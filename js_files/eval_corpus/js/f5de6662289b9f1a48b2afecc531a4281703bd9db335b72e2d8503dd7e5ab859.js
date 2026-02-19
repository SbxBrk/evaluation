
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array();
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    const v5 = [-1e-15,906.3820157808566,1000000.0,-19504.868524338817,-2.7967137025373567,-4.514949428413207];
FuzzerInjectionPoint(5);
    const v6 = v3[7];
FuzzerInjectionPoint(6);
    v5 + v5;
FuzzerInjectionPoint(7);
    Math.log2(v6);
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