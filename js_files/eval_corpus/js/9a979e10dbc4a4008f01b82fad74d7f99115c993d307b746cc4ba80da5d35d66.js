
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = Array(Array);
FuzzerInjectionPoint(4);
Object.defineProperty(v3, 2977, { writable: true, value: Uint16Array });
FuzzerInjectionPoint(5);
v3.fill();
FuzzerInjectionPoint(6);
v3.push(C0);
FuzzerInjectionPoint(7);
v3.concat();