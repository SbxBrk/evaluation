
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(219);
FuzzerInjectionPoint(2);
const v3 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(3);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a6.push(v3);
FuzzerInjectionPoint(6);
    v2.toString().split(a6);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4(v3);
FuzzerInjectionPoint(9);