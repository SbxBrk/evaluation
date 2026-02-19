
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(3);
FuzzerInjectionPoint(2);
new BigUint64Array();
FuzzerInjectionPoint(3);
v2[268435439] **= 3;
FuzzerInjectionPoint(4);
const v7 = Symbol.iterator;
FuzzerInjectionPoint(5);
const v22 = {

    [v7]() {
FuzzerInjectionPoint(7);
        let v9 = 10;
FuzzerInjectionPoint(8);
        const v21 = {

            next() {
FuzzerInjectionPoint(10);
                const v11 = v9--;
FuzzerInjectionPoint(11);
                v9 == 0;
FuzzerInjectionPoint(12);
                const v14 = {};
FuzzerInjectionPoint(13);
                return v11;
FuzzerInjectionPoint(14);
            },

            [v9](a16, a17) {
FuzzerInjectionPoint(16);
            },

            maxByteLength: 16,

            p(a19, a20) {
FuzzerInjectionPoint(19);
                return this;
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
    },

};
FuzzerInjectionPoint(24);
for (let v23 = 0; v23 < 5; v23++) {
FuzzerInjectionPoint(25);
    const v27 = String.fromCodePoint(65536);
FuzzerInjectionPoint(26);
    try {
FuzzerInjectionPoint(27);
        let v33 = Date["now"](..."now", undefined, ...v27, eval(v27));
FuzzerInjectionPoint(28);
        v33 = 3064346285;
FuzzerInjectionPoint(29);
    } catch(e34) {
FuzzerInjectionPoint(30);
        Date.parse(e34.stack);
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
}