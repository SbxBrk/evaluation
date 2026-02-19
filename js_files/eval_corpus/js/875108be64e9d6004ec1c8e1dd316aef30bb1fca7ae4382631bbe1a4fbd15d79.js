
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    [268435440,-5488,-2147483649,536870889,-1246036791,-11,-350,20024,1000];

    !true;

    function F9(a11, a12) {

        if (!new.target) { throw 'must be called with new'; }

    }

    try { F9(); } catch (e) {}

    let v14 = 4096;

    v14--;

}

new Worker(f2, { type: "function" });