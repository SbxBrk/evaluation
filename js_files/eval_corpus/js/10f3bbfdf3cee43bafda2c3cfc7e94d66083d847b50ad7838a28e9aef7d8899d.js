
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}

const v4 = new C3();

function F5(a7, a8) {

    if (!new.target) { throw 'must be called with new'; }

}

function f11(a12, a13) {

}

const v14 = f11();

function f15(a16, a17, a18) {

    function f19() {

        async function* f22(a23, a24, a25, a26) {

            const v27 = yield undefined;

            try { a25.call(); } catch (e) {}

            return v27;

        }

        f22().next();

        const v32 = v14.b;

        const v34 = { [v4]: F5, [v14]: v4, [f15]: 1000 };

        const v35 = gc();

        function f36(a37, a38, a39, a40) {

            return { h: -65536n, c: -65536n };

        }

        f36(1000000000.0, v32, a18, a17);

        f36(a17, -57010, a18, f11);

        f36(a16, 9223372036854775807, a17, v14);

        const t23 = a16?.[a18];

        const v46 = delete t23?.[v35];

        const v63 = {

            toString(a48, a49, a50, a51) {

                const t0 = -65537;

                t0.valueOf = f15;

                function f54(a55) {

                    const v59 = {

                        g: a55,

                        toString(a57, a58) {

                            return a55;

                        },

                        ["d"]: "length",

                        6: a55,

                        65537: a55,

                        h: a55,

                    };

                    return v59;

                }

                const v60 = f54();

                let v61 = undefined;

                v61 = { ...v60, __proto__: f54, 3050677988: f54 };

                return a51;

            },

            maxByteLength: 1000,

        };

        const v64 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];

        const v68 = new Uint8Array();

        v68.slice;

        const v71 = [255,8,-4,1,1318086974];

        const v73 = new BigInt64Array();

        const v79 = {

            valueOf() {

                const v75 = v73?.__defineGetter__;

                try { new v75(-268435456, v73); } catch (e) {}

                try { ("dNd").fontcolor(); } catch (e) {}

                const t3 = "dNd";

                t3[2699094064] -= v71;

            },

        };

        const v80 = new Int16Array(64);

        Uint16Array(v80, v64);

        const v83 = { __proto__: v46 };

    }

    for (let v84 = 0; v84 < 5; v84++) {

        ("p").search(f19);

    }

}

const v89 = new Worker(f15, { type: "function" });

v89.getMessage();