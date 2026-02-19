
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = "number" == "number";
FuzzerInjectionPoint(2);
const t1 = constructor(constructor, "number", constructor, "number").Intl.PluralRules;
FuzzerInjectionPoint(3);
const v6 = new t1();
FuzzerInjectionPoint(4);
v6.selectRange(v1, v1);
FuzzerInjectionPoint(5);