
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {

    new Worker("toTimeString", { type: "string" });

    return f2;

}

class C8 extends f2 {

}

new C8();