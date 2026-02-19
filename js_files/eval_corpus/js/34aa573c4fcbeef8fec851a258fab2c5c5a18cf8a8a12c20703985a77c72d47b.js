
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};

function f2() {

    Symbol.asyncIterator;

    const v6 = Symbol.dispose;

    const v8 = {

        [v6]() {

        },

    };

    using v9 = v8;

    function f11(a12, a13, a14, a15) {

        a12 >>> a12;

        const v17 = a13?.propertyIsEnumerable;

        try { new v17(v8); } catch (e) {}

        a14 >> a14;

        a12 / a12;

        -a14;

        a13[41803] = a13;

        [-163530867,-4294967295,a13,a14];

    }

    const v23 = f11(-2.0, v0);

    v23 / v23;

    const v25 = v23 >>> v23;

    v25 != v25;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();