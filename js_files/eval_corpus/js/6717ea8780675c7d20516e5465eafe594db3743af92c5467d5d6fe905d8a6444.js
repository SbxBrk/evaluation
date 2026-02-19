
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a\fb\nc\rd\te\vf/udgiy;
FuzzerInjectionPoint(2);
const v3 = ({}).constructor.freeze(v0);
FuzzerInjectionPoint(3);
try { v3.compile(); } catch (e) {}
FuzzerInjectionPoint(4);