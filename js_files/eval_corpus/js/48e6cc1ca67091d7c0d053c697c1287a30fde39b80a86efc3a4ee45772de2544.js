
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [34,13,"63515"];
FuzzerInjectionPoint(2);
const v7 = Reflect.apply(String.fromCodePoint, String, v5);
FuzzerInjectionPoint(3);
function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    Date.parse(v7);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F9();
FuzzerInjectionPoint(8);