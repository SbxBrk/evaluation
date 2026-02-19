
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(4);
v2[84] = C0;
FuzzerInjectionPoint(5);
v2[32] = v2;
FuzzerInjectionPoint(6);
v2[94] = Float32Array;
FuzzerInjectionPoint(7);
Object.defineProperty(v2, 82, { writable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(8);
v2.concat(Float32Array, v2);