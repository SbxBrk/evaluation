
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(3);
    let v2;
FuzzerInjectionPoint(4);
    try { v2 = v1(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v3 = typeof v2;
FuzzerInjectionPoint(6);
    v3.valueOf(f0, v1, v3, v1, v2);
FuzzerInjectionPoint(7);
    const v6 = v3 === "number";
FuzzerInjectionPoint(8);
    v6 || v6;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);