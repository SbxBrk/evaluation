
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ("message").match(a1);

    let v6 = undefined;

    const v7 = [-865879.4747004735];

    function f8() {

        v6--;

        const v10 = { ...v7 };

        return f0;

    }

    a3--;

    return a1;

}

const v12 = f0();

f0(f0, f0, v12);

%OptimizeMaglevOnNextCall(f0);

f0(f0, f0, v12);