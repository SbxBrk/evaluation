
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 12;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v4 = ("63515").constructor.fromCodePoint("63515", v0);
FuzzerInjectionPoint(4);
this.console.trace(v4);
FuzzerInjectionPoint(5);