
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Q(?<a>(?<b>(?<c>(?<d>.).).).)\xf0\x9f\x92\xa9?/mdiy;
FuzzerInjectionPoint(2);
const v1 = /\1112/mdgy;
FuzzerInjectionPoint(3);
const v4 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(4);
const v5 = v4.join(v0);
FuzzerInjectionPoint(5);
try { v1.compile(v5); } catch (e) {}
FuzzerInjectionPoint(6);