
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    this.d8.profiler.setOnProfileEndListener(a3);

    return f1;

}

f1(f1, BigUint64Array);