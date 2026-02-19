
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
v1.__proto__ = /Uk\xed\xb0\x80/udgiy["exec"]();
FuzzerInjectionPoint(3);
const v9 = new SharedArrayBuffer(1024, { maxByteLength: 132467558 });
FuzzerInjectionPoint(4);
const v11 = new Float64Array(v9);
FuzzerInjectionPoint(5);
v11.set(v1);
FuzzerInjectionPoint(6);