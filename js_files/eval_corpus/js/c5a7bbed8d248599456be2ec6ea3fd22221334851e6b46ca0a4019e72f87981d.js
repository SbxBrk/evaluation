
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

class C1 extends f0 {

}

class C2 {

    m(a4) {

        function f5(a6, a7) {

            const v8 = [-39424,4294967297,-9007199254740991,-11,-21481];

            v8[a6] = v8;

            Object.defineProperty(C1, "h", { configurable: true, enumerable: true, get: f5 });

            delete a7[10];

        }

        new Worker(C2, { type: "function" });

    }

}

const v14 = new C2();

v14.m();