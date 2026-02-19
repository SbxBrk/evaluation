
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.1602520168717228e+308,NaN,0.19221390425722107,9.297933006027621e+307,-2.2250738585072014e-308,-Infinity,1.0,-1000000000.0,1000000.0,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = { __proto__: Uint8Array, h: v0 };
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2(f2, f2);
FuzzerInjectionPoint(8);