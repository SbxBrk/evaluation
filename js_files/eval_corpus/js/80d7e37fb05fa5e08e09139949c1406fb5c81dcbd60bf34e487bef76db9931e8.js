
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(4);

function f3(a4, a5, a6) {

    function F7(a9, a10) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f13(a14, a15) {

        function f16(a17, a18, a19) {

        }

        let v21 = ~Math;

        v21 += 2018;

        return f16;

    }

    Object.defineProperty(F7, "valueOf", { writable: true, configurable: true, enumerable: true, value: f13 });

    for (let i = 0; i < 50; i++) {

        F7 | 3;

    }

}

("function").small();

new Worker(f3, { type: "function" });