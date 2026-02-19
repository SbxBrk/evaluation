
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let [i8, i9] = (() => {

        const v2 = [1.0490156526167276];

        const t0 = this.Intl.NumberFormat;

        t0().formatToParts(v2);

        return [0, 10];

    })();

    i9;

    i9--) {

}

const v16 = Array.fromAsync();

const v18 = v16.constructor.reject();

const v33 = {

    toString(a20, a21, a22, a23) {

        function f24(a25, a26, a27, a28) {

            const v30 = ({ ...this }).testRunner;

            return v30.quit(v16, v30, a20);

        }

        f24();

        return a20;

    },

};

v33.toString(v16, v18, Array, v16);

const v35 = {};