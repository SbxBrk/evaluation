
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-707.5422164534417,-1.4863054279322207e+308,-417.9823308945864,4.556107286710214];
FuzzerInjectionPoint(2);
const v1 = [2.2250738585072014e-308,1.0,1.0,1.0,3.325556611645678e+307,NaN,-191.06590833771156,-0.0];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v7 = new Float32Array(113);
FuzzerInjectionPoint(5);
    v7.set(v0);
FuzzerInjectionPoint(6);
    return v7.toSorted();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v1.valueOf = f2;
FuzzerInjectionPoint(9);
new Int32Array([v1]);
FuzzerInjectionPoint(10);