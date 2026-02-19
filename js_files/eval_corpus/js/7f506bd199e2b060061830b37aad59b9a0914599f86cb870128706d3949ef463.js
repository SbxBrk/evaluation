
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-9007199254740991n, constructor, -9007199254740991n, constructor, -9007199254740991n).Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

function f10() {

    return 1024;

}

f10.apply(-9007199254740991n, v9);