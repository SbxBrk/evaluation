
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

function f3(a4) {

    function f6(a7, a8) {

        new Worker("6", { type: "string" });

        return a8;

    }

    class C12 extends f6 {

    }

    new C12();

    return Date;

}

C2.valueOf = f3;

Object.defineProperty(C2, "constructor", { writable: true, configurable: true, enumerable: true, value: Date });

const t14 = C2.constructor;

new t14(C2);