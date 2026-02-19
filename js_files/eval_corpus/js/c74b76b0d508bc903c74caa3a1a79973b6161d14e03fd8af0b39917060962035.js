
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9.508825525315643,-1000.0,-3.0,785.2239556825937,-0.0,4.0,7.985652329596532e+307,665885.07836006,Infinity];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = Array(4096);
FuzzerInjectionPoint(5);
    v9.fill(v0);
FuzzerInjectionPoint(6);
    JSON.stringify(v9);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(F2, v0, Array, v0);
FuzzerInjectionPoint(9);