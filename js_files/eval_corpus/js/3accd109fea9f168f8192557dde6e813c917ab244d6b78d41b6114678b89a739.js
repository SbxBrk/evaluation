
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [9.508825525315643,-1000.0,-3.0,785.2239556825937,-0.0,4.0,7.985652329596532e+307,665885.07836006,Infinity];
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a8.toString = f0;
FuzzerInjectionPoint(7);
    const v10 = Array(4096);
FuzzerInjectionPoint(8);
    v10[3394] = a8;
FuzzerInjectionPoint(9);
    const v11 = v10.fill(v1);
FuzzerInjectionPoint(10);
    v11.slice(a6, v11);
FuzzerInjectionPoint(11);
    JSON.stringify(v10);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F3(F3, v1, Array, v1);
FuzzerInjectionPoint(14);