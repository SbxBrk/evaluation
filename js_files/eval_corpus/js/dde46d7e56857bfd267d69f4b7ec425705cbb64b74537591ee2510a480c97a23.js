
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    new Int8Array(178088607);

    class C9 extends ([0.6182625505120285,1.5774907729384202e+308,2.220446049250313e-16,2.0,-484.48892638100665,-870.3993465213839,1000000.0,-1.0,2.0,1000000000.0]).constructor {

    }

    new C9();

    return f0;

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(v13, v13, Worker, v13);