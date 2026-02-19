
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.setTimeout;
FuzzerInjectionPoint(2);
new v1(this, v1, v1, v1, this);
FuzzerInjectionPoint(3);