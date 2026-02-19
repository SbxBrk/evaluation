
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {

    const v3 = constructor().Float16Array;

    const v7 = new ArrayBuffer(v0, { maxByteLength: 268435441 });

    const v8 = new v3(v7);

    v8.reverse();

}