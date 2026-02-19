
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {

}

const t2 = d8.test.FastCAPI;

const v12 = new t2();

function f14(a15, a16) {

    try { v12.add_all_uint64_typed_array(Math); } catch (e) {}

    return Math;

}

f14(Math, d8);

class C19 {

    constructor(a21, a22) {

        const t11 = this.e;

        t11();

        %OptimizeFunctionOnNextCall(f14);

        f14(d8, a21);

    }

    e = f14;

}

new C19();