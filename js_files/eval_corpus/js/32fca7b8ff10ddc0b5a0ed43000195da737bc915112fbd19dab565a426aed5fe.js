
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(3);
    let v3;
FuzzerInjectionPoint(4);
    try { v3 = v2(v2, f0, f0, 4294967296, 4294967296); } catch (e) {}
FuzzerInjectionPoint(5);
    const v4 = typeof v3;
FuzzerInjectionPoint(6);
    try { v4.valueOf(); } catch (e) {}
FuzzerInjectionPoint(7);
    v4 === "number";
FuzzerInjectionPoint(8);
    const v8 = { [v4]: 4294967296 };
FuzzerInjectionPoint(9);
    return "number";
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