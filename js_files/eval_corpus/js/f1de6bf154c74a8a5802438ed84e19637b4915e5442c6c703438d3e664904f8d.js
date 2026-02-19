
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array[Symbol.dispose] = Array;

const t1 = constructor().AsyncDisposableStack;

const v6 = new t1();

v6.use(Array);