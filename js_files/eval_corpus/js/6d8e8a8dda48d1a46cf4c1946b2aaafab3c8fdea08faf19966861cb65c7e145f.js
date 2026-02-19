
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor();
FuzzerInjectionPoint(2);
v4.symbol = 536870887;
FuzzerInjectionPoint(3);
v4.Realm.eval(0, "symbol");
FuzzerInjectionPoint(4);