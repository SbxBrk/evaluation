
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [40725,10,-4294967296,-128,-1,-47640,-61855,-14,-1201710016,4294967297];

function f3() {

    class C4 {

    }

    const v5 = /\11/msgiy;

    with (v5) {

        const v6 = C4 instanceof Int8Array;

        v6 && v6;

        const v9 = Symbol.dispose;

        const v12 = {

            [v9]() {

                try { this.a(Int16Array, v1); } catch (e) {}

            },

        };

        using v13 = v12;

    }

    return v5;

}

f3();

f3();

%OptimizeFunctionOnNextCall(f3);

f3();