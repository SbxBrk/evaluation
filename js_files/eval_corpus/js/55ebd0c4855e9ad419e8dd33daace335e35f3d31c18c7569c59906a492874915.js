
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(10, { maxByteLength: 779 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
for (let [i11, i12] = (() => {
FuzzerInjectionPoint(4);
        v6.set([23038]);
FuzzerInjectionPoint(5);
        return [127, 10];
FuzzerInjectionPoint(6);
    })();

    i12;

    i12--) {
FuzzerInjectionPoint(9);
}