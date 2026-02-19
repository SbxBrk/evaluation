
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    function f4(a5) {

        const v9 = new Uint16Array(1985);

        v9.constructor;

        function F11() {

            if (!new.target) { throw 'must be called with new'; }

            this.b = -9007199254740992;

            this.e = -9007199254740992;

        }

        const v14 = F11();

        function F15(a17) {

            if (!new.target) { throw 'must be called with new'; }

            this.h = v14;

        }

        F15();

        return a2 + Math.fround(a2);

    }

    C0.onmessage = f4;

    [] = a2;

    return a2;

}

new Worker(f1, { type: "function" });

new C0();