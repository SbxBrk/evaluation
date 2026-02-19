
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(256);

new Uint8ClampedArray(67);

8 - 8;

BigInt64Array.prototype = BigInt64Array;

new BigInt64Array(156);

1000 ^ 1000;

new Float32Array(1000);

-(1000 & 7);

new BigInt64Array(7);

function f21() {

}

try { f21(); } catch (e) {}

let v25 = "name";

v25++;

[536870912,4];

let v28 = 45324;

v28--;

v28 >>> v28;

function f31(a32, a33, a34) {

    const v35 = {};

    v35 ?? v35;

    return a33;

}

f31.g = f31;

try { f31.bind(8); } catch (e) {}

%OptimizeFunctionOnNextCall(f31);

("undefined").search();

function f41(a42) {

}

function f44() {

}

const v45 = [-865879.4747004735];

v45.values();

function f47() {

    for (let v49 = 0; v49 < 5; v49++) {

        v49 - v49;

        v49 - v49;

        const v52 = [-865879.4747004735];

        try { v52.flatMap(); } catch (e) {}

        const v54 = v52[0];

        v54 >>> v54;

        function f57() {

            const v60 = Uint8Array.name.replace();

            v60[7] = v60;

            const v61 = v60[9];

            try { v61.matchAll(); } catch (e) {}

            function f63() {

                const v64 = [536870912,4];

                v64 | v64;

                return v64;

            }

            let v66;

            try { v66 = f63(); } catch (e) {}

            v66[1] = v66;

            let v67;

            try { v67 = v66.push(v2); } catch (e) {}

            v67--;

            f63();

            f63();

            return Uint8Array;

        }

        f57();

        f57();

        %OptimizeMaglevOnNextCall(f57);

        f57();

        try { ("").match(); } catch (e) {}

        try { eval.bind(); } catch (e) {}

        const v78 = eval();

        v78 ?? v78;

        new Int8Array();

        function f82(a83) {

            a83 ?? a83;

            const v85 = { a: -163530867, ...v52 };

            const v86 = {};

        }

        Symbol ?? Symbol;

        class C88 {

            static {

                try { new this(); } catch (e) {}

                function f91() {

                }

                function f92(a93) {

                }

                const v94 = [9007199254740990,-9007199254740990,256];

                new Proxy(v94, {});

            }

        }

        `e${0.01916964444945002}bigint`;

        f44 >>> f44;

    }

    const v105 = {

        a: -4294967295,

        ...v45,

        get f() {

        },

        c: -163530867,

        set b(a104) {

        },

    };

}

const v106 = f47();

v106 ?? v106;