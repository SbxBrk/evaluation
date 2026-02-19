
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-3.0,Infinity,5.0,-858.6616124249181,-1000000000000.0,647.3886456742614,-1.1686770136864363e+308,-Infinity]).flat();
FuzzerInjectionPoint(2);
const v7 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(3);
const v8 = new Float32Array(v7);
FuzzerInjectionPoint(4);
v8.set(v1);
FuzzerInjectionPoint(5);