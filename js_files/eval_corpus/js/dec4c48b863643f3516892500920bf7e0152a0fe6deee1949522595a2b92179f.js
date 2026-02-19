
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
Int32Array[2] = C1;
FuzzerInjectionPoint(6);
const v7 = [C0,Object.seal(Int32Array)];
FuzzerInjectionPoint(7);
Reflect.apply(Object.defineProperties, 10, v7);