
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [Infinity,0.3007646832736296,-2.0,538.3436598263195,1.0,0.5030745169163575,856335.3575732694,0.9808994221959733];

v0[1073741825] = v0;

const t2 = d8.test.FastCAPI;

const v4 = new t2();

try { v4.add_all_sequence(v0); } catch (e) {}