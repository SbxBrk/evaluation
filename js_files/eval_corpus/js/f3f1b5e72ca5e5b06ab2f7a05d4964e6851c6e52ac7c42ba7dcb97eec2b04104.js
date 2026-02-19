
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [6.747244816040709,0.0];
FuzzerInjectionPoint(2);
v1.reverse();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return 1000.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v1, 1310, { get: f3 });
FuzzerInjectionPoint(7);
const v5 = new Int16Array(v1);
FuzzerInjectionPoint(8);
v5.toSorted();
FuzzerInjectionPoint(9);