
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    /ii?/mu.exec(WeakMap);

    return a2;

}

f1(f1, WeakMap, WeakMap);

f1();

gc();