
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,1000000.0,-1000000.0,1000000.0,-6.965542426146804,130441.7403413055,145.8229456360334,2.9711760071016773];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(129);
FuzzerInjectionPoint(3);
v3.set(v0);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);