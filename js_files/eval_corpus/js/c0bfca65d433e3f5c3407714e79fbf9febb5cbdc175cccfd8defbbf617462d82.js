
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {

    return 2729;

}

Int8Array.toString = f2;

Int16Array[2] = 2729;

Int16Array[0] = Int8Array;

const t6 = constructor().Float16Array;

const v9 = new t6(Int16Array);

v9.toSorted();