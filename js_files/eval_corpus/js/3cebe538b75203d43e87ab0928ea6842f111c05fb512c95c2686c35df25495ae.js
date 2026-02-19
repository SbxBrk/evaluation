
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [6.747244816040709,0.0];
FuzzerInjectionPoint(5);
v1[4040] = f0;
FuzzerInjectionPoint(6);
const v3 = new Int16Array(v1);
FuzzerInjectionPoint(7);
v3.toSorted();
FuzzerInjectionPoint(8);