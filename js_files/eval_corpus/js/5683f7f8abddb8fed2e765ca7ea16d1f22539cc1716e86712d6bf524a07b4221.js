
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,-1.0];

v0.h = v0;

function f2(a3, a4, a5) {

    try { this(); } catch (e) {}

    const v8 = this.DisposableStack;

    try { v8(); } catch (e) {}

    const v10 = new v8();

    try { v10.use(); } catch (e) {}

    try { v10(); } catch (e) {}

    try { v10.use(); } catch (e) {}

    v10.a = v10;

    let v14;

    try { v14 = v10.defer(); } catch (e) {}

    v14 ?? v14;

    const v16 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

    try { v16.lastIndexOf(v14); } catch (e) {}

    function f18(a19, a20, a21) {

        try { a19.toString(); } catch (e) {}

        a19[1] = a19;

        a19.g = Uint8Array;

    }

    const v23 = f18.bind();

    f18(v0);

    f18(v16);

    try { BigUint64Array(); } catch (e) {}

    function f28() {

        const v30 = BigUint64Array.name.codePointAt();

        const v31 = new BigUint64Array();

        const v32 = v31.entries();

        try { v32.reduce(); } catch (e) {}

        let v34;

        try { v34 = v31.toString(); } catch (e) {}

        try { v34.codePointAt(v23); } catch (e) {}

        let v36;

        try { v36 = v31.apply(v31, v30); } catch (e) {}

        const v37 = v36 ?? v36;

        v37 ?? v37;

    }

    try { f28(); } catch (e) {}

    f28();

    f28();

}

f2();

f2();

%OptimizeFunctionOnNextCall(f2);

f2();