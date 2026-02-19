
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Float32Array--;
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v10 = Array(4096);
FuzzerInjectionPoint(5);
    v10.fill(v1);
FuzzerInjectionPoint(6);
    JSON.stringify(v10);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3();
FuzzerInjectionPoint(9);