
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1870810325,4294967297,-45531,5,-115451103,834];
FuzzerInjectionPoint(2);
let v1 = 3275;
FuzzerInjectionPoint(3);
let v2 = -1000.0;
FuzzerInjectionPoint(4);
[v2,v2,,v1] = v0;
FuzzerInjectionPoint(5);
const v3 = [23038];
FuzzerInjectionPoint(6);
v3[142] = v2;
FuzzerInjectionPoint(7);
let v6 = 1;
FuzzerInjectionPoint(8);
v6++;
FuzzerInjectionPoint(9);
v3.length = v6;
FuzzerInjectionPoint(10);
const v8 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(11);
const v10 = new Float32Array(v8);
FuzzerInjectionPoint(12);
v10.set(v3);
FuzzerInjectionPoint(13);