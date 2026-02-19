
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Int16Array {

}
FuzzerInjectionPoint(3);
const v5 = { maxByteLength: 3704 };
FuzzerInjectionPoint(4);
let v6 = 14;
FuzzerInjectionPoint(5);
v6++;
FuzzerInjectionPoint(6);
const v8 = new ArrayBuffer(v6, v5);
FuzzerInjectionPoint(7);
try { v8.slice(C2, -1024n); } catch (e) {}
FuzzerInjectionPoint(8);
v8.transfer();