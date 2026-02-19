
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [4,-59255,-9223372036854775807,-13,536870889,-34515];
FuzzerInjectionPoint(2);
v0 <<= [-56255,-481060259,2,-128,36848,4,-65535,-457069978,-9007199254740990];
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(41, { maxByteLength: 3270 });
FuzzerInjectionPoint(4);
const v8 = new Uint32Array(v6);
FuzzerInjectionPoint(5);
v8.indexOf(v0);
FuzzerInjectionPoint(6);