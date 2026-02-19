
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(10);
FuzzerInjectionPoint(2);
function F3(a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = [1000.0];
FuzzerInjectionPoint(6);
const v11 = constructor().Intl.Collator;
FuzzerInjectionPoint(7);
v11.numeric = F3;
FuzzerInjectionPoint(8);
v11.ignorePunctuation = v7;
FuzzerInjectionPoint(9);
v11(v11, v11).compare(10, v2);
FuzzerInjectionPoint(10);