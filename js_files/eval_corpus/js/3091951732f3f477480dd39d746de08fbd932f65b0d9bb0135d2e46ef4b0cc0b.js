
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static [true];

    get d() {

        this[4] = this;

        const v3 = %WasmStruct();

        return this;

    }

    b = true;

    constructor() {

        try {

            super.valueOf();

        } catch(e6) {

        }

    }

    536870889 = true;

}

new C1();

const v8 = new C1();

v8[536870889] = v8;

new C1();

const v10 = [-822.6673583130175,0.46788181595383915,-2.976918758612948,4.0];

const v11 = [1000.0,837.4467128199481,-956768.0158132283,0.7992162357476221];

[0.6609887377039936,-5.6139869225658074,0.8462708260311683,-2.220446049250313e-16,-1000000000000.0,0.7331388015570238,-1000.0,NaN,3.0];

-(-1376676601);

const v19 = new Float32Array(3230);

try { v19.values(); } catch (e) {}

Int32Array[0] = true;

const v23 = new Int32Array(Int32Array);

try { v23.indexOf(151); } catch (e) {}

new Int8Array(5);

const v29 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];

try { v29.forEach(v29); } catch (e) {}

const v31 = [9.996928513225981,-850.8298781171216,0.5525383962174587,NaN,2.220446049250313e-16,6.475825245332373e+307,2.812424801887903e+307];

v31[0];

v31[8] = v31;

function F33(a35, a36, a37, a38) {

    if (!new.target) { throw 'must be called with new'; }

    const v39 = this?.constructor;

    try { new v39(a35, a35, F33, F33); } catch (e) {}

    a35[1] = a35;

    try { a36.flat(); } catch (e) {}

    a37 ?? a37;

    a36.concat(4096);

}

const v44 = new F33(v29, v31);

try { v44.constructor(v11, v11, v11, v10); } catch (e) {}