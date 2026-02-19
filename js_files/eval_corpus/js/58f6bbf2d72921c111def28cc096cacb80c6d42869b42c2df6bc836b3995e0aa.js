
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    valueOf(a4, a5) {

        function f6(a7, a8, a9) {

            eval(a5);

            a8 ?? (a7 ?? a7);

            return 1779545008;

        }

    }

    constructor(a15, a16) {

        function f17(a18, a19) {

            a19.length = a19;

            return a18;

        }

        new Promise(f17);

    }

}

new C2(1779545008, "string");

new C2(1779545008, C2);

new C2();

class C26 {

    static {

        new this(C2);

    }

    constructor(a30, a31) {

        const v32 = this.constructor;

        try { new v32(Int32Array, C2); } catch (e) {}

        a30 instanceof a30;

    }

}

function f35() {

    return C26;

}

f35.constructor();

const v51 = {

    toString(a38, a39, a40, a41) {

        function f42(a43, a44, a45, a46) {

            ({ ...this }).testRunner.quit();

            return a41;

        }

        f42();

        return Int32Array;

    },

};

try { v51.toString(); } catch (e) {}