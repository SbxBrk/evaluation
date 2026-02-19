
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1.initial = 9223372036854775807;
FuzzerInjectionPoint(4);
let v2 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(5);
const v3 = v2.constructor;
FuzzerInjectionPoint(6);
try { new v3(C1); } catch (e) {}