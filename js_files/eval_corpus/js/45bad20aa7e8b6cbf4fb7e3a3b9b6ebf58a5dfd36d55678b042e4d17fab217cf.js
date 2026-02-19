
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
("message").match();
FuzzerInjectionPoint(3);
({ 105: v0 })[105].constructor.$_;
FuzzerInjectionPoint(4);