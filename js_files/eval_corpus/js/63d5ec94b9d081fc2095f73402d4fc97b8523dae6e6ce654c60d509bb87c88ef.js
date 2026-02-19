
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
const v2 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
const v4 = new Proxy(v2, v1);
FuzzerInjectionPoint(4);
try { v4.pop(); } catch (e) {}
FuzzerInjectionPoint(5);
const v10 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(6);
const v12 = new Uint16Array(v10);
FuzzerInjectionPoint(7);
v12.set(v2);
FuzzerInjectionPoint(8);