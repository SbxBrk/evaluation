
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [34,13,"63515"];
FuzzerInjectionPoint(2);
v5.pop();
FuzzerInjectionPoint(3);
const v7 = String.fromCodePoint;
FuzzerInjectionPoint(4);
const v8 = Reflect.apply(v7, String, v5);
FuzzerInjectionPoint(5);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    Date.parse(v8);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F10(13, Reflect, v7, Reflect);
FuzzerInjectionPoint(10);