
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(2);
try { v1.compile("ssJvU", "ssJvU"); } catch (e) {}
FuzzerInjectionPoint(3);