
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Proxy(C0, {});
FuzzerInjectionPoint(4);
const v4 = [-38612,268435456,-24080];
FuzzerInjectionPoint(5);
v4.__proto__ = v3;
FuzzerInjectionPoint(6);
const v9 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(7);
const v11 = new Uint16Array(v9);
FuzzerInjectionPoint(8);
v11.set(v4);