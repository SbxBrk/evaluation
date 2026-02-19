
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v4 = new Proxy(C1, {});
FuzzerInjectionPoint(4);
const v5 = [-38612,268435456,-24080];
FuzzerInjectionPoint(5);
v5.__proto__ = v4;
FuzzerInjectionPoint(6);
const v10 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(7);
const v11 = new Int16Array(v10);
FuzzerInjectionPoint(8);
v11.set(v5);