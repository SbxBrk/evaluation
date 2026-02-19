
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v6 = this.d8;

    v6.profiler.setOnProfileEndListener(a3);

    return v6;

}

f1(f1, BigUint64Array);

const v25 = {

    toString(a11, a12, a13, a14) {

        function f15(a16, a17, a18, a19) {

            const v20 = /Jqxn[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mvsy;

            const v22 = ({ ...this }).testRunner;

            return v22.quit(v22, f15, v20, a13);

        }

        f15(a12, f15, a13, a13);

        return a11;

    },

};

v25.toString(v25, f1, v25, v25, BigUint64Array);

for (let v27 = 0; v27 < 5; v27++) {

}