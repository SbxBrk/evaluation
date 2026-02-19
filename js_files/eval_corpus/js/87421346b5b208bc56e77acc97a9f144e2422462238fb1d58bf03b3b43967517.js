
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.7976931348623157e+308,0.6185891602326662,947.950132560057,-3.0,5.845243248905591e+306,-1.7376332625585568e+308,2.220446049250313e-16,-208359.6354688371,0.27653427973877565,0.5860109441631609];

function f2(a3, a4) {

    const v5 = a3.isPrototypeOf();

    const t2 = d8.test.FastCAPI;

    const v10 = new t2();

    try { v10.sum_uint64_as_bigint(v5, -4294967295); } catch (e) {}

    return f2;

}

const v12 = f2(v0);

class C13 {

    constructor(a15, a16) {

        try { this.e(); } catch (e) {}

        %OptimizeFunctionOnNextCall(f2);

    }

    e = f2;

}

const v18 = new C13(C13, v12);

v18.e("584680538");