
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(4);
Object.defineProperty(v2, 102, { value: C0 });
FuzzerInjectionPoint(5);
v2[79] = Uint8ClampedArray;
FuzzerInjectionPoint(6);
const v3 = { ...v2 };