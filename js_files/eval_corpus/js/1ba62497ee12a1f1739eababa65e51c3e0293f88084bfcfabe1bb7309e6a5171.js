
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {

        gc();

        ("test").search(/abc+Nr{1z}[A\P{sc=Greek}]/mdiy);

    }

}

function f10() {

}

const v11 = f10.toString("test", "test");

const v12 = new C1(f10, v11);

new C1(v11, v12);

new C1();