
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1433526550,512,-9223372036854775807,12,58792,-1048,1170721303,11,-2147483649];

const v3 = new Int16Array(3);

const v6 = this.WebAssembly;

const v7 = v6.instantiate(v3, v0, 64);

const v23 = {

    toString(a9, a10, a11, a12) {

        function f13(a14, a15, a16, a17) {

            const t1 = ({ ...this }).testRunner.quit;

            t1();

            return a11;

        }

        f13(a11, Int16Array, f13, v6);

        return this;

    },

};

v23.toString(v7, 3, v23);