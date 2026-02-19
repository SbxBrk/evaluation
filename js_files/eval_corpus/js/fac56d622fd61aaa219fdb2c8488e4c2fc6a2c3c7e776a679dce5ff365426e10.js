
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C27 {

}

function f28(a29, a30) {

    class C33 {

    }

    function f34(a35) {

    }

    C27.onmessage = f34;

}

new Worker(f28, { type: "function" });

class C40 {

}