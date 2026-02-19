
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

const v4 = this.DisposableStack;

const v5 = new v4(v4, this, v4, f0);

v5.defer(f0);