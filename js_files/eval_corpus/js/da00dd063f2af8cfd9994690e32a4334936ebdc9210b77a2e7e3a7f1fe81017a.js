
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [6.747244816040709,0.0];
FuzzerInjectionPoint(2);
v2[348] = Math;
FuzzerInjectionPoint(3);
v2.reverse();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return 1000.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, 1310, { get: f4 });
FuzzerInjectionPoint(8);
const v6 = new Int16Array(v2);
FuzzerInjectionPoint(9);
v6.toSorted();
FuzzerInjectionPoint(10);