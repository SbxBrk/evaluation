
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 11n;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function F3(a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    v1 ** a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(v1, 63930n);
FuzzerInjectionPoint(8);