
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v7 = Array(122, "toLowerCase");

    const v8 = [862562.624589832,5.0,1.242921838985108,-5.00548133269867e+307,-513400.01353572594,3.0,746028.6861445953,-824.60000227882,-2.220446049250313e-16];

    const v10 = ({ __proto__: v7, ...v8 }).toString();

    v10.match(v10);

    return v10;

}

const v15 = new Worker(f1, { type: "function" });

v15.getMessage(Worker);