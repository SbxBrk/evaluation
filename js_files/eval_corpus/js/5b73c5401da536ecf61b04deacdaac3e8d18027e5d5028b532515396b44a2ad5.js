
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [0.4740653197481437,258.8555888004705,542328.420638846,1.1732423667341522e+308,2.0] >> 2.872213383713797;
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(111, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(3);
const v9 = new Float64Array(v7);
FuzzerInjectionPoint(4);
v9.indexOf(v2);
FuzzerInjectionPoint(5);