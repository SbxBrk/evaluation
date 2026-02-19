
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {

    if (!new.target) { throw 'must be called with new'; }

    class C5 extends Map {

        constructor(a7) {

            super();

            function f8(a9, a10) {

            }

            new Worker(f8, { type: "function" });

        }

    }

    new C5();

    new C5();

}

new F1();

for (const v18 of "execution") {

    gc("async");

}