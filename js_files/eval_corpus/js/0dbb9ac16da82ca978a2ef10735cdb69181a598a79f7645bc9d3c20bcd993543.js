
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
const v7 = { __proto__: v2 };
FuzzerInjectionPoint(6);
const v8 = [1000.0];
FuzzerInjectionPoint(7);
const v12 = constructor(F3, v7, v7, constructor).Intl.Collator;
FuzzerInjectionPoint(8);
v12.numeric = F3;
FuzzerInjectionPoint(9);
v12.ignorePunctuation = v8;
FuzzerInjectionPoint(10);
v12(v12, v12).compare(v7, v8);
FuzzerInjectionPoint(11);