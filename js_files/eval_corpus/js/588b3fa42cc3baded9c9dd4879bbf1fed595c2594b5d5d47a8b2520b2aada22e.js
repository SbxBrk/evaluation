
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5,2118781443,-53290,536870912,-38975,4294967297,1];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(1024, { maxByteLength: 2018 });
FuzzerInjectionPoint(3);
const v7 = new Uint16Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);