
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static [42222];

}
FuzzerInjectionPoint(4);
Date();
FuzzerInjectionPoint(5);
const v8 = new SharedArrayBuffer(6, { maxByteLength: 233 });
FuzzerInjectionPoint(6);
new Uint16Array(v8);