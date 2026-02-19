
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Array(251);
FuzzerInjectionPoint(2);
function F6(a8, a9, a10, a11) {

    if (!new.target) { throw 'must be called with new'; }

    const v12 = this?.constructor;

    try { new v12(1073741825n, F6, 1073741825n); } catch (e) {}
FuzzerInjectionPoint(6);
    a11 + a11;
FuzzerInjectionPoint(7);
    this.e = v5;

    this.b = a8;
FuzzerInjectionPoint(9);
}

const v15 = (1073741825n).constructor;

try { new v15(1073741825n, 1073741825n, 1073741825n, 54179n); } catch (e) {}

const v17 = new F6(Array, 54179n, -27277n, -27277n);

const v18 = new F6(251, v17, -27277n, 54179n);

function f19(a20, a21, a22) {

    for (let v24 = 0; v24 < 100; v24++) {

        v24 < 6;

        v24++;

    }
FuzzerInjectionPoint(19);
    return { 127: v18 };

}

f19(1073741825n, f19(v17, v18, 1073741825n), -27277n);

const t20 = 54179n;

t20.d = 54179n;

const v33 = new Int16Array();

function F34(a36, a37, a38) {

    if (!new.target) { throw 'must be called with new'; }

    a38 ?? a38;

    try { a36.map(a36); } catch (e) {}

}

const v41 = new F34(v33);
FuzzerInjectionPoint(31);
v41.__lookupGetter__;