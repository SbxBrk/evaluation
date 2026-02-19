
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v1[v2];
FuzzerInjectionPoint(5);
        [3.0,1.7976931348623157e+308,1000000000.0,2.893697158704247e+307,-0.0,-Infinity,2.220446049250313e-16,525722.3093411434,-5.015545361394597e+307,1.0];
FuzzerInjectionPoint(6);
        const v5 = [-4.0];
FuzzerInjectionPoint(7);
        const t6 = {};
FuzzerInjectionPoint(8);
        t6.f = v3;
FuzzerInjectionPoint(9);
        const t8 = {};
FuzzerInjectionPoint(10);
        t8.b = v5;
FuzzerInjectionPoint(11);
        [/(aT)/mudgiy];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);