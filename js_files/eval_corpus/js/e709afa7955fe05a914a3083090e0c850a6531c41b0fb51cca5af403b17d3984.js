
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f2(a3) {

        return a3;

    }

    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];

    v4[2] = v4;

    const v6 = Symbol.toPrimitive;

    const v7 = v6.description;

    v4[v6] = f2;

    function f8() {

        function F11(a13, a14) {

            if (!new.target) { throw 'must be called with new'; }

            ~(a14 << a14);

        }

        new F11(1e-15, 127n);

        return v7;

    }

    const v18 = Symbol.toPrimitive;

    v4[v18] = f8;

    let v19;

    try { v19 = v4(); } catch (e) {}

    const v20 = v19 ?? v19;

    const v22 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];

    const v23 = v22.fill;

    v23.bind(f0, v20, f0, v7, f0);

    const v25 = v23.call(4294967296);

    const v26 = v25.toLocaleString();

    try { v26.toWellFormed(v18, f0); } catch (e) {}

    const v28 = v25.toPrecision();

    v28 ?? v28;

    const v32 = {

        valueOf(a31) {

            return a31;

        },

    };

    const v33 = v32.valueOf();

    v33 ?? v33;

    function f35(a36, a37) {

        return v22;

    }

    const v38 = f35();

    const v40 = Date.UTC();

    const v41 = v40 / v40;

    for (let v42 = 0; v42 < 5; v42++) {

        const v43 = v4[v42];

        const v44 = v43 / v43;

        v44 >>> v44;

        const v46 = /Aa|bc/mdi;

        function f47(a48, a49) {

            return v6;

        }

        v46.constructor = f47;

        v46.toString = Date;

        v46.test(v46);

        const v51 = v46.constructor;

        v51.e = v38;

        v51.e = v51;

        class C53 extends WeakMap {

        }

        try { new C53(); } catch (e) {}

        const v55 = [v43,-163530867,v43];

        const v56 = v55?.copyWithin;

        try { new v56(v43, v43); } catch (e) {}

        v55[1] = v55;

    }

    return v41;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();