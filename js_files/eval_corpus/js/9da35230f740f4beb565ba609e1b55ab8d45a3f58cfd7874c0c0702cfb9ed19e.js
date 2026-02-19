
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
Math.cos(v0);
FuzzerInjectionPoint(4);
const v7 = Reflect.construct(BigUint64Array, Reflect).copyWithin;
FuzzerInjectionPoint(5);
try { v7(v7, Math, Math, Reflect); } catch (e) {}
FuzzerInjectionPoint(6);