
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    ("valueOf").anchor("valueOf", "valueOf", "b", "valueOf").search();

    let v5 = -58227;

    function f6() {

        return v5++;

    }

    f6();

    f6();

    for (let v10 = 0; v10 < 5; v10++) {

        class C12 {

        }

        class C13 extends C12 {

            static ["b"];

        }

        function f14(a15, a16) {

            const v23 = {

                c: C13,

                e: C13,

                __proto__: C12,

                [a15]: C12,

                ["a"](a18, a19, a20, a21) {

                    super[C13];

                },

            };

            try { v23.toString("valueOf"); } catch (e) {}

            return v23;

        }

        f14();

        f14(C13);

        const v28 = v10 <= (v10 ** v10);

        v28 && v28;

    }

    return "b";

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();