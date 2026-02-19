
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v9 = /\u{12345}\u{23456}/dvi;

function f10(a11, a12) {

    class C14 extends Array {

        constructor(a16, a17) {

            const v20 = new Uint32Array(3127);

            function f22() {

                return v20;

            }

            [BigInt64Array,f22,...BigInt64Array] = f22();

            super();

            using v26 = {};

        }

    }

    try { new C14(); } catch (e) {}

}

v9.toString = f10;

class C28 extends Set {

    [v9] = v9;

}