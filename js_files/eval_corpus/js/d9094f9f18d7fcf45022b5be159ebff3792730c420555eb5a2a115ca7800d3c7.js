
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "-536870912";

class C2 {

    255 = 1000000000.0;

}

const v3 = new C2();

function f4() {

    function f5(a6) {

        function f8(a9) {

            v1 ??= a9;

            return a9;

        }

        this.onmessage = f8;

        a6 ^= this;

        return this;

    }

    const v12 = [v3];

    new Worker(f5, { arguments: v12, type: "function" });

}

class C15 extends f4 {

}

new C15();