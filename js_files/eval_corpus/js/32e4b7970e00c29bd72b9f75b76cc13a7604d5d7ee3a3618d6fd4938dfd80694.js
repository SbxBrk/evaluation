
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(2);
const v6 = [[{ __proto__: v3 }]];
FuzzerInjectionPoint(3);
const v8 = ({}).constructor;
FuzzerInjectionPoint(4);
try { v8.fromEntries(v6); } catch (e) {}
FuzzerInjectionPoint(5);
for (let i12 = 0, i13 = 10; i13--, i13;) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);