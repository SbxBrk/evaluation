
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(4);
v3[84] = C1;
FuzzerInjectionPoint(5);
const v4 = v3.concat(Float32Array);
FuzzerInjectionPoint(6);
v4.pop();
FuzzerInjectionPoint(7);
v4.includes(512);