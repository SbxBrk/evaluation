
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
constructor().Realm.createAllowCrossRealmAccess();
FuzzerInjectionPoint(2);