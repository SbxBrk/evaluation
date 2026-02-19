
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}

class C27 {

    m(a29) {

        function f30(a31, a32) {

            class C35 {

            }

            function f36(a37, a38, a39) {

                const v40 = { [C35]: a37 };

                return a31;

            }

            Object.defineProperty(C3, -1024n, { configurable: true, value: a29 });

            for (let v41 = 0; v41 < 32; v41++) {

                "p" + v41;

            }

            function f44(a45) {

                return Float32Array;

            }

            C27.onmessage = f44;

            [] = a31;

            return a32;

        }

        new Worker(f30, { type: "function" });

    }

}

const v50 = new C27();

v50.m(Float64Array, 1024, Symbol, 1, 12);

class C52 {

}