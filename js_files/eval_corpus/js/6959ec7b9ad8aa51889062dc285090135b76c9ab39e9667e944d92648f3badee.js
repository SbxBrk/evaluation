
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

function f3(a4) {

    function f6(a7, a8) {

        const v11 = new Worker("nF", { type: "string" });

        return v11;

    }

    class C12 extends f6 {

    }

    const v13 = new C12();

    return v13;

}

C2.valueOf = f3;

Object.defineProperty(C2, "constructor", { writable: true, configurable: true, enumerable: true, value: Date });

const t14 = C2.constructor;

new t14(C2);