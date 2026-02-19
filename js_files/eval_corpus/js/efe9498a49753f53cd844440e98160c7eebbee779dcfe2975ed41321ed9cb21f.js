
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(4);
v2.__proto__ = C0;
FuzzerInjectionPoint(5);
const v6 = new SharedArrayBuffer(153, { maxByteLength: 1991073765 });
FuzzerInjectionPoint(6);
const v8 = new Uint32Array(v6);
FuzzerInjectionPoint(7);
v8.set(v2);