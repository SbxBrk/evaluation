
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Reflect.construct(ArrayBuffer, [Reflect,Reflect,Reflect], SharedArrayBuffer);
FuzzerInjectionPoint(2);
try { v4.slice(); } catch (e) {}
FuzzerInjectionPoint(3);