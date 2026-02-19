
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Float32Array--;
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v11 = Array(4096);
FuzzerInjectionPoint(5);
    v11[2483] = -654444.1815297295;
FuzzerInjectionPoint(6);
    v11.fill(v2);
FuzzerInjectionPoint(7);
    JSON.stringify(v11);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F4(Array, Float32Array, F4, Float32Array);
FuzzerInjectionPoint(10);