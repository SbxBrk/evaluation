
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v2 = Array(Array, C0);
FuzzerInjectionPoint(4);
({}).constructor.seal(v2);
FuzzerInjectionPoint(5);
v2.includes(v2--, -1370502180);