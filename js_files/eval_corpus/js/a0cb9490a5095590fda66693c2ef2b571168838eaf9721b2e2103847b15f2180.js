
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 1686210911;

}

Int16Array.valueOf = f1;

Int16Array <<= Int16Array;

const t5 = constructor().Float16Array;

const v7 = new t5(Int32Array);

v7.includes(Int16Array);