
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.5707356798108604,-1000000.0,-0.0,-989.007623696178,-3.0,0.06737624679249765,0.6863089327352014,-211.5516995170592,615455.0748768321];

function f1(a2, a3, a4) {

    return a4;

}

new Worker(f1, { arguments: v0, type: "function" });