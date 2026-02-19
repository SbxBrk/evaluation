
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    -52488n >> (-18722n / -18722n);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F2();
FuzzerInjectionPoint(6);