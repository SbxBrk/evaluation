
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array([-3.0,1.5377675154772426e+308,0.08078318913942628,-1.7976931348623157e+308,NaN,1000000000000.0,0.7602064849175827]);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v8);
FuzzerInjectionPoint(4);
v9.set(v3);
FuzzerInjectionPoint(5);