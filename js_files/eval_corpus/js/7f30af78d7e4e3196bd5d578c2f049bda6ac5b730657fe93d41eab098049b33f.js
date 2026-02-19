
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Int16Array, 2, { writable: true, value: 17632 });

const t1 = constructor().Float16Array;

const v5 = new t1(Int16Array);

v5.toSorted();