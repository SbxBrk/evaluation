
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v4 = Array(122);
FuzzerInjectionPoint(5);
const v5 = [-3.654701701760578e+307,-6.676344784431235e+307,-Infinity,1.0];
FuzzerInjectionPoint(6);
const v6 = { __proto__: v4, ...v5 };
FuzzerInjectionPoint(7);
const v7 = v6.toLocaleString(C1, C1, v6, v4, v6);
FuzzerInjectionPoint(8);
const v8 = {};
FuzzerInjectionPoint(9);
v8.source = v7;
FuzzerInjectionPoint(10);
JSON.stringify([v8,v8,v2]);