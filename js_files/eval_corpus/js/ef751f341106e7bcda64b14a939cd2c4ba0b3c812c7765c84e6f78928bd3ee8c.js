
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([15,1024,-1731050275,129,257,1396165164,-16352,-59551,-9223372036854775807,-1291274263]).flat();
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(1024, { maxByteLength: 2018 });
FuzzerInjectionPoint(3);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);