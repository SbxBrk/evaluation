
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [15545];
FuzzerInjectionPoint(2);
const v4 = String.fromCodePoint;
FuzzerInjectionPoint(3);
let v6 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(4);
v6.grow(9684);
FuzzerInjectionPoint(5);
const v8 = Reflect.apply(v4, String, v3);
FuzzerInjectionPoint(6);
try { JSON.parse(v8); } catch (e) {}
FuzzerInjectionPoint(7);