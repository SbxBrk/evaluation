
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v1 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];

function f2(a3, a4, a5, a6) {

    const v7 = a6 < a6;

    function f8() {

        a5 << v1;

        v1 / 127;

        return 127;

    }

    new Worker(f8, { type: "function" });

    const v16 = { c: v7 };

    return v1;

}

const v17 = f2();

f2(v17, f2, C0, v17);

%OptimizeMaglevOnNextCall(f2);

f2();