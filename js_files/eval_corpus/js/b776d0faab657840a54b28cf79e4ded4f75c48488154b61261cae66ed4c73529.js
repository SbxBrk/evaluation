
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(2);
v1.transferToFixedLength();
FuzzerInjectionPoint(3);
this.WebAssembly.validate(v1);
FuzzerInjectionPoint(4);