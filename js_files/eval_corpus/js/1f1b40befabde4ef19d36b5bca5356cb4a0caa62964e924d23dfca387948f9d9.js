
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(5);
new F3(F3, ...v8);
FuzzerInjectionPoint(6);
[-335.59245625425365,0.13364395361475534,3.2852605351999274e+306];
FuzzerInjectionPoint(7);