
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    const v4 = [-128,2038265685,9,-3];

    v4[3] = v4;

    const v7 = {

        get h() {

            return this;

        },

    };

    const v8 = { __proto__: v7 };

    Object.defineProperty(v4, 4294967295, { enumerable: true, set: eval });

    Math.cbrt(f2);

    BigInt64Array.prototype = BigInt64Array;

    try { Math.acos(Math); } catch (e) {}

    Math.cosh(Math);

    [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];

    function f14(a15, a16) {

        return v4;

    }

    try { f14(4001, 4001); } catch (e) {}

    return 11n;

}

function f18() {

    const v19 = [0.2577902317551829,1000000000000.0,-0.0];

    const v20 = new f2();

    const t24 = v20.constructor;

    const v22 = t24(v19, f18, 11n, f18, v20);

    v22 << v22;

    function f24(a25, a26) {

        const v27 = f24.name;

        v27.replace();

        v27.localeCompare();

        return a25;

    }

    f24(f24, f2);

    try {

    const t0 = "unscopables";

    t0();

    } catch (e) {}

    const v34 = {

        get e() {

            return this;

        },

    };

    function f35() {

        for (let v36 = 0; v36 < 5; v36++) {

            Uint8ClampedArray.BYTES_PER_ELEMENT = Uint8ClampedArray;

            new Uint8ClampedArray(544);

            const v41 = Symbol.dispose;

            const v43 = {

                [v41]() {

                },

            };

            using v44 = v43;

            new Float32Array();

        }

        return f35;

    }

    f35();

    Object.defineProperty(v19, 231, { configurable: true, get: f18, set: f2 });

    new Proxy(v19, {});

    f35();

    f35();

    return f18;

}

f18();

f18();

%OptimizeFunctionOnNextCall(f18);

f18();