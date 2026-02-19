
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = undefined;

function f2() {

    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];

    try { v3(); } catch (e) {}

    for (let v5 = 0; v5 < 5; v5++) {

        const v7 = new BigInt64Array();

        class C8 {

            p(a10, a11) {

                Object.defineProperty(v7, -2, { writable: true, enumerable: true, value: this });

            }

        }

    }

    let v12 = -4294967295;

    [v1,v12] = v3;

    for (let v13 = 0; v13 < 5; v13++) {

    }

    const v15 = Symbol.dispose;

    const v18 = {

        [v15]() {

            try { this(Int16Array, v3); } catch (e) {}

        },

    };

    using v19 = v18;

    return v15;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();