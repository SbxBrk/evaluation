
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v11 = {

    n(a1, a2) {

        function f4(a5, a6, a7) {

            const v8 = BigUint64Array[185];

            v8 << v8;

            return a7;

        }

        f4.__lookupGetter__;

        return a1;

    },

};

const v34 = {

    toString(a13, a14, a15, a16) {

        function f17(a18, a19, a20, a21) {

            try { a20.toString(a21, this, a14, a19); } catch (e) {}

            const v23 = { ...this };

            const v24 = v23.testRunner;

            v24.quit(v24, v23, v11, a20);

            return a16;

        }

        function f27(a28, a29) {

            "p" + 1579;

            return v11;

        }

        f27();

        return f17(a15, a16, this);

    },

};

v34.toString();