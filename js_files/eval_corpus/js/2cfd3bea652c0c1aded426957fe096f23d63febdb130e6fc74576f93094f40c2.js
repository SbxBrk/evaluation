
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(2);
v2.search(v2);
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.hasOwnProperty(v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4();
FuzzerInjectionPoint(8);