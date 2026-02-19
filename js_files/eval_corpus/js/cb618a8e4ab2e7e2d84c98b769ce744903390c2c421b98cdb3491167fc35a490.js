
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;

function f2(a3, a4, a5) {

    Number.isNaN(a4++);

    a3++;

    const v10 = [-1000.0,-7.830108226369228,-5.847691283742794e+307,-242.54650287602544,4.0,1000000.0,6.131769061783064,-1.0];

    function f11(a12, a13, a14) {

        Array.fromAsync(v10);

        return a12;

    }

    f11.name;

    const v18 = Symbol.dispose;

    const v20 = {

        [v18]() {

        },

    };

    using v21 = v20;

    const v22 = a5++;

    function f24(a25) {

        return v20;

    }

    const v26 = Date(v22);

    let v27;

    try { v27 = v26.setUTCMonth(f24); } catch (e) {}

    return v27;

}

try { f2(v1); } catch (e) {}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();