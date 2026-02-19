
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [0.9762605458281325,-2.220446049250313e-16,0.6866740652745296,-1e-15,1000000000.0,-1e-15];
FuzzerInjectionPoint(2);
const v1 = [-4.0];
FuzzerInjectionPoint(3);
Object.defineProperty(v1, 5, { writable: true, configurable: true, enumerable: true, value: v0 |= v1 });
FuzzerInjectionPoint(4);
const v2 = { ...v1 };
FuzzerInjectionPoint(5);