
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

C1.minimum = "1";

let v2 = new WebAssembly.Memory({ initial: 5, address: 'i32' });

const t4 = v2.constructor;

new t4(C1);