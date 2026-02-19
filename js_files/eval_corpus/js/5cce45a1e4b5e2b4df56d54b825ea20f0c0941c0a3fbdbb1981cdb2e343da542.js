
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-288617.9890819364,-1000000.0,-1000000000000.0,-531611.650503827,-4.0,-2.0];
FuzzerInjectionPoint(2);
v0[5] = v0;
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v0, 136, { configurable: true, enumerable: true, get: f1, set: f1 });
FuzzerInjectionPoint(7);
const v4 = new Uint16Array(v0);
FuzzerInjectionPoint(8);
v4.reverse();
FuzzerInjectionPoint(9);
v4.toSorted();
FuzzerInjectionPoint(10);