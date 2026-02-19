
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3,-57869];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    ("m")[v0];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = new F1();
FuzzerInjectionPoint(7);
new F1(v8, v0, v8);
FuzzerInjectionPoint(8);