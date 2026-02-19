
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = {};
FuzzerInjectionPoint(5);
const v5 = [1000.0];
FuzzerInjectionPoint(6);
const v9 = constructor(constructor, F0).Intl.Collator;
FuzzerInjectionPoint(7);
v9.numeric = F0;
FuzzerInjectionPoint(8);
v9.ignorePunctuation = v5;
FuzzerInjectionPoint(9);
v9(v9, v9).compare(v4, v5);
FuzzerInjectionPoint(10);