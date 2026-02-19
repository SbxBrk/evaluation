
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = Array(103);
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    const v5 = [-1e-15,906.3820157808566,1000000.0,-19504.868524338817,-2.7967137025373567,-4.514949428413207];
FuzzerInjectionPoint(5);
    try { v5.unshift(); } catch (e) {}
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
        return a8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7 ?? f7;
FuzzerInjectionPoint(10);
    const v12 = v3[7];
FuzzerInjectionPoint(11);
    v12 ?? v12;
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);