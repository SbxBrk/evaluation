
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1468796796,9,268435456,257,1,-14,4096,1170536107,-65536];
FuzzerInjectionPoint(2);
const v4 = new Int32Array(22);
FuzzerInjectionPoint(3);
const v8 = {

    [951337662]: 787088.9154362807,

    ...v4,

    h: 6,

    __proto__: v0,

    get h() {
FuzzerInjectionPoint(9);
        return 951337662;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
for (const v9 in v8) {
FuzzerInjectionPoint(13);
}