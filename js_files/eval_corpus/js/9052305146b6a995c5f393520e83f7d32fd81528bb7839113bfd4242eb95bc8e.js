
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity,-1.2677287050728925e+308,0.26674598815677075,2.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v6 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(4);
    v0[7] = 160;
FuzzerInjectionPoint(5);
    const v8 = new ArrayBuffer();
FuzzerInjectionPoint(6);
    const v10 = new DataView(v8);
FuzzerInjectionPoint(7);
    try { v10.getFloat64(Symbol); } catch (e) {}
FuzzerInjectionPoint(8);
    const v12 = v6.call(4294967296);
FuzzerInjectionPoint(9);
    v12 ?? v12;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);