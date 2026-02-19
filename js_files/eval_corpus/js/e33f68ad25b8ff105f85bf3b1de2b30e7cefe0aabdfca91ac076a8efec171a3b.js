
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
([4,-61572,9,1957989437,1073741824,128,-2]).flat();
FuzzerInjectionPoint(2);
const v10 = new SharedArrayBuffer(10, { maxByteLength: 536870887 });
FuzzerInjectionPoint(3);
const v12 = new BigInt64Array(v10);
FuzzerInjectionPoint(4);
const t3 = v12.constructor;
FuzzerInjectionPoint(5);
new t3(v12);
FuzzerInjectionPoint(6);