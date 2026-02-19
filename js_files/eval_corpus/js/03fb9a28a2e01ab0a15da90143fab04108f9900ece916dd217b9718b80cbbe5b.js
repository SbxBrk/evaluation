
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

class C9 {

}

function f10(a11, a12) {

    function f13(a14) {

        const t7 = {};

        t7.b = Math;

        function F17() {

            if (!new.target) { throw 'must be called with new'; }

            this.b = -9007199254740992;

        }

        function F20(a22) {

            if (!new.target) { throw 'must be called with new'; }

            [-39424,4294967297,-9007199254740991,-11,-21481];

            Int8Array.e = Int8Array;

            Int8Array.BYTES_PER_ELEMENT = Int8Array;

            ([626733523,1073741824,1073741824,2,1073741825,11069,8,-927729709]).includes(-16887n);

        }

        const v29 = Int8Array();

        function f31(a32, a33, a34) {

            -a34;

            const v36 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];

            [-Infinity,8.72776997471745e+307,3.0];

            function f38() {

                class C39 {

                    #p(a41) {

                    }

                }

                const v44 = {

                    p(a43) {

                    },

                };

            }

            Int8Array();

            Uint32Array[2418] &&= 65535;

            let v50;

            try {

            const t0 = 257;

            v50 = t0();

            } catch (e) {}

            class C51 {

                static [65535] = Uint32Array;

                [257];

                [v36] = v50;

            }

            a32 & a32;

            const v56 = {

                ...f31,

                get f() {

                },

                68: Int8Array,

                f: v29,

                set c(a55) {

                },

                e: 10,

                a: v29,

            };

        }

        F20();

        function f58(a59, a60, a61) {

            const v65 = {

                ...f58,

                get f() {

                },

                set c(a64) {

                },

                ...a59,

            };

        }

    }

    C9.onmessage = f13;

}

new Worker(f10, { type: "function" });