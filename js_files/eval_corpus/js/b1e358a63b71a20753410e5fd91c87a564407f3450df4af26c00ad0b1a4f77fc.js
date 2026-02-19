
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v22 = {

    m(a12, a13, a14) {
FuzzerInjectionPoint(5);
        const v18 = new SharedArrayBuffer(13, { maxByteLength: 65536 });
FuzzerInjectionPoint(6);
        const v19 = new Float32Array(v18);
FuzzerInjectionPoint(7);
        const t2 = v19.constructor;
FuzzerInjectionPoint(8);
        new t2(v19);
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v22.m();