
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1[Symbol.toPrimitive] = gc;
FuzzerInjectionPoint(3);
const v4 = [-Infinity,-1.0];
FuzzerInjectionPoint(4);
for (let v5 = 0; v5 < 50; v5++) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1 > v4;
FuzzerInjectionPoint(7);