
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.d8.dom;
FuzzerInjectionPoint(2);
const v3 = v2.EventTarget;
FuzzerInjectionPoint(3);
new v3(v3);
FuzzerInjectionPoint(4);
const t3 = v2.Div;
FuzzerInjectionPoint(5);
new t3();
FuzzerInjectionPoint(6);