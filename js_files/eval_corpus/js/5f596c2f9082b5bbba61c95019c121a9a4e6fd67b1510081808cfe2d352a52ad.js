
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4 = 12;
FuzzerInjectionPoint(5);
v4++;
FuzzerInjectionPoint(6);
const v9 = ("63515").constructor.fromCodePoint("63515", v4)[1];
FuzzerInjectionPoint(7);
v9.substring(F0, v9);
FuzzerInjectionPoint(8);