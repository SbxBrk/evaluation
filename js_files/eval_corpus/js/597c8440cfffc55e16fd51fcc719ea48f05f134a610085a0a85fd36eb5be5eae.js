
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,-1000.0,-360745.63192532666,-5.0,0.10134973811218329,0.8846539463801848,1.7976931348623157e+308,-4.0,344975.4504190816];
FuzzerInjectionPoint(2);
const v1 = v0.lastIndexOf(v0, v0);
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(1446, { maxByteLength: 1446 });
FuzzerInjectionPoint(4);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(5);
v7[320] = v1;
FuzzerInjectionPoint(6);
Object.values(v7);
FuzzerInjectionPoint(7);