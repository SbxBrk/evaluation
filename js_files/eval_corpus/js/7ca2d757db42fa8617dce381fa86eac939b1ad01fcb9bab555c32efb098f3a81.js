
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v1 = /([^123]*)/vsgy;

class C2 {

    valueOf(a4, a5, a6) {

        Object.defineProperty(a4, 9, { get: f0, set: f0 });

    }

}

const v7 = new C2();

v7.valueOf(v1);

("function").replace(v1);