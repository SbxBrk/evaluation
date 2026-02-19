
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const v2 = v1.AsyncDisposableStack;

const v3 = new v2();

v3.disposeAsync(constructor, v1, v2, v3, v3.defer(constructor));