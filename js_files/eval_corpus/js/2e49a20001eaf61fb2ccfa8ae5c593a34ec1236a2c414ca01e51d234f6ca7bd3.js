
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    return 135;

}

function f3(a4, a5, a6) {

    function f7() {

        [1,1084355500,65535,4294967295,2,-60688,10000];

        const v10 = f2();

        const v12 = Uint8ClampedArray();

        const v13 = {};

        function F14(a16, a17, a18, a19) {

            if (!new.target) { throw 'must be called with new'; }

            a18 / a18;

            function f22() {

                let v24;

                try { v24 = BigInt.asIntN(192, BigInt); } catch (e) {}

                v24 >> Uint8Array;

                return f22;

            }

            const t18 = f22();

            t18();

        }

        for (const v29 in "2") {

            try {

                try { FinalizationRegistry(); } catch (e) {}

                const v35 = new SharedArrayBuffer(1994075553, {});

                const v37 = new Uint8Array(v35);

                Int32Array(v37);

            } catch(e40) {

                const v43 = new Int32Array(135);

                let v44 = [11,v43];

                function F45() {

                    if (!new.target) { throw 'must be called with new'; }

                    --v44;

                }

                const v48 = new F45();

                new Uint32Array(3127, v48);

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2", v29, v29, "MIN_VALUE");

                } catch (e) {}

            }

            const v55 = constructor().byteLength;

            ([])?.global;

            v55.Locale;

            v10(1994075553, v29, a5, v12);

        }

        const v62 = {

            p(a61) {

                super.d ||= a61;

                return f3;

            },

        };

        return a4;

    }

    ("p").search(f7);

    return "p";

}

const v68 = new Worker(f3, { type: "function" });

v68.getMessage();