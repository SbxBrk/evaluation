
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0.constructor;
FuzzerInjectionPoint(4);
new Uint8Array(850874242);
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
("p").search(f5);
FuzzerInjectionPoint(8);
new Uint8ClampedArray(821915015);
FuzzerInjectionPoint(9);