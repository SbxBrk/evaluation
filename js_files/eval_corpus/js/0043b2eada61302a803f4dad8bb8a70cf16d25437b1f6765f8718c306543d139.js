
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

function f1(a2, a3, a4) {

    function f5() {

        const v8 = [1,1084355500,65535,4294967295,2,-60688,10000];

        function f9() {

            return f9;

        }

        f9.name;

        const v13 = new Float32Array(3212);

        v13[223] = v13;

        new Uint8Array(v13);

        const v16 = f0();

        function F17(a19, a20, a21, a22) {

            if (!new.target) { throw 'must be called with new'; }

            this.d = a19;

        }

        const v23 = new F17();

        v23.constructor;

        const v26 = new Uint8ClampedArray();

        for (const v28 in "2") {

            try {

            } catch(e30) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0("2", v28, v28, "MIN_VALUE");

                } catch (e) {}

            }

            const v35 = {

                o(a33, a34) {

                    let [] = a33;

                    return a34;

                },

            };

            new v16(1994075553, v28, ...v8, ...v26, "MIN_VALUE", v28);

        }

        const v40 = new Date(-1024);

        v40.toLocaleDateString();

        function f42() {

            function f43(a44) {

                return f42;

            }

            f43.length;

            function f46(a47) {

            }

            function f48(a49, a50, a51) {

                f46 * 23588;

            }

        }

        const v54 = { [1467691842n]: -65536n };

    }

    for (let v55 = 0; v55 < 5; v55++) {

        ("p").search(f5);

    }

}

const v61 = new Worker(f1, { type: "function" });

v61.getMessage();