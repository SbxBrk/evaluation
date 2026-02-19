
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor);

const v2 = v1.AsyncDisposableStack;

const v3 = new v2(v1, v2, constructor);

v3.disposeAsync();

v3.disposed;