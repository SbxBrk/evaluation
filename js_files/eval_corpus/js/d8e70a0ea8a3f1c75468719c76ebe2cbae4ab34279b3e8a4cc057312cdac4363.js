
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3,37881,34847,5,22556,-933819972,-14,-11,268435441];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(3);
const v7 = new Uint8Array(v5);
FuzzerInjectionPoint(4);
v7.includes(v0);
FuzzerInjectionPoint(5);