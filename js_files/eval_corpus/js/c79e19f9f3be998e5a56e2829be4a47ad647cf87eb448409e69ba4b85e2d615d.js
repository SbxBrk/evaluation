
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [202436.28667250206,487425.7747159614,0.0,-1000000.0,-1000000.0,-0.0,-646024.006763817,0.06234018312892553];
FuzzerInjectionPoint(2);
v0.__proto__ = [0.8950037829924621,0.08037255814292577];
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(4);
const v8 = new Int8Array(v6);
FuzzerInjectionPoint(5);
v8.set(v0);
FuzzerInjectionPoint(6);