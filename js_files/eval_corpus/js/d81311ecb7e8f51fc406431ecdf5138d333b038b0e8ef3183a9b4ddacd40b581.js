
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Int32Array {

}
FuzzerInjectionPoint(3);
const v3 = /jabc/u;
FuzzerInjectionPoint(4);
v3.compile(C1);
FuzzerInjectionPoint(5);
("p").replace(v3, Uint8ClampedArray);