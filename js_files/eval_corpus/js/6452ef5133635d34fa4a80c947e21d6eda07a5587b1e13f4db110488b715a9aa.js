
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
v3[103] = 3;
FuzzerInjectionPoint(3);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v11 = Object.seal(v3);
FuzzerInjectionPoint(6);
    v11.concat(Array, v11, a8, Array);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4(v3, 103, 3, Array);
FuzzerInjectionPoint(9);
v3[103] = -0.0;
FuzzerInjectionPoint(10);