
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,5.776080410044521e+307,-629.1743452959877,82.67909905056104,-1000000.0,147.2113827400426];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
v1.e = v1;
FuzzerInjectionPoint(4);
for (const v2 in v1) {
FuzzerInjectionPoint(5);
    v1[3912271390] *= v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);